const drive = id => 'https://drive.google.com/file/d/' + id + '/view';
const reel = id => 'https://www.instagram.com/reel/' + id + '/';
const instagramPost = id => 'https://www.instagram.com/p/' + id + '/';
const projects = {
  'hayes-valley': {
    name: 'Hayes Valley Medical Esthetics', category: 'Social Content',
    highlight: '17917828884035512',
    image: 'hayes.jpg', summary: 'Social strategy, scripting, short-form video, and client storytelling.',
    snapshot: 'Social media content for a medical esthetics practice.',
    objective: 'Explain treatments and help prospective clients understand what an appointment might feel like.',
    audience: 'Younger clients looking for preventative care and older clients seeking a natural refresh.',
    role: 'I supported social content strategy and scripted, filmed, and edited short-form content. I also interviewed a client about her experience.',
    approach: 'I aimed for a polished, approachable voice. Service videos explained the treatments, while a first-person interview gave prospective clients another way to understand the practice.',
    outcome: 'The work produced a set of service explainers and a client interview that addressed different questions prospective clients might have.',
    reflection: 'A useful next test would be to compare which audience questions drive saves or inquiries on an explainer versus an interview.',
    samples: [
      ['Kate Ratto, NP', 'An Instagram Reel introducing Kate Ratto, esthetic nurse practitioner at Hayes Valley Medical Esthetics.', reel('DNBfco2v4Fi')],
      ['Instagram Reel', 'Short-form content for Hayes Valley Medical Esthetics.', reel('DOhBjyPkmxB')],
      ['HM Clinical Skin Reel', 'An Instagram collaboration featuring HM Clinical Skin.', reel('DNrClR7ZL1n')],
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
    samples: [],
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
    highlight: '18034941434692676',
    highlightPosts: [reel('DOMS2iTklSd'), instagramPost('DPfs1nLjmN-')],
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
      ['Daycare tour', 'I scripted, filmed, and edited a walkthrough that shows families what a visit looks like.', reel('DOMS2iTklSd')],
      ['Why visit The Social Klub?', 'An Instagram carousel introducing the play space to families.', null, null, ['why-visit', 7]],
      ['Conscious Parenting 101', 'An educational Instagram carousel for parents.', null, null, ['conscious-parenting', 7]],
      ['Balancing time', 'An Instagram carousel about making time for yourself while your child plays.', null, null, ['balancing-time', 6]],
      ['Why we exist', 'An Instagram carousel introducing The Social Klub’s purpose.', null, null, ['why-we-exist', 4]],
      ['Dream theme party', 'An Instagram post about themed parties at the play space.', null, null, ['dream-theme-party', 5]],
      ['Why the name?', 'A three-slide Instagram Story.', null, null, ['why-the-name', 3]],
      ['Screen-free zone', 'A four-slide Instagram carousel.', null, null, ['screen-free-zone', 4]],
      ['Learning through play', 'An Instagram post about how children connect through play and shared activities.', instagramPost('DPfs1nLjmN-')],
    ],
  },
  'mbs-salon': {
    name: 'MBS Salon', category: 'Social Content',
    image: 'media/logos/mbs-salon.png', wide: true,
    summary: 'Salon videos, hair transformations, and seasonal styling.',
    highlight: '18134257219645770',
    samples: [
      ['Hair transformation', 'Removal, highlights, and an extension install.', instagramPost('Ddkuc8CIUsA')],
      ['A day at MBS Salon', 'A look inside the salon during the holiday booking season.', instagramPost('Ddp9zRQI3cR')],
      ['Fall hair inspiration', '', instagramPost('DfAa7wFIj0L')],
    ],
  },
  'ap-luxe': {
    name: 'AP LUXE', category: 'Social Content',
    image: 'media/logos/ap-luxe.webp',
    summary: 'Hair styling and product content.',
    highlight: '18081273500742704',
    samples: [['Triple Barrel Waver', 'A holiday product feature for the Triple Barrel Waver.', instagramPost('DgN2V2JyVXt')]],
  },
  'belle-marin': {
    name: 'Belle Marin', category: 'Social Content',
    image: 'media/logos/belle-marin.svg', wide: true,
    summary: 'Skincare, facial treatments, and seasonal content.',
    highlight: '18105161597054441',
    samples: [
      ['Holiday skincare', 'A holiday skincare gift feature.', instagramPost('DgA0x3dh33a')],
      ['Facial prep with Aisha', 'A look at how the treatment room is prepared for a facial.', instagramPost('DgDhjraBAaE')],
      ['Thanksgiving post', '', instagramPost('DgGMFgmBmPb')],
    ],
  },
  wiseacre: {
    name: 'Wiseacre', category: 'Social Content',
    image: 'media/logos/wiseacre-profile.jpg',
    summary: 'Behind-the-scenes content from a photo shoot.',
    highlight: '18104319611452278',
    samples: [['The moment vs. the shoot', 'A look at how the final images came together.', instagramPost('DgLZK0bxfrk')]],
  },
  moonstruck: {
    name: 'Moonstruck', category: 'Social Content',
    image: 'media/logos/moonstruck.png', wide: true,
    summary: 'Jewelry, artist showcases, and social videos.',
    highlight: '18428294338148208',
    samples: [
      ['Artist showcase', 'A recap of an evening celebrating handcrafted jewelry.', instagramPost('DdmR30HS4ls')],
      ['Trying on the collection', 'A look at pieces from the Moonstruck collection.', instagramPost('Ddt0B5zh7w1')],
      ['Jewelry favorites', '', instagramPost('DgHH5XbRkYq')],
      ['Moonstruck Reel', '', instagramPost('DegA7CtyWOJ')],
    ],
  },
};

function projectCard(slug, project) {
  const href = slug === 'photography' ? '#photography' : '#work/' + slug;
  const art = project.image
    ? '<img src="' + project.image + '" alt="" loading="lazy"' + (project.wide ? ' class="wide"' : '') + '>'
    : '';
  return '<a class="card" href="' + href + '">' +
    (art ? '<div class="card-art" aria-hidden="true">' + art + '</div>' : '') +
    '<div class="card-body"><p class="kicker">' + project.category + '</p><h3>' + project.name +
    '</h3><p>' + project.summary + '</p><span class="text-link">' + (slug === 'photography' ? 'View Photography' : 'View Project') + '</span></div></a>';
}

const clientSlugs = ['hayes-valley', 'givva', 'social-klub', 'mbs-salon', 'ap-luxe', 'belle-marin', 'wiseacre', 'moonstruck'];
for (const row of document.querySelectorAll('[data-cards]')) {
  const slugs = row.dataset.cards === 'featured' ? ['hayes-valley', 'givva', 'mustang-media-fest'] : clientSlugs;
  row.innerHTML = row.dataset.cards === 'other'
    ? projectCard('mustang-media-fest', projects['mustang-media-fest']) + projectCard('photography', {
      name: 'Photography', category: 'Visual Storytelling', summary: 'Graduation portraits and architectural details from Spain.',
    })
    : slugs.map(slug => projectCard(slug, projects[slug])).join('');
}

const casePage = document.querySelector('#case');
function renderCase(project) {
  const fields = [
    ['Project snapshot', 'snapshot'], ['Objective', 'objective'], ['Audience', 'audience'],
    ['My role', 'role'], ['Approach', 'approach'], ['Results', 'outcome'], ['Reflection', 'reflection'],
  ];
  const details = fields.filter(([, key]) => project[key]).map(([title, key]) =>
    '<div class="case-detail"><h3>' + title + '</h3><p>' + project[key] + '</p></div>').join('');
  const samples = project.samples.map(([name, summary, url, still, slides]) => {
    if (slides) {
      const [filename, count] = slides;
      const images = Array.from({length: count}, (_, index) =>
        '<img src="media/social-klub/' + filename + '-' + (index + 1) +
        '.webp" alt="' + name + ', slide ' + (index + 1) + ' of ' + count + '" loading="lazy">').join('');
      return '<article class="sample sample-carousel"><h4>' + name + '</h4><p>' + summary + '</p>' +
        '<div class="sample-slides" tabindex="0" role="group" aria-label="' + name + ' slides">' + images + '</div>' +
        '<div class="slide-controls"><button class="button quiet" type="button" data-slide-step="-1">Previous</button>' +
        '<button class="button quiet" type="button" data-slide-step="1">Next</button></div></article>';
    }
    const isInstagram = url?.startsWith('https://www.instagram.com/');
    const isDrive = url?.startsWith('https://drive.google.com/file/d/');
    if (isInstagram || isDrive) {
      const source = isInstagram ? url + 'embed/' : url.replace(/\/view$/, '/preview');
      const label = isInstagram ? 'Open on Instagram' : 'Watch on Google Drive';
      const heading = project === projects['social-klub'] && !project.highlightPosts.includes(url) ? 'h4' : 'h3';
      return '<article class="sample sample-embed"><' + heading + '>' + name + '</' + heading + '>' +
        (summary ? '<p>' + summary + '</p>' : '') + '<iframe title="' + name + '" src="' + source + '" loading="lazy" allowfullscreen></iframe>' +
        '<a class="text-link" href="' + url + '" target="_blank" rel="noopener">' + label + '</a></article>';
    }
    const image = still || (url ? project.image : '');
    const art = image ? '<img src="' + image + '" alt="' + (still ? 'Mustang Media Fest marketing team' : '') + '" loading="lazy"' + (still ? ' class="still"' : '') + '>' : '';
    const body = art + '<h3>' + name + '</h3><p>' + summary + '</p>';
    return '<article class="sample">' + (url
      ? '<a class="sample-link" href="' + url + '" target="_blank" rel="noopener">' + body + '<span class="text-link">Watch the video</span></a>'
      : body) + '</article>';
  });
  const highlightSamples = project.highlight
    ? samples.filter((_, index) => !project.highlightPosts || project.highlightPosts.includes(project.samples[index][2]))
    : [];
  const otherSamples = samples.filter(sample => !highlightSamples.includes(sample));
  const deliverables = project === projects['social-klub']
    ? '<h3 class="deliverable-group">Videos</h3><div class="sample-grid">' + otherSamples[0] + '</div>' +
      '<h3 class="deliverable-group">Instagram posts &amp; Stories</h3><div class="sample-grid">' + otherSamples.slice(1).join('') + '</div>'
    : '<div class="sample-grid">' + otherSamples.join('') + '</div>';
  const highlights = project.highlight
    ? '<h2 class="subhead">Instagram Highlights</h2><div class="sample-grid">' + highlightSamples.join('') + '</div>' +
      '<p class="highlight-source"><a class="button quiet" href="https://www.instagram.com/stories/highlights/' +
      project.highlight + '/" target="_blank" rel="noopener">View ' + project.name + ' Highlight</a></p>'
    : '';
  casePage.innerHTML = '<a class="text-link" href="#portfolio">Back to Portfolio</a><div class="case-heading"><p class="kicker">' +
    project.category + '</p><h1>' + project.name + '</h1><p class="lede">' + project.summary +
    '</p></div>' + (details ? '<div class="case-details">' + details + '</div>' : '') +
    (otherSamples.length ? '<h2 class="subhead">Deliverables</h2>' + deliverables : '') + highlights;
}

const main = document.querySelector('main');
const menu = document.querySelector('.menu');
const pages = [...document.querySelectorAll('[data-page]')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
casePage.addEventListener('click', event => {
  const button = event.target.closest('button[data-slide-step]');
  if (!button) return;
  const slides = button.closest('.sample-carousel').querySelector('.sample-slides');
  slides.scrollBy({left: Number(button.dataset.slideStep) * slides.clientWidth, behavior: motion.matches ? 'instant' : 'smooth'});
});
const aliases = { projects: 'portfolio', 'social-media': 'portfolio', 'mustang-media-fest': 'work/mustang-media-fest', 'work/hm-clinical-skin': 'work/hayes-valley' };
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
