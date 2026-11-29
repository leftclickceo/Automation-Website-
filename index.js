/**
 * LEFTCLICKCEO — INTERACTIVE SCRIPTS
 * Exactly matching the behavior and UX demonstrated in the preview
 */

// ========================================================
// SITE CONFIGURATION (Single config for contact & booking)
// - linkedinUrl / contactEmail: shown in About section only when filled.
// - bookingFormEndpoint: POST endpoint (e.g. Formspree, Web3Forms, or backend API)
//   for the fit-call booking form. If empty and contactEmail is set,
//   FormSubmit AJAX (https://formsubmit.co/ajax/<contactEmail>) is used.
// ========================================================
const siteConfig = {
  linkedinUrl: '',
  contactEmail: '',
  bookingFormEndpoint: ''
};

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
  let hasAboutLink = false;

  if (aboutLinkedinEl && siteConfig.linkedinUrl.trim()) {
    aboutLinkedinEl.href = siteConfig.linkedinUrl.trim();
    aboutLinkedinEl.style.display = 'inline-flex';
    hasAboutLink = true;
  }
  if (aboutEmailEl && siteConfig.contactEmail.trim()) {
    const email = siteConfig.contactEmail.trim();
    aboutEmailEl.href = `mailto:${email}`;
    aboutEmailEl.textContent = email;
    aboutEmailEl.style.display = 'inline-flex';
    hasAboutLink = true;
  }
  if (aboutLinksContainer && hasAboutLink) {
    aboutLinksContainer.style.display = 'flex';
  }

  // ========================================================
  // 1. ROTATING HEADLINE WORD
  // ========================================================
  const rotatingWordEl = document.getElementById('rotating-word');
  const words = ['enquiry', 'quote', 'follow-up', 'review'];
  let currentWordIdx = 0;

  if (rotatingWordEl) {
    setInterval(() => {
      rotatingWordEl.classList.add('fade-out');
      setTimeout(() => {
        currentWordIdx = (currentWordIdx + 1) % words.length;
        rotatingWordEl.textContent = words[currentWordIdx];
        rotatingWordEl.classList.remove('fade-out');
        rotatingWordEl.classList.add('fade-in');
        setTimeout(() => {
          rotatingWordEl.classList.remove('fade-in');
        }, 250);
      }, 250);
    }, 2800);
  }

  // ========================================================
  // 2. MOBILE DRAWER TOGGLE
  // ========================================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });

    mobileDrawer.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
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
  const pillChips = document.querySelectorAll('.pill-chip');

  const modalAgentTitle = document.getElementById('modal-agent-title');
  const modalAgentSub = document.getElementById('modal-agent-sub');
  const modalTriggerText = document.getElementById('modal-trigger-text');
  const modalHandsOffText = document.getElementById('modal-hands-off-text');
  const modalStepsList = document.getElementById('modal-steps-list');
  const modalConnectsTags = document.getElementById('modal-connects-tags');
  const modalStartText = document.getElementById('modal-start-text');

  const sketchPlaybook = {
    'reply-lead': {
      title: 'Lead Responder',
      query: 'Reply to every new enquiry within a minute',
      trigger: 'A new enquiry or contact form submission occurs.',
      handsOff: 'Complex custom requirements or high-priority enterprise accounts.',
      steps: [
        'Enriches company and contact details within 45 seconds',
        'Validates enquiry details against approved rules',
        'Drafts tailored response addressing their specific request',
        'Routes booking link or alerts your phone with lead brief'
      ],
      connects: ['HubSpot', 'SMS', 'Slack', 'Gmail'],
      start: 'Fixed price, agreed on the free call. Demo before you pay.'
    },
    'follow-quote': {
      title: 'Quote Agent',
      query: 'Follow up on every quote automatically',
      trigger: 'A quote has been delivered with no customer response after 48 hours.',
      handsOff: 'The customer requests custom discounts, changes, or sounds hesitant.',
      steps: [
        'Monitors active quotes and delivery status',
        'Sends friendly, automated follow-up via email or SMS',
        'Answers common questions about quote items using approved price rules',
        'Notifies you immediately when the customer approves or has questions'
      ],
      connects: ['Email', 'CRM', 'SMS', 'Stripe'],
      start: 'Fixed price, agreed on the free call. Demo before you pay.'
    },
    'ask-review': {
      title: 'Review Agent',
      query: 'Ask every customer for a review',
      trigger: 'A service job, appointment, or order is marked complete.',
      handsOff: 'Customer notes any complaint, issue, or negative feedback.',
      steps: [
        'Detects completed job or customer visit in your system',
        'Sends a friendly satisfaction text within a calibrated window',
        'Directs customers to Google Review page with a 1-tap link',
        'Routes any negative feedback directly to you before it goes public'
      ],
      connects: ['Google Business', 'SMS', 'CRM'],
      start: 'Fixed price, agreed on the free call. Demo before you pay.'
    },
    'match-invoices': {
      title: 'Invoice Processor',
      query: 'Match invoices to purchase orders',
      trigger: 'An invoice or payment record arrives in AP inbox.',
      handsOff: "Amounts don't match, or the vendor is new.",
      steps: [
        'Reads every line item from incoming PDF or vendor portal',
        'Matches it to the purchase order or ERP ledger',
        'Flags variance exceeding $1.00 or unmatched line items',
        'Prepares clean reconciliation bundle for Controller approval'
      ],
      connects: ['Email', 'Accounting', 'Google Sheets'],
      start: 'Fixed price, agreed on the free call. Demo before you pay.'
    },
    'resolve-ticket': {
      title: 'Ticket Resolver',
      query: 'Resolve refund and order-status tickets',
      trigger: 'A customer files a support ticket regarding order status or return.',
      handsOff: 'Refunds exceeding threshold, or angry sentiment.',
      steps: [
        'Parses order ID and fetches real-time carrier delivery status',
        'Validates return window and policy condition',
        'Automatically triggers refund if order is within policy rules',
        'Drafts empathetic response and requests supervisor sign-off for exceptions'
      ],
      connects: ['Zendesk', 'Shopify', 'Stripe', 'Gorgias'],
      start: 'Fixed price, agreed on the free call. Demo before you pay.'
    },
    'monday-slack': {
      title: 'Reporting Agent',
      query: 'Send the Monday numbers to Slack',
      trigger: 'Scheduled execution every Monday at 07:30 AM EST.',
      handsOff: 'Metric anomaly detected (>25% weekly drop in core KPIs).',
      steps: [
        'Queries transactional DB, Google Analytics, and Stripe revenue feed',
        'Calculates WoW changes in MRR, gross churn, and active users',
        'Synthesizes top 3 positive drivers and top 2 operational bottlenecks',
        'Publishes executive visual summary card directly to #leadership'
      ],
      connects: ['Postgres', 'Stripe', 'Slack', 'Metabase'],
      start: 'Fixed price, agreed on the free call. Demo before you pay.'
    }
  };

  function openSketchModal(data) {
    if (!sketchModal) return;
    modalAgentTitle.textContent = data.title;
    modalAgentSub.innerHTML = `For: &ldquo;${data.query}&rdquo;`;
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

    sketchModal.classList.add('open');
    sketchModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeSketchModal() {
    if (!sketchModal) return;
    sketchModal.classList.remove('open');
    sketchModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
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
      const key = chip.getAttribute('data-workflow');
      if (sketchPlaybook[key]) {
        heroSketchInput.value = sketchPlaybook[key].query;
        openSketchModal(sketchPlaybook[key]);
      }
    });
  });

  if (heroSketchBtn && heroSketchInput) {
    heroSketchBtn.addEventListener('click', () => {
      const query = heroSketchInput.value.trim() || 'Custom Workflow Agent';

      // Check if it matches a preset
      let matched = null;
      for (const key in sketchPlaybook) {
        if (sketchPlaybook[key].query.toLowerCase().includes(query.toLowerCase()) ||
          query.toLowerCase().includes(sketchPlaybook[key].title.toLowerCase())) {
          matched = sketchPlaybook[key];
          break;
        }
      }

      if (matched) {
        openSketchModal(matched);
      } else {
        // Dynamic custom generation
        openSketchModal({
          title: query.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') + ' Agent',
          query: query,
          trigger: `New event or batch trigger matching '${query}' in your workspace.`,
          handsOff: 'Edge cases, unauthorized spend thresholds, or unexpected input schemas.',
          steps: [
            `Ingests raw inputs and standardizes data structures for ${query}`,
            'Executes deterministic policy rules and checks internal data models',
            'Prepares verified execution payload and logs audit reasoning',
            'Hands off ambiguous cases to human team before committing actions'
          ],
          connects: ['Your Cloud', 'Custom API', 'Slack'],
          start: 'Fixed price, agreed on the free call. Demo before you pay.'
        });
      }
    });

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
  // 4. "WHAT WE BUILD" MATRIX DIRECTORY
  // ========================================================
  const matrixTabs = document.querySelectorAll('.matrix-tab-btn');
  const matrixContainer = document.getElementById('matrix-cards-container');

  const agentsDatabase = {
    sales: [
      {
        name: 'Lead Responder',
        desc: 'Researches every inbound lead, scores it against your ideal customer and drafts a hyper-personalized response.',
        tools: ['HubSpot', 'Gmail', 'Clearbit'],
        asks: 'Asks a person when account size > 500 or budget is unconfirmed.'
      },
      {
        name: 'Meeting Prepper',
        desc: 'Sends your rep a one-page brief before each call: who they are, what changed, past tickets and talking points.',
        tools: ['Calendar', 'LinkedIn', 'Slack'],
        asks: 'Asks a person when conflicting relationship records are found.'
      },
      {
        name: 'Follow-up Closer',
        desc: 'Turns call notes and recordings into CRM updates, next steps, contracts and follow-up emails so nothing drops.',
        tools: ['Gong', 'Salesforce', 'DocuSign'],
        asks: 'Asks a person before sending any revised price quotes.'
      }
    ],
    support: [
      {
        name: 'Ticket Resolver',
        desc: 'Handles routine order tracking, account questions, password resets and address changes across chat and email.',
        tools: ['Zendesk', 'Shopify', 'Klaviyo'],
        asks: 'Asks a person when customer sentiment drops or refund > $50.'
      },
      {
        name: 'Dispute Handler',
        desc: 'Reviews chargeback notifications, gathers delivery proofs and evidence logs, and drafts bank responses.',
        tools: ['Stripe', 'FedEx', 'Email'],
        asks: 'Asks a person when dispute amount exceeds standard authorization.'
      },
      {
        name: 'Feedback Synthesizer',
        desc: 'Categorizes every customer complaint into product feature requests and reports weekly clusters to engineering.',
        tools: ['Intercom', 'Linear', 'Notion'],
        asks: 'Asks a person when severe security or downtime reports emerge.'
      }
    ],
    operations: [
      {
        name: 'Reporting Agent',
        desc: 'Queries databases and third-party dashboards, calculates week-over-week deltas, and delivers Monday morning briefs.',
        tools: ['Postgres', 'Stripe', 'Slack'],
        asks: 'Asks a person when variance exceeds 20% compared to forecast.'
      },
      {
        name: 'Vendor Onboarder',
        desc: 'Collects W-9s, NDAs, security questionnaires, and bank verification details into compliance records.',
        tools: ['Airtable', 'DocuSign', 'Drive'],
        asks: 'Asks a person when security certificate fails automated audit.'
      },
      {
        name: 'Inventory Balancer',
        desc: 'Monitors regional fulfillment centers, projects restock dates based on velocity, and drafts POs for low stock.',
        tools: ['ShipBob', 'ERP', 'Excel'],
        asks: 'Asks a person before releasing batch payment to suppliers.'
      }
    ],
    finance: [
      {
        name: 'Invoice Processor',
        desc: 'Reads every line from incoming invoices, checks them against purchase orders, and pre-populates the ledger.',
        tools: ['Sheets', 'Accounting', 'Email'],
        asks: "Asks a person when amounts don't match or a vendor is new."
      },
      {
        name: 'Billing Reconciler',
        desc: 'Matches incoming wire receipts and Stripe transactions to customer contracts and flags unearned revenue.',
        tools: ['Payments', 'QuickBooks', 'Bank API'],
        asks: 'Asks a person when a customer disputes or asks for custom terms.'
      },
      {
        name: 'Expense Auditor',
        desc: 'Reviews receipts submitted on corporate cards against company travel policies and flags duplicates or overages.',
        tools: ['Ramp', 'Brex', 'Slack'],
        asks: "Asks a person when any transaction doesn't reconcile."
      }
    ]
  };

  // ========================================================
  // DEMO TIMELINE STEPS FOR "WHAT WE BUILD" AGENT CARDS
  // Keyed by agent name.
  // To edit or add steps for any agent, update its entry below.
  // Supported roles: 'Trigger', 'Agent', 'Person', 'Result'
  // ========================================================
  const agentDemoSteps = {
    'Lead Responder': [
      { role: 'Trigger', text: 'New inbound lead inquiry submitted through website form.' },
      { role: 'Agent', text: 'Enriches lead profile and checks qualification criteria.' },
      { role: 'Agent', text: 'Account size exceeds 500 threshold with unconfirmed budget.' },
      { role: 'Person', text: 'Flagged for account executive review before sending reply.' },
      { role: 'Result', text: 'Lead briefing and drafted response sent to rep.' }
    ],
    'Meeting Prepper': [
      { role: 'Trigger', text: 'Discovery call scheduled on the calendar for tomorrow morning.' },
      { role: 'Agent', text: 'Pulls attendee profile, interaction history, and past support tickets.' },
      { role: 'Agent', text: 'Conflicting account contact records detected across CRM entries.' },
      { role: 'Person', text: 'Requests rep confirmation on primary account stakeholder.' },
      { role: 'Result', text: 'One-page pre-call brief delivered to rep in Slack.' }
    ],
    'Follow-up Closer': [
      { role: 'Trigger', text: 'Sales call recording completed and uploaded.' },
      { role: 'Agent', text: 'Extracts action items, updates deal stage, and drafts follow-up email.' },
      { role: 'Agent', text: 'Prospect requested custom pricing terms during call.' },
      { role: 'Person', text: 'Prompts rep to approve revised pricing before sending.' },
      { role: 'Result', text: 'Call summary logged and approved follow-up email queued.' }
    ],
    'Ticket Resolver': [
      { role: 'Trigger', text: 'Support ticket received asking for order tracking update.' },
      { role: 'Agent', text: 'Locates shipping carrier tracking details and verifies order status.' },
      { role: 'Trigger', text: 'Customer replies requesting a refund exceeding $50 threshold.' },
      { role: 'Person', text: 'Routes ticket to support manager for manual refund authorization.' },
      { role: 'Result', text: 'Tracking status sent; refund request queued for operator.' }
    ],
    'Dispute Handler': [
      { role: 'Trigger', text: 'Chargeback notification received from payment processor.' },
      { role: 'Agent', text: 'Compiles signed delivery proof, order logs, and customer history.' },
      { role: 'Agent', text: 'Disputed charge amount exceeds standard authorization threshold.' },
      { role: 'Person', text: 'Notifies finance lead to review drafted contest response.' },
      { role: 'Result', text: 'Evidence package prepared and awaiting final confirmation.' }
    ],
    'Feedback Synthesizer': [
      { role: 'Trigger', text: 'Incoming customer feedback and survey responses received.' },
      { role: 'Agent', text: 'Categorizes comments into product feature buckets and logs clusters.' },
      { role: 'Trigger', text: 'Critical keyword indicates potential service outage.' },
      { role: 'Person', text: 'Immediately alerts on-call engineering lead.' },
      { role: 'Result', text: 'Weekly summary updated and urgent report flagged.' }
    ],
    'Reporting Agent': [
      { role: 'Trigger', text: 'Weekly scheduled reporting run initiated.' },
      { role: 'Agent', text: 'Queries database metrics and computes week-over-week deltas.' },
      { role: 'Agent', text: 'Metric discrepancy exceeds 20% compared to forecast baseline.' },
      { role: 'Person', text: 'Requests operator validation before dispatching brief.' },
      { role: 'Result', text: 'Validated weekly report posted to operations channel.' }
    ],
    'Vendor Onboarder': [
      { role: 'Trigger', text: 'New vendor intake record created in database.' },
      { role: 'Agent', text: 'Sends onboarding packet and tracks required compliance forms.' },
      { role: 'Agent', text: 'Uploaded security certificate fails automated audit check.' },
      { role: 'Person', text: 'Alerts compliance officer to inspect vendor documentation.' },
      { role: 'Result', text: 'Verified documents archived and exception flagged.' }
    ],
    'Inventory Balancer': [
      { role: 'Trigger', text: 'Daily warehouse inventory sync completes.' },
      { role: 'Agent', text: 'Calculates restock dates based on recent fulfillment velocity.' },
      { role: 'Agent', text: 'Drafts replenishment purchase order for low-stock items.' },
      { role: 'Person', text: 'Hands off purchase order to operations manager for payment release.' },
      { role: 'Result', text: 'Restock PO drafted and queued for approval.' }
    ],
    'Invoice Processor': [
      { role: 'Trigger', text: 'New vendor invoice arrives via accounting inbox.' },
      { role: 'Agent', text: 'Extracts line items, totals, and matched purchase order number.' },
      { role: 'Agent', text: 'Invoice total does not match approved purchase order record.' },
      { role: 'Person', text: 'Flags line discrepancy for controller review.' },
      { role: 'Result', text: 'Audit note attached and pre-filled entry held for approval.' }
    ],
    'Billing Reconciler': [
      { role: 'Trigger', text: 'Daily bank deposit feed connects and syncs transactions.' },
      { role: 'Agent', text: 'Matches payment records to active customer contract billing schedules.' },
      { role: 'Trigger', text: 'Customer payment note requests custom settlement schedule.' },
      { role: 'Person', text: 'Alerts billing manager to review requested contract adjustment.' },
      { role: 'Result', text: 'Matched accounts reconciled and disputed entry routed to person.' }
    ],
    'Expense Auditor': [
      { role: 'Trigger', text: 'Corporate card receipt uploaded by employee.' },
      { role: 'Agent', text: 'Matches receipt amount, merchant category, and expense policy.' },
      { role: 'Agent', text: 'Submitted transaction receipt does not reconcile with card statement.' },
      { role: 'Person', text: 'Requests employee clarification and controller sign-off.' },
      { role: 'Result', text: 'Policy-compliant expenses approved; unverified charge flagged.' }
    ]
  };

  function openAgentCardModal(agentName, cat) {
    if (!agentsDatabase[cat]) return;
    const agent = agentsDatabase[cat].find(a => a.name === agentName);
    if (!agent) return;
    const steps = agentDemoSteps[agentName] || [];
    openSharedDemoModal({
      title: agent.name,
      category: cat.toUpperCase(),
      desc: agent.desc,
      tools: agent.tools,
      rule: agent.asks,
      steps: steps,
      channel: `${agent.name} Simulation`
    });
  }

  function renderAgents(cat) {
    if (!matrixContainer || !agentsDatabase[cat]) return;
    const cards = agentsDatabase[cat];
    matrixContainer.innerHTML = cards.map(c => `
      <div class="agent-dir-card" tabindex="0" role="button" aria-haspopup="dialog" aria-label="${c.name} - See how it works" data-agent="${c.name}" data-cat="${cat}">
        <div>
          <h3 class="card-agent-name">${c.name}</h3>
          <p class="card-agent-desc">${c.desc}</p>
        </div>
        <div class="card-bottom-meta">
          <div class="tools-group">
            <span>TOOLS:</span>
            ${c.tools.map(t => `<span class="tool-chip">${t}</span>`).join('')}
          </div>
          <div class="asks-rule-box">
            <strong>Rule:</strong> ${c.asks}
          </div>
          <div class="card-action-link-wrap">
            <span class="card-see-link">See how it works &rarr;</span>
          </div>
        </div>
      </div>
    `).join('');

    const cardEls = matrixContainer.querySelectorAll('.agent-dir-card');
    cardEls.forEach(card => {
      let isDragging = false;
      let startX = 0;
      let startY = 0;

      card.addEventListener('pointerdown', (e) => {
        startX = e.clientX;
        startY = e.clientY;
        isDragging = false;
      });

      card.addEventListener('pointermove', (e) => {
        if (Math.abs(e.clientX - startX) > 8 || Math.abs(e.clientY - startY) > 8) {
          isDragging = true;
        }
      });

      card.addEventListener('click', (e) => {
        if (isDragging) {
          e.preventDefault();
          return;
        }
        const agentName = card.getAttribute('data-agent');
        const agentCat = card.getAttribute('data-cat');
        openAgentCardModal(agentName, agentCat);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const agentName = card.getAttribute('data-agent');
          const agentCat = card.getAttribute('data-cat');
          openAgentCardModal(agentName, agentCat);
        }
      });
    });
  }

  matrixTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      matrixTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderAgents(tab.getAttribute('data-cat'));
    });
  });

  // Render initial tab (sales)
  renderAgents('sales');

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

  function openFitModal() {
    if (!fitModal) return;
    // Close sketch modal if open
    closeSketchModal();
    if (fitForm) fitForm.classList.remove('hidden');
    if (fitSuccessMessage) fitSuccessMessage.classList.add('hidden');
    if (fitErrorMessage) {
      fitErrorMessage.classList.add('hidden');
      fitErrorMessage.textContent = '';
    }
    fitModal.classList.add('open');
    fitModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    goToStep(1);
  }

  function closeFitModal() {
    if (!fitModal) return;
    fitModal.classList.remove('open');
    fitModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openFitBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openFitModal();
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
        resultTitle.textContent = 'An agent may not pay back here.';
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

  // Real Form submission (sends to configured endpoint or FormSubmit AJAX)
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

      const email = emailInput ? emailInput.value.trim() : '';
      const name = nameInput ? nameInput.value.trim() : '';
      const company = companyInput ? companyInput.value.trim() : '';

      const selectedWorkflows = Array.from(document.querySelectorAll('.fit-option-btn.selected'))
        .map(btn => btn.textContent.trim());
      const selectedVolume = document.querySelector('.fit-list-btn.selected')?.textContent.trim() || '';
      const selectedTools = Array.from(document.querySelectorAll('.stack-chip.selected'))
        .map(chip => chip.textContent.trim());

      const explicitEndpoint = siteConfig.bookingFormEndpoint.trim();
      const contactEmail = siteConfig.contactEmail.trim();
      const endpoint = explicitEndpoint || (contactEmail ? `https://formsubmit.co/ajax/${encodeURIComponent(contactEmail)}` : '');

      if (!endpoint) {
        if (fitErrorMessage) {
          fitErrorMessage.textContent = 'Form submission is not connected yet. Set bookingFormEndpoint or contactEmail in index.js to receive submissions.';
          fitErrorMessage.classList.remove('hidden');
        }
        return;
      }

      const originalBtnText = fitSubmitBtn ? fitSubmitBtn.textContent : 'Send request';
      if (fitSubmitBtn) {
        fitSubmitBtn.disabled = true;
        fitSubmitBtn.textContent = 'Sending...';
      }

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            company: company || 'Not provided',
            workflows: selectedWorkflows.join(', ') || 'None selected',
            weeklyHours: selectedVolume || 'Not specified',
            tools: selectedTools.join(', ') || 'None selected',
            assessment: resultTitle ? resultTitle.textContent : '',
            _subject: `New 15-min call request from ${name || email}`
          })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || `Server returned ${response.status}`);
        }

        fitForm.classList.add('hidden');
        if (fitSuccessMessage) {
          fitSuccessMessage.classList.remove('hidden');
        }
      } catch (err) {
        if (fitErrorMessage) {
          const fallbackMail = contactEmail
            ? ` You can also email <a href="mailto:${contactEmail}">${contactEmail}</a> directly.`
            : '';
          fitErrorMessage.innerHTML = `Could not send your request (${err.message || 'network error'}). Please try again.${fallbackMail}`;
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
      title: 'WhatsApp booking',
      desc: 'Customers pick a time in chat and get a confirmation and a reminder.',
      rule: 'they need a reschedule or special request outside your booking rules.',
      channel: 'WhatsApp Automation',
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

});
