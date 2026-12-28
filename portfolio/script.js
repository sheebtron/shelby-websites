// 1. Subtle blue & purple animated network canvas in Hero
const canvas = document.getElementById('signalCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const nodes = Array.from({ length: 26 }, (_, idx) => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    r: Math.random() * 1.8 + 1.4,
    color: idx % 2 === 0 ? '#60a5fa' : '#c084fc'
  }));

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
      if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 95) {
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 95) * 0.42})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.color;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

// 2. Vertical Tabbed Experience Switcher
const EXPERIENCE = {
  'meta-tech': {
    title: 'Technical Community Manager',
    company: '@ Meta (Contract, Remote)',
    date: 'MARCH 2026 – CURRENT',
    bullets: [
      'Own product-focused community engagement for Meta Horizon creator channels, monitoring feedback, feature requests, technical issues and recurring product conversations in real time.',
      'Build creator education and community programming from the ground up, developing tutorials, technical guides, workshops, FAQs and platform updates.',
      'Translate complex product capabilities into accessible content covering TypeScript, 2D/3D creation, LLM workflows, prompt engineering and Horizon worldbuilding tools.',
      'Partner with Product, Engineering, AI, Marketing and Social teams to turn creator feedback into prioritized bugs, documentation improvements and launch support.',
      'Design GTM workflows for community, creator and marketing programs, combining technical and community experience to support launches and adoption.'
    ]
  },
  draftkings: {
    title: 'Senior Community Manager',
    company: '@ DraftKings (Full-Time, Remote)',
    date: 'NOVEMBER 2025 – MARCH 2026',
    bullets: [
      'Led daily engagement and moderation for a 500k+ Discord community, developing playbooks, response banks and escalation protocols.',
      'Grew DraftKings’ Discord membership and social following by 15% through community initiatives, managing budgets and paid campaigns in line with broader marketing strategy.',
      'Used member feedback and performance data to inform content, promotions and product roadmap priorities, coordinating launch messaging across teams.'
    ]
  },
  'meta-brand': {
    title: 'Senior Brand Marketing Manager',
    company: '@ Meta (Full-Time, Remote)',
    date: 'NOVEMBER 2023 – NOVEMBER 2024',
    bullets: [
      'Owned social and community strategy for Meta Quest, Ray-Ban Meta and Horizon Worlds, supporting launches and ongoing programming across channels reaching 80–100M+ people monthly.',
      'Used social listening and community insights to shape creator programming and campaigns, increasing engagement by 25% and followers by 20%.',
      'Managed agency partners and internal teams across 18–26 campaigns and product milestones, setting editorial, moderation and escalation standards with Product Marketing, PR, Legal and Support.'
    ]
  },
  everreach: {
    title: 'Global Lead Marketing & Community Manager',
    company: '@ Everreach Labs (Contract, Remote)',
    date: 'OCTOBER 2023 – DECEMBER 2025',
    bullets: [
      'Owned global marketing and community strategy for REVENGE, growing the player community to 450K+ through paid media, creator partnerships, social content and live activations.',
      'Partnered with Product and Game Design to turn player sentiment and feature requests into product priorities and player experience improvements.',
      'Built social listening and escalation workflows, setting brand voice standards across Social, PR, Player Support and Marketing.',
      'Developed a Twitch technology partnership featuring behavior-based quests and AI engagement tools to improve player retention and adoption.'
    ]
  },
  modsquad: {
    title: 'Senior Community Program Manager',
    company: '@ ModSquad (Part-Time, Remote)',
    date: 'MAY 2025 – CURRENT',
    bullets: [
      'Oversee community managers and moderators across client programs, partnering with clients on overall social and brand strategy, workflows and platform/legal guidelines.',
      'Manage community engagement for Plan B One-Step by developing response banks, escalation protocols and approved language for sensitive or high-risk conversations.',
      'Lead product-focused community strategy for DFW Airport, monitoring real-time social conversations, maintaining watchlists and guiding timely, brand-safe responses.'
    ]
  },
  nitrate: {
    title: 'Paid Media & Performance Lead',
    company: '@ Nitrate Games (Freelance Contract, Remote)',
    date: 'OCTOBER 2026 – CURRENT',
    bullets: [
      'Own all marketing for Nitrate Games, leading studio brand strategy and overseeing the full launch campaign for Jay & Silent Bob’s Joint Venture.',
      'Execute across paid media, social content, creator partnerships, community growth and Steam wishlist acquisition.'
    ]
  },
  artie: {
    title: 'Senior Community Manager',
    company: '@ Artie (Full-Time, Remote)',
    date: 'DECEMBER 2022 – OCTOBER 2023',
    bullets: [
      'Led all community initiatives and managed the community budget, growing Discord to 100K members and overseeing the ambassador program and early access rollout.',
      'Worked with the social team to grow TikTok to 1M followers, collaborating with leading creators and media partners.'
    ]
  },
  nyan: {
    title: 'Senior Community Manager',
    company: '@ Nyan Heroes (Contract, Remote)',
    date: 'MAY 2022 – DECEMBER 2022',
    bullets: [
      'Built pre-launch community strategy from the ground up, growing to 300K+ social followers and 90K+ Discord members.',
      'Ran content, events and engagement campaigns that increased engagement by 60%.',
      'Used player feedback and behavioral insights to shape GTM and content strategy.'
    ]
  },
  upland: {
    title: 'Community Manager',
    company: '@ Upland.me (Full-Time, Remote)',
    date: 'DECEMBER 2021 – AUGUST 2022',
    bullets: [
      'Owned community operations, customer support workflows and brand voice while producing Discord events, YouTube content, livestreams and community activations.',
      'Grew the community to 600K+ users and Discord to 80K+ members, increasing social followers by 60% and engagement by 45%.',
      'Supported 10+ content marketing campaigns that increased website traffic by 25% and social engagement by 30%, plus a separate 64% lift from audience segmentation.'
    ]
  },
  microsoft: {
    title: 'Community Manager · Forza',
    company: '@ Microsoft (Select Military Internship, Remote)',
    date: 'MARCH 2018 – MARCH 2019',
    bullets: [
      'Selected for a Microsoft internship through a competitive government exchange program.',
      'Analyzed Forza player feedback and competitor insights to refine targeting, helping reduce marketing cost per player by 20%.',
      'Built and executed a monthly Forza social content calendar, driving a 56% increase in blog readership.',
      'Partnered with the dev team to route community suggestions, improving customer service response times by 25% and lifting social engagement 45% in six months.'
    ]
  },
  usaf: {
    title: 'USAF Project Management & Intelligence',
    company: '@ United States Air Force',
    date: '2015 – 2021',
    bullets: [
      'I check <a href="https://www.linkedin.com/in/shelby-schweitzer-43512a213/" target="_blank" rel="noopener noreferrer">LinkedIn</a> regularly and reply to messages that catch my interest.'
    ]
  }
};

const expTabs = document.querySelectorAll('.exp-tab');
const expPanel = document.getElementById('expPanel');

const experienceHighlights = {
  'meta-tech': ['creator education and community programming', 'creator feedback into prioritized bugs', 'GTM workflows'],
  modsquad: ['community managers and moderators across client programs', 'response banks, escalation protocols'],
  nitrate: ['full launch campaign for Jay & Silent Bob’s Joint Venture', 'Steam wishlist acquisition'],
  draftkings: ['500k+ Discord community', '15%'],
  'meta-brand': ['80–100M+ people monthly', '25%', '20%', '18–26 campaigns'],
  everreach: ['450K+', 'Twitch technology partnership'],
  artie: ['100K members', '1M followers'],
  nyan: ['300K+ social followers', '90K+ Discord members', '60%'],
  upland: ['600K+ users', '80K+ members', '60%', '45%', '25%', '30%', '64%'],
  microsoft: ['20%', '56%', '25%', '45%']
};

function renderExperience(key) {
  const item = EXPERIENCE[key];
  if (!item || !expPanel) return;
  expPanel.innerHTML = `
    <h3>${item.title} <span>${item.company}</span></h3>
    <span class="exp-date">${item.date}</span>
    <ul class="exp-bullets">
      ${item.bullets.map((bullet) => {
        for (const phrase of experienceHighlights[key] || []) bullet = bullet.replace(phrase, `<strong>${phrase}</strong>`);
        return `<li>${bullet}</li>`;
      }).join('')}
    </ul>
  `;
}

expTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    expTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderExperience(tab.dataset.company);
  });
});

renderExperience('meta-tech');

// 3. Featured Spotlight + Case Study Deep-Dive Modal
const CASE_STUDIES = {
  'meta-brand': {
    meta: 'Meta · Full-Time · Remote · November 2023 – November 2024',
    title: 'Senior Brand Marketing Manager · Quest, Ray-Ban Meta & Horizon',
    challenge: 'Align global social and community strategy across Meta Quest, Ray-Ban Meta and Horizon Worlds during major hardware and platform launches.',
    execution: [
      'Owned social and community strategy across channels reaching 80–100M+ people monthly.',
      'Used social listening and community insights to shape creator programming and campaign creative.',
      'Managed agency partners and internal teams across 18–26 campaigns and product milestones.',
      'Set editorial, moderation and escalation standards with Product Marketing, PR, Legal and Support.'
    ],
    impact: ['80–100M+ monthly channel reach.', '+25% engagement and +20% follower growth.'],
    tools: ['Sprinklr', 'Meta Quest', 'Ray-Ban Meta', 'Horizon Worlds', 'Social Listening']
  },
  draftkings: {
    meta: 'DraftKings · Full-Time · Remote · November 2025 – March 2026',
    title: 'Senior Community Manager · 500K+ Discord Ecosystem',
    challenge: 'Maintain high-velocity daily engagement, brand safety and growth across a 500,000+ member Discord and social community.',
    execution: [
      'Led daily engagement and moderation for a 500k+ Discord community.',
      'Developed moderation playbooks, response banks and escalation protocols.',
      'Managed community budgets and paid campaigns aligned with broader marketing strategy.'
    ],
    impact: ['500K+ Discord community operated with structured playbooks.', '+15% growth in Discord membership and social following.'],
    tools: ['Discord', 'Paid Social', 'Moderation Playbooks', 'Response Banks']
  },
  everreach: {
    meta: 'Everreach Labs · Contract · Remote · October 2023 – December 2025',
    title: 'Global Lead Marketing & Community Manager · REVENGE',
    challenge: 'Build a global player community and retention engine for REVENGE from the ground up.',
    execution: [
      'Owned global marketing and community strategy combining paid media, creator partnerships, social content and live activations.',
      'Partnered with Product and Game Design to convert player sentiment into product priorities.',
      'Developed a Twitch technology partnership featuring behavior-based quests and AI engagement tools.'
    ],
    impact: ['450K+ player community built globally.', 'Launched Twitch behavior-based quest & AI engagement integration.'],
    tools: ['Twitch API', 'AI Engagement Tools', 'Paid Media', 'Creator Partnerships', 'Discord']
  },
  artie: {
    meta: 'Artie · Full-Time · Remote · December 2022 – October 2023',
    title: 'Senior Community Manager · Social & Creators',
    challenge: 'Scale consumer and gaming community awareness through short-form video and creator collaborations.',
    execution: [
      'Led community budget, ambassador program and early-access rollout.',
      'Collaborated with social & creators to scale TikTok.'
    ],
    impact: ['1M TikTok followers and 100K Discord members.'],
    tools: ['TikTok', 'Discord', 'Creator Partnerships']
  },
  upland: {
    meta: 'Upland.me · Full-Time · Remote · December 2021 – August 2022',
    title: 'Community Manager · Content, Segmentation & Livestreams',
    challenge: 'Scale community operations and content-driven acquisition for a 600K+ user virtual world.',
    execution: [
      'Owned community operations, customer support workflows and brand voice.',
      'Produced Discord events, YouTube content, livestreams and 10+ content marketing campaigns.'
    ],
    impact: ['600K+ users & 80K+ Discord (+60% social followers, +45% engagement).', '+64% engagement lift from audience segmentation (+25% web traffic).'],
    tools: ['YouTube', 'Discord', 'Livestreaming', 'Audience Segmentation']
  },
  nyan: {
    meta: 'Nyan Heroes · Contract · Remote · May 2022 – December 2022',
    title: 'Senior Community Manager · Pre-Launch Strategy',
    challenge: 'Build a pre-launch community from zero that bridged Web3 and traditional gaming audiences.',
    execution: [
      'Built pre-launch community strategy from the ground up with a player-first positioning.',
      'Ran targeted content, events and engagement campaigns across social and Discord.',
      'Shaped GTM and content strategy using behavioral insights and player feedback.'
    ],
    impact: ['300K+ social followers & 90K+ Discord members pre-launch.', '+60% lift in engagement and increased brand recognition.'],
    tools: ['Discord', 'X', 'Pre-Launch GTM', 'Behavioral Insights']
  },
  microsoft: {
    meta: 'Microsoft · Select Military Internship · Remote · March 2018 – March 2019',
    title: 'Community Manager · Forza',
    challenge: 'Optimize player targeting, content engagement and dev-team feedback loops for Forza.',
    execution: [
      'Analyzed Forza player feedback and competitor insights to refine audience targeting.',
      'Built and executed a monthly Forza social content calendar and routed suggestions to the dev team.'
    ],
    impact: ['-20% marketing cost per player.', '+56% blog readership, +25% faster CS response, +45% social engagement in 6 months.'],
    tools: ['Forza Community', 'Content Calendars', 'UGC Amplification']
  },
  'modsquad-nitrate': {
    meta: 'ModSquad (2025 – Current) & Nitrate Games (Oct 2026 – Current)',
    title: 'Senior Community Program Manager & Paid Media Lead',
    challenge: 'Manage high-sensitivity brand-safety community ops while leading full-funnel indie game launch marketing.',
    execution: [
      'Plan B One-Step: Built response banks and escalation protocols for sensitive conversations.',
      'DFW Airport: Real-time social listening, watchlists and brand-safe responses.',
      'Nitrate Games: Lead paid media, social, creators and Steam wishlists for Jay & Silent Bob’s Joint Venture.'
    ],
    impact: ['Maintained strict PR/Support boundaries on enterprise accounts.', 'Built full-funnel Steam wishlist acquisition engine.'],
    tools: ['Sprout Social', 'Sprinklr', 'Facebook Ads', 'Steam Community']
  }
};

const SPOTLIGHTS = [
  {
    key: 'meta-brand',
    meta: 'FEATURED CAMPAIGN · META (FULL-TIME)',
    title: 'Meta Quest, Ray-Ban Meta & Horizon Worlds',
    desc: 'Owned global social and community strategy across 18–26 product campaigns and launches, reaching 80–100M+ people monthly and driving +25% engagement and +20% follower growth.'
  },
  {
    key: 'draftkings',
    meta: 'FEATURED COMMUNITY · DRAFTKINGS (FULL-TIME)',
    title: '500K+ Discord Community & Paid Growth',
    desc: 'Led daily engagement, moderation playbooks, response banks and paid campaigns, growing Discord membership and social following by +15%.'
  },
  {
    key: 'everreach',
    meta: 'FEATURED LAUNCH · EVERREACH LABS (CONTRACT)',
    title: 'REVENGE · 450K+ Global Players & Twitch AI Quests',
    desc: 'Built a 450K+ player community globally and launched a Twitch technology partnership featuring behavior-based quests and AI engagement tools.'
  },
  {
    key: 'artie',
    meta: 'FEATURED GROWTH · ARTIE (FULL-TIME)',
    title: '1M TikTok Followers & 100K Discord Members',
    desc: 'Scaled TikTok to 1M followers and Discord to 100K members.'
  }
];

let spotIdx = 0;
const spotMeta = document.getElementById('spotlightMeta');
const spotTitle = document.getElementById('spotlightTitle');
const spotDesc = document.getElementById('spotlightDesc');
const spotCounter = document.getElementById('spotCounter');

function renderSpotlight() {
  const s = SPOTLIGHTS[spotIdx];
  spotMeta.textContent = s.meta;
  spotTitle.textContent = s.title;
  spotDesc.textContent = s.desc;
  spotCounter.textContent = `${spotIdx + 1} / ${SPOTLIGHTS.length}`;
}

document.getElementById('spotPrev')?.addEventListener('click', () => {
  spotIdx = (spotIdx - 1 + SPOTLIGHTS.length) % SPOTLIGHTS.length;
  renderSpotlight();
});
document.getElementById('spotNext')?.addEventListener('click', () => {
  spotIdx = (spotIdx + 1) % SPOTLIGHTS.length;
  renderSpotlight();
});
document.getElementById('spotOpen')?.addEventListener('click', () => {
  openCaseModal(SPOTLIGHTS[spotIdx].key);
});

const modal = document.getElementById('caseModal');
const modalClose = document.getElementById('modalClose');
const modalMeta = document.getElementById('modalMeta');
const modalTitle = document.getElementById('modalTitle');
const modalChallenge = document.getElementById('modalChallenge');
const modalExecution = document.getElementById('modalExecution');
const modalImpact = document.getElementById('modalImpact');
const modalTools = document.getElementById('modalTools');

function openCaseModal(key) {
  const data = CASE_STUDIES[key];
  if (!data || !modal) return;
  modalMeta.textContent = data.meta;
  modalTitle.textContent = data.title;
  modalChallenge.textContent = data.challenge;
  modalExecution.innerHTML = data.execution.map((i) => `<li>${i}</li>`).join('');
  modalImpact.innerHTML = data.impact.map((i) => `<li>${i}</li>`).join('');
  modalTools.innerHTML = data.tools.map((t) => `<span>${t}</span>`).join('');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCaseModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('.proj-card[data-case]').forEach((card) => {
  card.addEventListener('click', () => openCaseModal(card.dataset.case));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCaseModal(card.dataset.case);
    }
  });
});

modalClose?.addEventListener('click', closeCaseModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeCaseModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.hidden) closeCaseModal();
});

// 4. Video Player Modal for Social Media Portfolio
const videoModal = document.getElementById('videoModal');
const videoModalClose = document.getElementById('videoModalClose');
const videoModalTitle = document.getElementById('videoModalTitle');
const videoIframe = document.getElementById('videoIframe');

function openVideoModal(ytId, title) {
  if (!videoModal || !videoIframe) return;
  videoModalTitle.textContent = title;
  videoIframe.src = `https://www.youtube.com/embed/${ytId}?autoplay=1`;
  videoModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  if (!videoModal || !videoIframe) return;
  videoIframe.src = '';
  videoModal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('.video-card[data-yt]').forEach((card) => {
  card.addEventListener('click', () => openVideoModal(card.dataset.yt, card.dataset.title));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openVideoModal(card.dataset.yt, card.dataset.title);
    }
  });
});

videoModalClose?.addEventListener('click', closeVideoModal);
videoModal?.addEventListener('click', (e) => {
  if (e.target === videoModal) closeVideoModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal && !videoModal.hidden) closeVideoModal();
});

// 5. Professional / Personal Toggle in Social Media Portfolio
const socialToggleBtns = document.querySelectorAll('.toggle-btn[data-social-tab]');
const panelProf = document.getElementById('socialPanelProfessional');
const panelPers = document.getElementById('socialPanelPersonal');

socialToggleBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.socialTab;
    socialToggleBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    if (panelProf && panelPers) {
      panelProf.hidden = target !== 'professional';
      panelPers.hidden = target !== 'personal';
    }
  });
});

// 6. Software & Games Spotlight Carousel
const swCarousel = document.getElementById('swCarousel');
if (swCarousel) {
  const swSlides = swCarousel.querySelectorAll('.sw-slide');
  const swDots = swCarousel.querySelectorAll('.sw-indicators button');
  let swIndex = 0;

  const swShow = (next) => {
    swIndex = (next + swSlides.length) % swSlides.length;
    swSlides.forEach((slide, i) => {
      const on = i === swIndex;
      slide.classList.toggle('active', on);
      const vid = slide.querySelector('video');
      if (vid) {
        if (on) vid.play().catch(() => {});
        else vid.pause();
      }
    });
    swDots.forEach((dot, i) => dot.classList.toggle('active', i === swIndex));
  };

  document.getElementById('swPrev').addEventListener('click', () => swShow(swIndex - 1));
  document.getElementById('swNext').addEventListener('click', () => swShow(swIndex + 1));
  swDots.forEach((dot) => dot.addEventListener('click', () => swShow(Number(dot.dataset.go))));
}

// 7. Per-Company All / Videos / Statics Toggle inside Social Media Portfolio
document.querySelectorAll('.mini-btn[data-brand]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const kind = btn.dataset.kind;
    const card = btn.closest('.brand-work-card');
    if (!card) return;

    card.querySelectorAll('.mini-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    card.querySelectorAll('[data-item-kind]').forEach((item) => {
      const show = kind === 'all' || item.dataset.itemKind === kind;
      item.classList.toggle('is-hidden', !show);
    });
  });
});
