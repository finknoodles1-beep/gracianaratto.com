const drive = id => 'https://drive.google.com/file/d/' + id + '/view';
const projects = {
  'hayes-valley': {
    name: 'Hayes Valley Medical Esthetics', category: 'Social Content',
    image: 'hayes.jpg', summary: 'Social strategy, scripting, short-form video, and client storytelling.',
    snapshot: 'Social media content for a medical esthetics practice.',
    objective: 'Explain treatments and help prospective clients understand what an appointment might feel like.',
    audience: 'Younger clients looking for preventative care and older clients seeking a natural refresh.',
    role: 'I supported social content strategy and scripted, filmed, and edited short-form content. I also interviewed a client about her experience.',
    approach: 'I aimed for a polished, approachable voice. Service videos explained the treatments, while a first-person interview gave prospective clients another way to understand the practice.',
    outcome: 'The work produced a set of service explainers and a client interview that addressed different questions prospective clients might have.',
    reflection: 'A useful next test would be to compare which audience questions drive saves or inquiries on an explainer versus an interview.',
    samples: [
      ['DiamondGlow Facial', 'I helped produce a short-form service explainer introducing the DiamondGlow facial.', drive('1KJQM9kVnn5g-blSJxMggOeXfveNkJ8Ye')],
      ['Client interview with Sara Pinckey', 'I interviewed a client so prospective visitors could hear about the experience in her own words.', drive('1gVABbEW8EvrgWJeXpwn36nVe7Hlv8mvG')],
    ],
  },
  givva: {
    name: 'Givva', category: 'Content Strategy',
    image: 'givva.jpg', summary: 'Audience strategy, brand voice, and social content for a group-gifting app.',
    snapshot: 'Social media management for a group-gifting app, August–November 2026.',
    objective: 'Build a social presence and explain how group gifting works.',
    audience: 'People coordinating gifts with friends and family, including parents organizing group gifts for birthdays.',
    role: 'As Social Media Manager, I researched the target audience, helped define the brand voice, and designed social content.',
    approach: 'I used audience research to turn common planning questions into carousels, Reels, and Stories. A repeatable set of formats gave the brand room to cover different occasions.',
    outcome: 'I designed 25 graphics and social formats per week. The content strategy supported growth in social media traffic.',
    reflection: 'I’d compare saves and shares on practical explainers with responses to content focused on the gifting experience.',
    samples: [
      ['Social video sample 1', 'One short-form example from the social content I developed for Givva.', drive('1w3XvZ8XU70kPYQLXSg_BCT-soeT3uX1Z')],
      ['Social video sample 2', 'A second short-form example from the Givva content program.', drive('1fw4YZdLz2yD5Xe-JeA4-oKFn7O2tk5cI')],
    ],
  },
  'mustang-media-fest': {
    name: 'Mustang Media Fest', category: 'Event Marketing',
    image: 'mustang.jpg', wide: true, summary: 'Campaign planning, social content, and interactive event activations.',
    snapshot: 'Cal Poly event promotion and on-site engagement, 2025.',
    objective: 'Build interest in the event and give attendees ways to participate when they arrived.',
    audience: 'Cal Poly students and alumni attending the event.',
    role: 'On the marketing team, I managed the social calendar, created promotional content and flyers, and helped lead two on-site activities.',
    approach: 'I connected the online campaign to activities at the venue. A QR-code scavenger hunt guided people through the event, and a Post-it wall invited students and alumni to respond to the same prompt.',
    outcome: 'The campaign produced social content and printed promotion alongside two participatory event activities.',
    reflection: 'For a future event, I’d track QR scans and wall contributions to see which prompts draw the most participation.',
    samples: [
      ['QR-code scavenger hunt', 'I helped lead a digital-to-physical activity that gave participants a reason to explore the venue.'],
      ['Leave Your Legacy wall', 'I helped lead a shared Post-it prompt for students and alumni.'],
      ['Mustang Media Fest marketing team', 'The team behind the campaign and on-site activities.', null, 'mustang-wall.jpg'],
    ],
  },
  'social-klub': {
    name: 'The Social Klub', category: 'Short-form Video',
    image: 'social.jpg', summary: 'Scripting, filming, and editing for a kids’ play space and its community.',
    snapshot: 'Social media management for The Social Klub, June–September 2025.',
    objective: 'Show how the play space works and what a visit can offer both kids and parents.',
    audience: 'Parents looking for a place where their kids can play while they take time to work, relax, or socialize.',
    role: 'As Social Media Manager, I scripted, filmed, and edited the videos and developed the brand voice and weekly posting schedule.',
    approach: 'I used founder-led and tour formats to answer common questions and show the space as visitors would experience it.',
    outcome: 'I wrote, filmed, and edited 20 short-form videos.',
    reflection: 'I’d compare the questions viewers ask after a tour with the ones they ask after hearing directly from a founder.',
    samples: [
      ['Founders Q&A', 'I scripted, filmed, and edited a founder-led introduction to the space.', drive('11dBPDLO8k4VbbQLcuUOvmmQ-ODs8CGLV')],
      ['Daycare tour', 'I scripted, filmed, and edited a walkthrough that shows families what a visit looks like.', drive('1utqrRHG5_2x2vgaLdAvedhAbRq69xCeS')],
    ],
  },
};

function projectCard(slug, project) {
  const href = slug === 'photography' ? '#photography' : '#work/' + slug;
  const art = project.image
    ? '<img src="' + project.image + '" alt="" loading="lazy"' + (project.wide ? ' class="wide"' : '') + '>'
    : 'Photography';
  return '<a class="card" href="' + href + '"><div class="card-art' + (project.image ? '' : ' photo') + '" aria-hidden="true">' + art +
    '</div><div class="card-body"><p class="kicker">' + project.category + '</p><h3>' + project.name +
    '</h3><p>' + project.summary + '</p><span class="text-link">' + (project.image ? 'View Case Study' : 'View Photography') + '</span></div></a>';
}

for (const row of document.querySelectorAll('[data-cards]')) {
  row.innerHTML = row.dataset.cards === 'featured'
    ? ['hayes-valley', 'givva', 'mustang-media-fest'].map(slug => projectCard(slug, projects[slug])).join('')
    : projectCard('social-klub', projects['social-klub']) + projectCard('photography', {
      name: 'Photography', category: 'Visual Storytelling', summary: 'Graduation portraits and architectural details from Spain.',
    });
}

const casePage = document.querySelector('#case');
function renderCase(project) {
  const fields = [
    ['Project snapshot', 'snapshot'], ['Objective', 'objective'], ['Audience', 'audience'],
    ['My role', 'role'], ['Approach', 'approach'], ['Results', 'outcome'], ['Reflection', 'reflection'],
  ];
  const details = fields.map(([title, key]) =>
    '<div class="case-detail"><h3>' + title + '</h3><p>' + project[key] + '</p></div>').join('');
  const samples = project.samples.map(([name, summary, url, still]) => {
    const image = still || (url ? project.image : '');
    const art = image ? '<img src="' + image + '" alt="' + (still ? 'Mustang Media Fest marketing team' : '') + '" loading="lazy"' + (still ? ' class="still"' : '') + '>' : '';
    const body = art + '<h3>' + name + '</h3><p>' + summary + '</p>';
    return '<article class="sample">' + (url
      ? '<a class="sample-link" href="' + url + '" target="_blank" rel="noopener">' + body + '<span class="text-link">Watch the video</span></a>'
      : body) + '</article>';
  }).join('');
  casePage.innerHTML = '<a class="text-link" href="#portfolio">Back to Portfolio</a><div class="case-heading"><p class="kicker">' +
    project.category + '</p><h1>' + project.name + '</h1><p class="lede">' + project.summary +
    '</p></div><div class="case-details">' + details + '</div><h2 class="subhead">Deliverables</h2><div class="sample-grid">' + samples + '</div>';
}

const main = document.querySelector('main');
const menu = document.querySelector('.menu');
const pages = [...document.querySelectorAll('[data-page]')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const aliases = { projects: 'portfolio', 'social-media': 'portfolio', 'mustang-media-fest': 'work/mustang-media-fest' };
function showPage(navigate) {
  const hash = location.hash.slice(1);
  if (hash === 'content') return;
  const route = aliases[hash] || hash;
  const anchor = ['contact', 'featured-work'].includes(route) ? route : '';
  const project = route.startsWith('work/') ? projects[route.slice(5)] : undefined;
  const active = project ? casePage : pages.find(page => page !== casePage && page.dataset.page === route) || pages[0];
  const changed = active.hidden || active === casePage;
  if (project) renderCase(project);
  for (const page of pages) page.hidden = page !== active;
  if (changed) {
    active.classList.remove('page-enter');
    requestAnimationFrame(() => active.classList.add('page-enter'));
  }
  const nav = anchor === 'contact' ? 'contact' : ['case','photography'].includes(active.dataset.page) ? 'portfolio' : active.dataset.page;
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === nav) link.setAttribute('aria-current', anchor === 'contact' ? 'location' : 'page');
    else link.removeAttribute('aria-current');
  }
  menu.setAttribute('aria-expanded', 'false');
  document.title = active === pages[0] ? 'Graciana Ratto | Marketing & PR' : active.querySelector('h1').textContent + ' | Graciana Ratto';
  if (anchor) {
    requestAnimationFrame(() => {
      const section = document.getElementById(anchor);
      section.setAttribute('tabindex', '-1');
      if (navigate) section.focus({preventScroll: true});
      section.scrollIntoView({behavior: navigate && !motion.matches ? 'smooth' : 'auto'});
    });
  } else if (navigate) {
    window.scrollTo(0, 0);
    main.focus({preventScroll: true});
  }
}
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') === 'false')));
document.querySelector('nav').addEventListener('click', event => {
  if (event.target.closest('a')) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
window.addEventListener('hashchange', () => showPage(true));
showPage(false);
