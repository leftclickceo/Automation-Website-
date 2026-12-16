/**
 * LEFTCLICKCEO — INTERACTIVE SCRIPTS
 * Exactly matching the behavior and UX demonstrated in the preview
 */

// Reads LINKEDIN_URL, CONTACT_EMAIL, CALENDLY_URL, WEB3FORMS_ACCESS_KEY, and SITE_URL from config.js
const siteConfig = {
  linkedinUrl: (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.LINKEDIN_URL) ? SITE_CONFIG.LINKEDIN_URL : '',
  contactEmail: (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.CONTACT_EMAIL) ? SITE_CONFIG.CONTACT_EMAIL : '',
  calendlyUrl: (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.CALENDLY_URL) ? SITE_CONFIG.CALENDLY_URL : '',
  web3formsAccessKey: (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.WEB3FORMS_ACCESS_KEY) ? SITE_CONFIG.WEB3FORMS_ACCESS_KEY : '',
  siteUrl: (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.SITE_URL) ? SITE_CONFIG.SITE_URL : ''
};

// Sync canonical and social image meta tags from SITE_CONFIG.SITE_URL
(function syncSeoUrls() {
  const baseUrl = siteConfig.siteUrl.trim().replace(/\/+$/, '');
  if (!baseUrl) return;
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute('href', `${baseUrl}/`);
  const ogImg = document.querySelector('meta[property="og:image"]');
  if (ogImg) ogImg.setAttribute('content', `${baseUrl}/og-image.png`);
  const twImg = document.querySelector('meta[name="twitter:image"]');
  if (twImg) twImg.setAttribute('content', `${baseUrl}/og-image.png`);
})();

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function buildFormErrorHtml() {
  const contactEmail = siteConfig.contactEmail.trim();
  if (contactEmail) {
    return `Something went wrong sending this. Please email me directly at <a href="mailto:${contactEmail}">${contactEmail}</a>.`;
  }
  return 'Something went wrong sending this. Please try again.';
}

async function submitToWeb3Forms(formName, payload) {
  const accessKey = siteConfig.web3formsAccessKey.trim();
  if (!accessKey || /YOUR_|PLACEHOLDER|REPLACE/i.test(accessKey)) {
    throw new Error('Missing or placeholder Web3Forms access key.');
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New Leftclickceo enquiry: ${formName}`,
      from_name: 'Leftclickceo website',
      ...payload
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success !== true) {
    throw new Error(data.message || `Server returned ${res.status}`);
  }
  return data;
}

document.addEventListener('DOMContentLoaded', () => {

  // Smooth scroll to top on brand logo click
  document.querySelectorAll('.brand-logo').forEach(logo => {
    logo.addEventListener('click', (e) => {
      const href = logo.getAttribute('href');
      if (href === '#' || href === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  // Render optional About links only when configured
  const aboutLinkedinEl = document.getElementById('about-linkedin');
  const aboutEmailEl = document.getElementById('about-email');
  const aboutLinksContainer = document.getElementById('about-links');
  const footerEmailLink = document.getElementById('footer-email-link');
  const footerLinkedinLink = document.getElementById('footer-linkedin-link');
  let hasAboutLink = false;

  if (aboutLinkedinEl && siteConfig.linkedinUrl.trim()) {
    aboutLinkedinEl.href = siteConfig.linkedinUrl.trim();
    aboutLinkedinEl.style.display = 'inline-flex';
  }
  if (aboutEmailEl && siteConfig.contactEmail.trim()) {
    const email = siteConfig.contactEmail.trim();
    aboutEmailEl.href = `mailto:${email}`;
    aboutEmailEl.textContent = 'Email me';
    aboutEmailEl.setAttribute('aria-label', `Email me at ${email}`);
    aboutEmailEl.style.display = 'inline-flex';
  }
  if (footerEmailLink && siteConfig.contactEmail.trim()) {
    const email = siteConfig.contactEmail.trim();
    footerEmailLink.href = `mailto:${email}`;
    footerEmailLink.textContent = 'Contact';
    footerEmailLink.style.display = 'inline-block';
  }
  if (footerLinkedinLink && siteConfig.linkedinUrl.trim()) {
    footerLinkedinLink.href = siteConfig.linkedinUrl.trim();
    footerLinkedinLink.style.display = 'inline-block';
  }

  // ========================================================
  // 1. ROTATING HEADLINE WORD & MOTION PREFERENCE
  // ========================================================
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rotatingWordEl = document.getElementById('rotating-word');
  if (rotatingWordEl) {
    const words = ['lead', 'enquiry', 'quote', 'review', 'follow-up'];
    let wordIdx = 0;
    let rotateIntervalId = null;
    let swapTimeoutId = null;
    const intervalMs = prefersReducedMotion ? 3500 : 2200;
    const fadeMs = 250;

    const stepWord = () => {
      rotatingWordEl.classList.add('is-out');
      swapTimeoutId = setTimeout(() => {
        wordIdx = (wordIdx + 1) % words.length;
        rotatingWordEl.textContent = words[wordIdx];
        rotatingWordEl.classList.remove('is-out');
        if (!prefersReducedMotion) {
          rotatingWordEl.classList.add('is-in');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              rotatingWordEl.classList.remove('is-in');
            });
          });
        }
      }, fadeMs);
    };

    const startRotation = () => {
      if (rotateIntervalId !== null) return;
      rotateIntervalId = setInterval(stepWord, intervalMs);
    };

    const stopRotation = () => {
      if (rotateIntervalId !== null) {
        clearInterval(rotateIntervalId);
        rotateIntervalId = null;
      }
      if (swapTimeoutId !== null) {
        clearTimeout(swapTimeoutId);
        swapTimeoutId = null;
      }
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopRotation();
      } else {
        startRotation();
      }
    });

    window.addEventListener('pagehide', stopRotation);
    startRotation();
  }

  // ========================================================
  // 2. MOBILE DRAWER TOGGLE
  // ========================================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ========================================================
  // 3. AGENT SKETCH PRESETS & MODAL
  // ========================================================
  const sketchModal = document.getElementById('sketch-modal');
  const closeSketchBtn = document.getElementById('close-sketch-modal');
  const heroSketchInput = document.getElementById('hero-sketch-input');
  const heroSketchBtn = document.getElementById('hero-sketch-btn');
  const openSketchBtns = document.querySelectorAll('.open-sketch-modal-btn');
  const modalSketchInput = document.getElementById('modal-sketch-input');
  const modalSketchUpdateBtn = document.getElementById('modal-sketch-update-btn');
  const pillChips = document.querySelectorAll('.pill-chip');

  const modalAgentTitle = document.getElementById('modal-agent-title');
  const modalAgentSub = document.getElementById('modal-agent-sub');
  const modalTriggerText = document.getElementById('modal-trigger-text');
  const modalHandsOffText = document.getElementById('modal-hands-off-text');
  const modalStepsList = document.getElementById('modal-steps-list');
  const modalConnectsTags = document.getElementById('modal-connects-tags');
  const modalStartText = document.getElementById('modal-start-text');
  const sketchTaskForm = document.getElementById('sketch-task-form');
  const sketchSubmitBtn = document.getElementById('sketch-submit-btn');
  const sketchErrorMessage = document.getElementById('sketch-error-message');
  const sketchSuccessMessage = document.getElementById('sketch-success-message');

  function buildGenericSketch(rawTask) {
    const cleanTask = (rawTask || '').trim() || 'your repetitive task';
    const isDefault = cleanTask.toLowerCase() === 'your repetitive task';
    return {
      title: isDefault ? 'Custom Automation Sketch' : 'Custom Task Automation',
      query: cleanTask,
      trigger: `A new request, message, form, or scheduled step starts "${cleanTask}".`,
      handsOff: 'Anything unusual, urgent, or outside the rules and replies you approved.',
      steps: [
        `Captures the incoming details needed for "${cleanTask}"`,
        'Checks your rules, schedule, or existing records in your tools',
        'Handles the routine reply, update, or draft preparation automatically',
        'Sends you a clear summary or asks for your approval when needed'
      ],
      connects: ['Your Email / SMS', 'Calendar / Sheets', 'Your Existing Tools'],
      start: '15-minute free call to map your process, followed by a fixed-price quote and a working demo before you pay.'
    };
  }

  let lastSketchFocusTarget = null;

  function openSketchModal(data) {
    if (!sketchModal) return;
    lastSketchFocusTarget = document.activeElement;
    modalAgentTitle.textContent = data.title;
    modalAgentSub.innerHTML = `For: &ldquo;${data.query}&rdquo;`;
    if (modalSketchInput) {
      modalSketchInput.value = data.query === 'your repetitive task' ? '' : data.query;
    }
    modalTriggerText.textContent = data.trigger;
    modalHandsOffText.textContent = data.handsOff;

    modalStepsList.innerHTML = data.steps.map((s, idx) => `
      <div class="num-item">
        <span class="red-num">0${idx + 1}</span>
        <span>${s}</span>
      </div>
    `).join('');

    modalConnectsTags.innerHTML = data.connects.map(tag => `
      <span class="tag-pill">${tag}</span>
    `).join('');

    modalStartText.textContent = data.start;

    if (sketchTaskForm) sketchTaskForm.classList.remove('hidden');
    if (sketchSuccessMessage) sketchSuccessMessage.classList.add('hidden');
    if (sketchErrorMessage) {
      sketchErrorMessage.classList.add('hidden');
      sketchErrorMessage.textContent = '';
    }

    sketchModal.classList.add('open');
    sketchModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    if (closeSketchBtn) closeSketchBtn.focus();
  }

  function closeSketchModal() {
    if (!sketchModal) return;
    sketchModal.classList.remove('open');
    sketchModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    if (lastSketchFocusTarget && typeof lastSketchFocusTarget.focus === 'function') {
      lastSketchFocusTarget.focus();
      lastSketchFocusTarget = null;
    }
  }

  if (closeSketchBtn) {
    closeSketchBtn.addEventListener('click', closeSketchModal);
  }

  if (sketchModal) {
    sketchModal.addEventListener('click', (e) => {
      if (e.target === sketchModal) closeSketchModal();
    });
  }

  pillChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const text = chip.textContent.trim();
      if (heroSketchInput) {
        heroSketchInput.value = text;
        heroSketchInput.focus();
      }
    });
  });

  openSketchBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openSketchModal(buildGenericSketch('your repetitive task'));
      if (modalSketchInput) {
        setTimeout(() => modalSketchInput.focus(), 60);
      }
    });
  });

  if (modalSketchUpdateBtn && modalSketchInput) {
    modalSketchUpdateBtn.addEventListener('click', () => {
      openSketchModal(buildGenericSketch(modalSketchInput.value));
    });
    modalSketchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        openSketchModal(buildGenericSketch(modalSketchInput.value));
      }
    });
  }

  if (heroSketchBtn && heroSketchInput) {
    heroSketchBtn.addEventListener('click', () => {
      const query = heroSketchInput.value.trim() || 'your repetitive task';
      openSketchModal(buildGenericSketch(query));
    });

    // Web3Forms submission for "Describe your task" modal form
    if (sketchTaskForm) {
      sketchTaskForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (sketchErrorMessage) {
          sketchErrorMessage.classList.add('hidden');
          sketchErrorMessage.textContent = '';
        }

        const nameEl = document.getElementById('sketch-name');
        const emailEl = document.getElementById('sketch-email');
        const botcheckEl = document.getElementById('sketch-botcheck');

        const name = nameEl ? nameEl.value.trim() : '';
        const email = emailEl ? emailEl.value.trim() : '';
        const botcheckVal = botcheckEl ? botcheckEl.value.trim() : '';
        const task = (modalSketchInput && modalSketchInput.value.trim()) || (modalAgentSub ? modalAgentSub.textContent.replace(/^For:\s*/i, '').trim() : '');

        if (botcheckVal !== '') {
          return;
        }
        if (!name) {
          if (sketchErrorMessage) {
            sketchErrorMessage.textContent = 'Please enter your name.';
            sketchErrorMessage.classList.remove('hidden');
          }
          if (nameEl) nameEl.focus();
          return;
        }
        if (!email || !EMAIL_RE.test(email)) {
          if (sketchErrorMessage) {
            sketchErrorMessage.textContent = 'Please enter a valid email address.';
            sketchErrorMessage.classList.remove('hidden');
          }
          if (emailEl) emailEl.focus();
          return;
        }
        if (!task) {
          if (sketchErrorMessage) {
            sketchErrorMessage.textContent = 'Please describe the task you want to automate.';
            sketchErrorMessage.classList.remove('hidden');
          }
          if (modalSketchInput) modalSketchInput.focus();
          return;
        }

        const origText = sketchSubmitBtn ? sketchSubmitBtn.textContent : 'Send my task';
        if (sketchSubmitBtn) {
          sketchSubmitBtn.disabled = true;
          sketchSubmitBtn.textContent = 'Sending...';
        }

        try {
          await submitToWeb3Forms('Describe your task', {
            name,
            email,
            replyto: email,
            task,
            botcheck: false
          });
          sketchTaskForm.classList.add('hidden');
          if (sketchSuccessMessage) {
            sketchSuccessMessage.textContent = "Thanks, I've got your details. I'll email you to arrange a time.";
            sketchSuccessMessage.classList.remove('hidden');
          }
        } catch (err) {
          if (sketchErrorMessage) {
            sketchErrorMessage.innerHTML = buildFormErrorHtml();
            sketchErrorMessage.classList.remove('hidden');
          }
        } finally {
          if (sketchSubmitBtn) {
            sketchSubmitBtn.disabled = false;
            sketchSubmitBtn.textContent = origText;
          }
        }
      });
    }

    heroSketchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        heroSketchBtn.click();
      }
    });
  }

  // Link to focus sketch input
  const focusSketchLink = document.getElementById('focus-sketch-link');
  if (focusSketchLink) {
    focusSketchLink.addEventListener('click', (e) => {
      e.preventDefault();
      heroSketchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      heroSketchInput.focus();
      heroSketchInput.select();
    });
  }

  // ========================================================
  // 5. "SEE ONE WORK" (Interactive Live Terminal)
  // ========================================================
  const scenarioCards = document.querySelectorAll('.scenario-card');
  const terminalTraceBody = document.getElementById('terminal-trace-body');
  const terminalAgentTitle = document.getElementById('terminal-agent-title');
  const replayDemoBtn = document.getElementById('replay-demo-btn');

  const demoTraces = {
    'roof-enquiry': {
      title: 'lead-responder',
      steps: [
        { type: 'trigger', text: '[23:04:12] New website enquiry: "Need a roof leak inspection near Oak Street"' },
        { type: 'exec', text: '[23:04:13] Reply sent within seconds asking for roof type, address, and urgency.' },
        { type: 'exec', text: '[23:04:48] Homeowner replied: "Tile roof, leaking near chimney, 42 Oak Street."' },
        { type: 'exec', text: '[23:04:49] Structured details logged: Name, phone, address, and issue summary.' },
        { type: 'approval', text: '[23:04:50] Guardrail: Urgent roof leak flagged for owner review and inspection scheduling.' },
        { type: 'action', text: 'Summary texted to owner with full details and reply link.', buttonText: 'Confirm Slot' }
      ]
    },
    'missed-call': {
      title: 'missed-call-text-back',
      steps: [
        { type: 'trigger', text: '[13:18:04] Incoming call unanswered while crew is on a roof job.' },
        { type: 'exec', text: '[13:18:07] SMS sent automatically: "Sorry we missed your call! How can we help?"' },
        { type: 'exec', text: '[13:18:22] Booking link included so caller can pick an inspection time.' },
        { type: 'exec', text: '[13:19:05] Caller clicked link and picked Thursday at 10:00 am.' },
        { type: 'approval', text: '[13:19:06] Guardrail: Any custom request or complaint hands straight off to you.' },
        { type: 'action', text: 'Inspection tentatively held on calendar for owner confirmation.', buttonText: 'Confirm Booking' }
      ]
    },
    'review-request': {
      title: 'review-requests',
      steps: [
        { type: 'trigger', text: '[16:40:10] Job #1042 marked done in job sheet (Ridge cap repair).' },
        { type: 'exec', text: '[16:40:12] Consent & opt-out check passed. Follow-up SMS queued.' },
        { type: 'exec', text: '[16:40:15] SMS sent: "Thanks for choosing us! Would you leave a quick Google review? [link]"' },
        { type: 'approval', text: '[16:45:02] Guardrail: If customer replies unhappy, message goes privately to owner only.' },
        { type: 'action', text: 'Customer tapped review link. Status updated in job sheet.', buttonText: 'View Log' }
      ]
    }
  };

  let currentScenario = 'roof-enquiry';
  let traceTimer = null;

  function runDemoTrace(scenarioKey) {
    if (!terminalTraceBody) return;
    clearTimeout(traceTimer);
    const trace = demoTraces[scenarioKey];
    terminalAgentTitle.textContent = trace.title;
    terminalTraceBody.innerHTML = '';

    let i = 0;
    function printNextLine() {
      if (i >= trace.steps.length) return;
      const step = trace.steps[i];
      const lineEl = document.createElement('div');
      lineEl.className = 'trace-line';

      if (step.type === 'trigger') {
        lineEl.innerHTML = `<span class="trace-tag trigger">TRIGGER</span><span>${step.text}</span>`;
      } else if (step.type === 'exec') {
        lineEl.innerHTML = `<span class="trace-tag exec">EXEC</span><span>${step.text}</span>`;
      } else if (step.type === 'warn') {
        lineEl.innerHTML = `<span class="trace-tag warn">VARIANCE</span><span>${step.text}</span>`;
      } else if (step.type === 'approval') {
        lineEl.innerHTML = `<span class="trace-tag approval">GUARDRAIL</span><span>${step.text}</span>`;
      } else if (step.type === 'action') {
        lineEl.innerHTML = `
          <div class="approval-action-box">
            <span>${step.text}</span>
            <button class="btn-approve-sm" id="demo-action-btn">${step.buttonText}</button>
          </div>
        `;
      }

      terminalTraceBody.appendChild(lineEl);

      const actionBtn = lineEl.querySelector('#demo-action-btn');
      if (actionBtn) {
        actionBtn.addEventListener('click', () => {
          actionBtn.textContent = '&check; Approved';
          actionBtn.style.backgroundColor = '#10b981';
          const confirmedLine = document.createElement('div');
          confirmedLine.className = 'trace-line';
          confirmedLine.style.color = '#34d399';
          confirmedLine.innerHTML = `<span class="trace-tag exec">DISPATCHED</span> Action executed with human digital signature.`;
          terminalTraceBody.appendChild(confirmedLine);
        });
      }

      i++;
      traceTimer = setTimeout(printNextLine, 450);
    }

    printNextLine();
  }

  scenarioCards.forEach(card => {
    card.addEventListener('click', () => {
      scenarioCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      currentScenario = card.getAttribute('data-scenario');
      runDemoTrace(currentScenario);
    });
  });

  if (replayDemoBtn) {
    replayDemoBtn.addEventListener('click', () => {
      runDemoTrace(currentScenario);
    });
  }

  // Run default trace
  runDemoTrace('roof-enquiry');

  // ========================================================
  // 6. CONTROL POLICY SWITCHER
  // ========================================================
  const modeApproveBtn = document.getElementById('mode-approve-btn');
  const modeAutopilotBtn = document.getElementById('mode-autopilot-btn');
  const policyModeDisplay = document.getElementById('policy-mode-display');
  const policyRowsContainer = document.getElementById('policy-rows-container');

  const policyConfigs = {
    autopilot: {
      label: 'AUTOPILOT',
      rows: [
        { action: 'Reply to new enquiries', badge: 'AGENT DOES IT', type: 'green' },
        { action: 'Send appointment reminders', badge: 'AGENT DOES IT', type: 'green' },
        { action: 'Send a quote', badge: 'ASKS YOU FIRST', type: 'red' },
        { action: 'Offer a discount', badge: 'ASKS YOU FIRST', type: 'red' }
      ]
    },
    approve: {
      label: 'STRICT APPROVAL',
      rows: [
        { action: 'Reply to new enquiries', badge: 'ASKS YOU FIRST', type: 'red' },
        { action: 'Send appointment reminders', badge: 'ASKS YOU FIRST', type: 'red' },
        { action: 'Send a quote', badge: 'ASKS YOU FIRST', type: 'red' },
        { action: 'Offer a discount', badge: 'ASKS YOU FIRST', type: 'red' }
      ]
    }
  };

  function updatePolicyMode(mode) {
    if (!policyRowsContainer) return;
    const cfg = policyConfigs[mode];
    policyModeDisplay.textContent = cfg.label;
    policyRowsContainer.innerHTML = cfg.rows.map(r => `
      <div class="policy-row">
        <span class="policy-action">${r.action}</span>
        <span class="policy-badge ${r.type}-badge">${r.badge}</span>
      </div>
    `).join('');
  }

  if (modeApproveBtn && modeAutopilotBtn) {
    modeApproveBtn.addEventListener('click', () => {
      modeApproveBtn.classList.add('active');
      modeAutopilotBtn.classList.remove('active');
      updatePolicyMode('approve');
    });

    modeAutopilotBtn.addEventListener('click', () => {
      modeAutopilotBtn.classList.add('active');
      modeApproveBtn.classList.remove('active');
      updatePolicyMode('autopilot');
    });
  }

  // ========================================================
  // 7. ROI CALCULATOR
  // ========================================================
  const sliderPeople = document.getElementById('slider-people');
  const sliderHours = document.getElementById('slider-hours');
  const sliderRate = document.getElementById('slider-rate');
  const sliderShare = document.getElementById('slider-share');

  const valPeople = document.getElementById('val-people');
  const valHours = document.getElementById('val-hours');
  const valRate = document.getElementById('val-rate');
  const valShare = document.getElementById('val-share');

  const displayManualCost = document.getElementById('display-manual-cost');
  const displayHoursSaved = document.getElementById('display-hours-saved');
  const displayValueSaved = document.getElementById('display-value-saved');

  function updateCalculator() {
    if (!sliderPeople) return;
    const people = parseInt(sliderPeople.value, 10);
    const hours = parseInt(sliderHours.value, 10);
    const rate = parseInt(sliderRate.value, 10);
    const share = parseInt(sliderShare.value, 10) / 100;

    // Display labels
    valPeople.textContent = people;
    valHours.textContent = hours;
    valRate.textContent = `$${rate}`;
    valShare.textContent = `${Math.round(share * 100)}%`;

    // Calculations
    const annualTotalHours = people * hours * 52;
    const manualCost = annualTotalHours * rate;
    const hoursSaved = Math.round(annualTotalHours * share);
    const valueSaved = hoursSaved * rate;

    displayManualCost.textContent = `$${manualCost.toLocaleString()}`;
    displayHoursSaved.textContent = hoursSaved.toLocaleString();
    displayValueSaved.textContent = `$${valueSaved.toLocaleString()}`;
  }

  [sliderPeople, sliderHours, sliderRate, sliderShare].forEach(slider => {
    if (slider) {
      slider.addEventListener('input', updateCalculator);
    }
  });

  updateCalculator();

  // ========================================================
  // 8. 60-SECOND FIT TEST MODAL (Multi-Step Flow)
  // ========================================================
  const fitModal = document.getElementById('fit-modal');
  const closeFitModalBtn = document.getElementById('close-fit-modal');
  const openFitBtns = document.querySelectorAll('.open-fit-modal-btn');

  const fitProgressText = document.getElementById('fit-progress-text');
  const fitProgressFill = document.getElementById('fit-progress-fill');

  const step1 = document.getElementById('fit-step-1');
  const step2 = document.getElementById('fit-step-2');
  const step3 = document.getElementById('fit-step-3');
  const step4 = document.getElementById('fit-step-4');

  const continue1 = document.getElementById('fit-continue-1');
  const continue2 = document.getElementById('fit-continue-2');
  const continue3 = document.getElementById('fit-continue-3');

  const back2 = document.getElementById('fit-back-2');
  const back3 = document.getElementById('fit-back-3');
  const back4 = document.getElementById('fit-back-4');

  const fitOptions = document.querySelectorAll('.fit-option-btn');
  const fitListBtns = document.querySelectorAll('.fit-list-btn');
  const stackChips = document.querySelectorAll('.stack-chip');

  const resultBadge = document.getElementById('result-badge');
  const resultTitle = document.getElementById('result-title');
  const resultBody = document.getElementById('result-body');

  const fitForm = document.getElementById('fit-booking-form');
  const fitSubmitBtn = document.getElementById('fit-submit-btn');
  const fitErrorMessage = document.getElementById('fit-error-message');
  const fitSuccessMessage = document.getElementById('fit-success-message');

  let lastFitFocusTarget = null;
  let currentFitFormMode = 'fit-test';

  function openFitModal(mode = 'fit-test') {
    if (!fitModal) return;
    currentFitFormMode = mode;
    lastFitFocusTarget = document.activeElement;
    // Close sketch modal if open
    if (sketchModal && sketchModal.classList.contains('open')) {
      sketchModal.classList.remove('open');
      sketchModal.setAttribute('aria-hidden', 'true');
    }
    if (fitForm) fitForm.classList.remove('hidden');
    if (fitSuccessMessage) fitSuccessMessage.classList.add('hidden');
    if (fitErrorMessage) {
      fitErrorMessage.classList.add('hidden');
      fitErrorMessage.textContent = '';
    }
    fitModal.classList.add('open');
    fitModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    goToStep(1);
    if (closeFitModalBtn) closeFitModalBtn.focus();
  }

  function closeFitModal() {
    if (!fitModal) return;
    fitModal.classList.remove('open');
    fitModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    if (lastFitFocusTarget && typeof lastFitFocusTarget.focus === 'function') {
      lastFitFocusTarget.focus();
      lastFitFocusTarget = null;
    }
  }

  openFitBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const calendlyUrl = siteConfig.calendlyUrl.trim();
      const isBookingTrigger = btn.hasAttribute('data-calendly-trigger');
      if (isBookingTrigger && calendlyUrl) {
        window.open(calendlyUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      openFitModal(isBookingTrigger ? 'booking' : 'fit-test');
    });
  });

  if (closeFitModalBtn) {
    closeFitModalBtn.addEventListener('click', closeFitModal);
  }

  if (fitModal) {
    fitModal.addEventListener('click', (e) => {
      if (e.target === fitModal) closeFitModal();
    });
  }

  // Keyboard escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSketchModal();
      closeFitModal();
    }
  });

  function goToStep(num) {
    [step1, step2, step3, step4].forEach((s, idx) => {
      if (s) {
        if (idx + 1 === num) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      }
    });

    const percent = num * 25;
    if (fitProgressText) {
      fitProgressText.textContent = num === 4 ? 'YOUR RESULT' : `${percent}% COMPLETED`;
    }
    if (fitProgressFill) {
      fitProgressFill.style.width = `${percent}%`;
    }
  }

  // Step 1 option clicks
  fitOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      opt.classList.toggle('selected');
    });
  });

  if (continue1) {
    continue1.addEventListener('click', () => goToStep(2));
  }

  // Step 2 list clicks (single-select)
  fitListBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      fitListBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  if (back2) back2.addEventListener('click', () => goToStep(1));
  if (continue2) continue2.addEventListener('click', () => goToStep(3));

  // Step 3 chips clicks (multi-select)
  stackChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
    });
  });

  if (back3) back3.addEventListener('click', () => goToStep(2));
  if (continue3) {
    continue3.addEventListener('click', () => {
      // Calculate assessment
      const selectedHours = document.querySelector('.fit-list-btn.selected')?.getAttribute('data-val');
      if (selectedHours === 'under-10') {
        resultBadge.textContent = 'PROBABLY NOT YET';
        resultBadge.className = 'result-badge-red';
        resultTitle.textContent = 'An automation may not pay back here.';
        resultBody.textContent = 'At this volume, or with this much judgment per case, the math is often thin. Book the free call anyway and I will tell you straight.';
      } else {
        resultBadge.textContent = 'HIGH ROI CANDIDATE';
        resultBadge.className = 'result-badge-red text-emerald';
        resultTitle.textContent = 'An automation could save significant weekly hours here.';
        resultBody.textContent = 'Your tool stack and volume look like a strong fit. Book the free 15-minute call and I will map the exact workflow with you.';
      }
      goToStep(4);
    });
  }

  if (back4) back4.addEventListener('click', () => goToStep(3));

  // Web3Forms submission (booking / fit test)
  if (fitForm) {
    fitForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (fitErrorMessage) {
        fitErrorMessage.classList.add('hidden');
        fitErrorMessage.textContent = '';
      }

      const emailInput = document.getElementById('fit-email');
      const nameInput = document.getElementById('fit-name');
      const companyInput = document.getElementById('fit-company');
      const botcheckInput = document.getElementById('fit-botcheck');

      const email = emailInput ? emailInput.value.trim() : '';
      const name = nameInput ? nameInput.value.trim() : '';
      const company = companyInput ? companyInput.value.trim() : '';
      const botcheckVal = botcheckInput ? botcheckInput.value.trim() : '';

      if (botcheckVal !== '') {
        return;
      }
      if (!name) {
        if (fitErrorMessage) {
          fitErrorMessage.textContent = 'Please enter your name.';
          fitErrorMessage.classList.remove('hidden');
        }
        if (nameInput) nameInput.focus();
        return;
      }
      if (!email || !EMAIL_RE.test(email)) {
        if (fitErrorMessage) {
          fitErrorMessage.textContent = 'Please enter a valid email address.';
          fitErrorMessage.classList.remove('hidden');
        }
        if (emailInput) emailInput.focus();
        return;
      }

      const selectedWorkflows = Array.from(document.querySelectorAll('.fit-option-btn.selected'))
        .map(btn => btn.querySelector('.opt-title')?.textContent.trim() || btn.textContent.trim());
      const selectedVolume = document.querySelector('.fit-list-btn.selected')?.textContent.trim() || '';
      const selectedTools = Array.from(document.querySelectorAll('.stack-chip.selected'))
        .map(chip => chip.textContent.trim());

      const formLabel = currentFitFormMode === 'booking' ? 'Book a call' : '60-second fit test';
      const payload = {
        name,
        email,
        replyto: email,
        botcheck: false,
        workflows: selectedWorkflows.join(', ') || 'None selected',
        weekly_hours: selectedVolume || 'Not specified',
        tools: selectedTools.join(', ') || 'None selected',
        fit_result: resultTitle ? resultTitle.textContent.trim() : ''
      };
      if (company) {
        payload.company = company;
      }

      const originalBtnText = fitSubmitBtn ? fitSubmitBtn.textContent : 'Send request';
      if (fitSubmitBtn) {
        fitSubmitBtn.disabled = true;
        fitSubmitBtn.textContent = 'Sending...';
      }

      try {
        await submitToWeb3Forms(formLabel, payload);
        fitForm.classList.add('hidden');
        if (fitSuccessMessage) {
          const successPara = fitSuccessMessage.querySelector('p');
          if (successPara) {
            successPara.textContent = "Thanks, I've got your details. I'll email you to arrange a time.";
          }
          fitSuccessMessage.classList.remove('hidden');
        }
      } catch (err) {
        if (fitErrorMessage) {
          fitErrorMessage.innerHTML = buildFormErrorHtml();
          fitErrorMessage.classList.remove('hidden');
        }
      } finally {
        if (fitSubmitBtn) {
          fitSubmitBtn.disabled = false;
          fitSubmitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  // ========================================================
  // 9. HOW IT WORKS MODAL (Shared by Agents & Local Automations)
  // ========================================================
  const localDemoModal = document.getElementById('local-demo-modal');
  const closeLocalModalBtn = document.getElementById('close-local-modal');
  const replayLocalDemoBtn = document.getElementById('replay-local-demo');
  const localModalCategory = document.getElementById('local-modal-category');
  const localModalTitle = document.getElementById('local-modal-title');
  const localModalDesc = document.getElementById('local-modal-desc');
  const modalToolsBlock = document.getElementById('modal-tools-block');
  const localModalTools = document.getElementById('local-modal-tools');
  const localChannelName = document.getElementById('local-channel-name');
  const localChatTimeline = document.getElementById('local-chat-timeline');
  const modalHandoffBlock = document.getElementById('modal-handoff-block');
  const localModalHandoffText = document.getElementById('local-modal-handoff-text');
  const modalBookCallBtn = document.getElementById('modal-book-call-btn');
  const localDemoBtns = document.querySelectorAll('.local-demo-btn');

  const localDemos = {
    'missed-call': {
      title: 'Missed-call text-back',
      desc: 'Sends a text within seconds of a missed call, with a link to book.',
      rule: 'the customer asks for something unusual or sounds upset.',
      channel: 'SMS Automation',
      steps: [
        { role: 'Trigger', text: 'Missed call from a new customer, 6:12 pm' },
        { role: 'Agent', text: "Hi, it's Bright Smile Dental. Sorry we missed you! Want to book a time?" },
        { role: 'Customer', text: 'Yes, anything Friday?' },
        { role: 'Agent', text: 'Friday 3:00 pm is open. Shall I book it?' },
        { role: 'Result', text: "Booked. Added to the owner's calendar." }
      ]
    },
    'ai-receptionist': {
      title: 'AI receptionist',
      desc: "Answers calls and common questions, takes the customer's details, and passes them to you.",
      rule: "it's an emergency, a complaint, or a question outside the answers you approved.",
      channel: 'Voice & Dispatch System',
      steps: [
        { role: 'Trigger', text: 'Call at 9:40 pm, after hours' },
        { role: 'Agent', text: 'Thanks for calling Northside Plumbing. How can I help?' },
        { role: 'Customer', text: 'Do you do emergency call-outs?' },
        { role: 'Agent', text: "Yes. I'll take a few details and pass them to the team. What's your address and the problem?" },
        { role: 'Result', text: 'Marked urgent. Summary sent to the owner right away.' }
      ]
    },
    'whatsapp-booking': {
      title: 'Text-message booking (SMS)',
      desc: 'Customers pick a time in chat and get a confirmation and a reminder. Also available on WhatsApp where your customers use it.',
      rule: 'they need a reschedule or special request outside your booking rules.',
      channel: 'Text-Message Booking',
      steps: [
        { role: 'Customer', text: 'Are you free Friday?' },
        { role: 'Agent', text: 'Yes! I have 10:00, 1:00 and 3:00. Which suits you?' },
        { role: 'Customer', text: '3:00 please' },
        { role: 'Agent', text: "Confirmed for Friday at 3:00 pm. I'll remind you the day before." },
        { role: 'Owner', text: 'New booking added to your calendar.' }
      ]
    },
    'instant-quotes': {
      title: 'Instant quotes',
      desc: 'Collects the job details and sends a quote in minutes using your price rules.',
      rule: 'the job falls outside your price rules.',
      channel: 'Instant Price Estimator',
      steps: [
        { role: 'Customer', text: 'How much for an AC service?' },
        { role: 'Agent', text: "I can help with that. What's the AC model, your area, and what's the problem?" },
        { role: 'Customer', text: 'Split AC, Zone 3, not cooling' },
        { role: 'Agent', text: "Based on your price list, that's [quote amount]. Want me to book a visit?" },
        { role: 'Result', text: 'Quote sent in 2 minutes. If a job is outside the price rules, the owner approves it first.' }
      ]
    },
    'review-requests': {
      title: 'Review requests',
      desc: 'Asks customers for a Google review after each job.',
      rule: 'a customer replies unhappy. That message goes to you privately.',
      channel: 'Reputation & Review Flow',
      steps: [
        { role: 'Trigger', text: 'Job marked done' },
        { role: 'Agent', text: 'Thanks for choosing us! Would you leave a quick review? [link]' },
        { role: 'Customer', text: 'Sure, done!' },
        { role: 'Result', text: 'New 5-star Google review.' },
        { role: 'Owner', text: 'If a customer replies unhappy, the message goes only to you, not to Google.' }
      ]
    },
    'win-back': {
      title: 'Win-back messages',
      desc: "Reaches out to past customers who haven't booked in a while.",
      rule: "a reply asks something the system can't answer.",
      channel: 'Win-back Retention Agent',
      steps: [
        { role: 'Trigger', text: "Customer's last visit was 6 months ago" },
        { role: 'Agent', text: "Hi Sam, it's been a while since your last visit. We have openings this week." },
        { role: 'Customer', text: 'Yes please, Thursday?' },
        { role: 'Agent', text: 'Thursday 4:00 pm is free. Booked!' },
        { role: 'Result', text: 'A past customer is back on the calendar.' }
      ]
    }
  };

  let currentActiveDemoData = null;
  let localStepTimeouts = [];
  let lastLocalFocusTarget = null;

  function clearLocalTimeouts() {
    localStepTimeouts.forEach(t => clearTimeout(t));
    localStepTimeouts = [];
  }

  function renderLocalStep(step) {
    const roleLower = step.role.toLowerCase();
    const roleUpper = step.role.toUpperCase();

    if (roleLower === 'trigger') {
      return `
        <div class="chat-step chat-step-trigger">
          <span class="chat-step-tag tag-trigger">TRIGGER</span>
          <span class="chat-trigger-text">${step.text}</span>
        </div>
      `;
    }
    if (roleLower === 'person' || roleLower === 'owner') {
      return `
        <div class="chat-step chat-step-person">
          <div class="bubble-person">
            <div class="bubble-header"><span class="chat-step-tag tag-person">${roleUpper}</span></div>
            <p class="chat-msg">${step.text}</p>
          </div>
        </div>
      `;
    }
    if (roleLower === 'result') {
      return `
        <div class="chat-step chat-step-result">
          <div class="bubble-result">
            <div class="bubble-header"><span class="chat-step-tag tag-result">RESULT</span></div>
            <p class="chat-msg">${step.text}</p>
          </div>
        </div>
      `;
    }
    if (roleLower === 'customer') {
      return `
        <div class="chat-step chat-step-customer">
          <div class="bubble-customer">
            <div class="bubble-header"><span class="chat-step-tag tag-customer">CUSTOMER</span></div>
            <p class="chat-msg">${step.text}</p>
          </div>
        </div>
      `;
    }
    // Agent
    return `
      <div class="chat-step chat-step-agent">
        <div class="bubble-agent">
          <div class="bubble-header"><span class="chat-step-tag tag-agent">AGENT</span></div>
          <p class="chat-msg">${step.text}</p>
        </div>
      </div>
    `;
  }

  function playLocalTimeline(steps, channelName) {
    clearLocalTimeouts();
    if (!localChatTimeline) return;
    if (localChannelName) localChannelName.textContent = channelName || 'Live Simulation';

    localChatTimeline.innerHTML = (steps || []).map(s => renderLocalStep(s)).join('');
    const stepEls = localChatTimeline.querySelectorAll('.chat-step');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      stepEls.forEach(el => el.classList.add('visible'));
      return;
    }

    stepEls.forEach((el, idx) => {
      const timeoutId = setTimeout(() => {
        el.classList.add('visible');
        localChatTimeline.scrollTop = localChatTimeline.scrollHeight;
      }, idx * 1200);
      localStepTimeouts.push(timeoutId);
    });
  }

  function openSharedDemoModal(data) {
    if (!localDemoModal) return;
    lastLocalFocusTarget = document.activeElement;
    currentActiveDemoData = data;

    if (localModalCategory) {
      localModalCategory.textContent = data.category || 'AUTOMATION';
    }
    if (localModalTitle) {
      localModalTitle.textContent = data.title;
    }
    if (localModalDesc) {
      localModalDesc.textContent = data.desc;
    }

    if (modalToolsBlock && localModalTools) {
      if (data.tools && data.tools.length > 0) {
        localModalTools.innerHTML = data.tools.map(t => `<span class="tool-chip">${t}</span>`).join('');
        modalToolsBlock.style.display = 'block';
      } else {
        modalToolsBlock.style.display = 'none';
      }
    }

    if (modalHandoffBlock && localModalHandoffText) {
      if (data.rule) {
        localModalHandoffText.textContent = data.rule;
        modalHandoffBlock.style.display = 'block';
      } else {
        modalHandoffBlock.style.display = 'none';
      }
    }

    localDemoModal.classList.add('open');
    localDemoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    playLocalTimeline(data.steps, data.channel);

    if (closeLocalModalBtn) {
      closeLocalModalBtn.focus();
    }
  }

  function closeLocalModal() {
    if (!localDemoModal) return;
    clearLocalTimeouts();
    localDemoModal.classList.remove('open');
    localDemoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    if (lastLocalFocusTarget && typeof lastLocalFocusTarget.focus === 'function') {
      lastLocalFocusTarget.focus();
    }
  }

  // Local Business buttons
  localDemoBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const demoKey = btn.getAttribute('data-demo');
      const demo = localDemos[demoKey];
      if (!demo) return;
      openSharedDemoModal({
        title: demo.title,
        category: 'LOCAL BUSINESS',
        desc: demo.desc,
        tools: [],
        rule: demo.rule || '',
        steps: demo.steps,
        channel: demo.channel
      });
    });
  });

  if (closeLocalModalBtn) {
    closeLocalModalBtn.addEventListener('click', closeLocalModal);
  }

  if (replayLocalDemoBtn) {
    replayLocalDemoBtn.addEventListener('click', () => {
      if (currentActiveDemoData && currentActiveDemoData.steps) {
        playLocalTimeline(currentActiveDemoData.steps, currentActiveDemoData.channel);
      }
    });
  }

  if (modalBookCallBtn) {
    modalBookCallBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeLocalModal();
      openFitModal();
    });
  }

  if (localDemoModal) {
    localDemoModal.addEventListener('click', (e) => {
      if (e.target === localDemoModal) {
        closeLocalModal();
      }
    });

    localDemoModal.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const focusable = localDemoModal.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && localDemoModal && localDemoModal.classList.contains('open')) {
      closeLocalModal();
    }
  });

  // Shared Tab focus trap for Sketch & Fit modals
  function attachFocusTrap(modalEl) {
    if (!modalEl) return;
    modalEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(modalEl.querySelectorAll(
        'button:not([disabled]), [href], input:not([type="hidden"]):not(.hp-field), select, textarea, [tabindex]:not([tabindex="-1"])'
      )).filter(el => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }
  attachFocusTrap(sketchModal);
  attachFocusTrap(fitModal);

  // ========================================================
  // 10. SCROLL REVEAL, NAV HIGHLIGHTING & STICKY MOBILE BAR
  // ========================================================
  const revealTargets = document.querySelectorAll('.section .section-title, .automate-group-card, .local-biz-card, .vs-card, .what-get-card, .pricing-split-card, .timeline-step');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach(el => el.classList.add('reveal-on-scroll'));
    const revealObs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach(el => revealObs.observe(el));
  }

  // Highlight active nav link and toggle sticky mobile bar
  const navSectionLinks = Array.from(document.querySelectorAll('.nav-links a.nav-link'));
  const mobileStickyBar = document.getElementById('mobile-sticky-bar');
  const heroSection = document.getElementById('hero');

  function handleScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (mobileStickyBar && heroSection) {
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      if (scrollY > heroBottom - 80) {
        mobileStickyBar.classList.add('visible');
        mobileStickyBar.setAttribute('aria-hidden', 'false');
      } else {
        mobileStickyBar.classList.remove('visible');
        mobileStickyBar.setAttribute('aria-hidden', 'true');
      }
    }

    if (navSectionLinks.length > 0) {
      let currentId = '';
      navSectionLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        const target = document.querySelector(href);
        if (target && target.offsetTop <= scrollY + 140) {
          currentId = href;
        }
      });
      navSectionLinks.forEach(link => {
        if (link.getAttribute('href') === currentId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

});
