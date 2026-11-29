/**
 * Vercel Serverless Function: /api/submit
 * Handles booking, fit-test, and "Describe your task" form submissions.
 * Requires FORM_WEBHOOK_URL or (RESEND_API_KEY + CONTACT_TO_EMAIL) in Vercel env vars.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(val, maxLen = 500) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Missing request body.' });
  }

  // Hidden spam-trap (honeypot) check
  if (sanitizeText(body._honey, 100) !== '') {
    return res.status(400).json({ ok: false, error: 'Invalid submission.' });
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 200);
  const company = sanitizeText(body.company, 160);
  const formType = sanitizeText(body.formType, 40) || 'booking';
  const task = sanitizeText(body.task, 1000);
  const workflows = sanitizeText(body.workflows, 500);
  const weeklyHours = sanitizeText(body.weeklyHours, 120);
  const tools = sanitizeText(body.tools, 300);
  const assessment = sanitizeText(body.assessment, 200);

  if (!name) {
    return res.status(400).json({ ok: false, error: 'Please enter your name.' });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (formType === 'task-sketch' && !task) {
    return res.status(400).json({ ok: false, error: 'Please describe the task you want to automate.' });
  }

  const webhookUrl = (process.env.FORM_WEBHOOK_URL || '').trim();
  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
  const contactToEmail = (process.env.CONTACT_TO_EMAIL || '').trim();
  const contactFromEmail = (process.env.CONTACT_FROM_EMAIL || 'Leftclickceo <onboarding@resend.dev>').trim();

  if (!webhookUrl && (!resendApiKey || !contactToEmail)) {
    return res.status(503).json({
      ok: false,
      error: 'Form destination is not configured yet. Please add FORM_WEBHOOK_URL or RESEND_API_KEY in Vercel Environment Variables.'
    });
  }

  const payload = {
    formType,
    name,
    email,
    company: company || 'Not provided',
    task: task || 'Not provided',
    workflows: workflows || 'None selected',
    weeklyHours: weeklyHours || 'Not specified',
    tools: tools || 'None selected',
    assessment: assessment || 'Not applicable',
    submittedAt: new Date().toISOString()
  };

  try {
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!hookRes.ok) {
        return res.status(502).json({
          ok: false,
          error: `Upstream form service returned ${hookRes.status}.`
        });
      }

      return res.status(200).json({ ok: true });
    }

    // Fallback to Resend API if webhook URL is not set
    const lines = [
      `Form type: ${payload.formType}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Company: ${payload.company}`,
      task ? `Task description: ${payload.task}` : null,
      workflows ? `Workflows: ${payload.workflows}` : null,
      weeklyHours ? `Weekly hours: ${payload.weeklyHours}` : null,
      tools ? `Tools: ${payload.tools}` : null,
      assessment ? `Fit assessment: ${payload.assessment}` : null,
      `Submitted at: ${payload.submittedAt}`
    ].filter(Boolean);

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactToEmail],
        reply_to: email,
        subject: `New ${formType} submission from ${name}`,
        text: lines.join('\n')
      })
    });

    if (!resendRes.ok) {
      return res.status(502).json({
        ok: false,
        error: `Email delivery failed (${resendRes.status}).`
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: 'Could not reach the form destination. Please try again.'
    });
  }
};
