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
    instagramAccount: 'givvaappofficial',
    image: 'givva.jpg', summary: 'Audience strategy, brand voice, and social content for a group-gifting app.',
    snapshot: 'Social media management for a group-gifting app, August–November 2026.',
    objective: 'Build a social presence and explain how group gifting works.',
    audience: 'People coordinating gifts with friends and family, including parents organizing group gifts for birthdays.',
    role: 'As Social Media Manager, I researched the target audience, helped define the brand voice, and designed social content.',
    approach: 'I used audience research to turn common planning questions into carousels, Reels, and Stories. A repeatable set of formats gave the brand room to cover different occasions.',
    outcome: 'I designed 25 graphics and social formats per week. The content strategy supported growth in social media traffic.',
    reflection: 'I’d compare saves and shares on practical explainers with responses to content focused on the gifting experience.',
    samples: [
      ['One gift that lasts',
        'Kids don’t need a ton of stuff for their birthday. What if everyone just contributed to one gift that actually lasts?\n#giftthefeeling #groupgifting #givva #giftsthatlast',
        reel('DdnH8x-xxo-'), 'media/givva/one-gift-that-lasts.webp'],
      ['The birthday party is over',
        'The party was fun. Getting your kid to sit down and write a stack of thank-you notes? Less fun.\nWith Givva, they can send a photo or video thank-you to everyone who gave that still feels personal, without the stack of cards.\nWe’re in early access. Comment LINK and we’ll send you the details.\n#GiftTheFeeling #GroupGift #KidsBirthday #Givva',
        instagramPost('DcusPPUlEip'), 'media/givva/planning-a-celebration.webp'],
      ['Birthday gift post',
        'Another toy? They probably have it.\nSomething different?\nWhich science kit will they actually use?\nThe problem is that you want to be generous, but all the guessing doesn’t feel like it.\nWhen a host shares a Givva gift fund, you can pitch in toward something the birthday kid actually wants and add a message they’ll keep.\nThoughtful, without the detective work.\nGot a birthday coming up? Comment LINK and we’ll DM you to learn more about Givva.\n#givva #kidsbirthdaygift #giftthefeeling',
        instagramPost('Dek0jB7OdYI'), 'media/givva/birthday-gift-post.webp'],
      ['Invitation to try Givva',
        'We’re looking for people planning real celebrations to try Givva.\nTell us what works, what doesn’t, and what’s missing.\nYour feedback will help shape what we build next.\nComment LINK to get started.\n#giftthefeeling #groupgifting #givva',
        reel('Dcb8IW7ym-6'), 'media/givva/early-access.webp'],
      ['Kids get a lot on their birthdays',
        'Birthdays can be a natural moment to talk about generosity. Supporting a cause adds a small, meaningful element to the celebration.\n#Givva #GroupGift #thoughtfulgifts',
        instagramPost('DcT6HutGiAp'), null, ['kids-get-a-lot', 4, 'givva']],
      ['What do you get for the kid who has everything?',
        'What do you get for the kid who already has everything?\nWorth considering: one gift, with everyone pitching in.\nKnow someone planning a birthday? Send this their way.\n#KidsBirthdays #BirthdayGiftIdeas #ParentingLife #ThoughtfulGifting #giftthefeeling',
        instagramPost('DcPLZIkEhK1'), null, ['the-kid-who-has-everything', 3, 'givva']],
      ['The awkward gift question',
        'There’s a surprising amount of invisible work behind the question, “What should we get them?”\nYou don’t want to stop people from celebrating your kid. You just don’t want more stuff.\nThat awkward in-between is a big part of why we created Givva.\nWe’re inviting parents with a child’s birthday coming up to try it for their celebration, then tell us honestly: what felt easy, what didn’t and what you’d change.\nIf that sounds like you, early access is open through the link in our bio.',
        instagramPost('DcFMTFEmnqp'), null, ['the-awkward-gift-question', 5, 'givva']],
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
    highlight: '18034941434692676',
    highlightPosts: [reel('DOMS2iTklSd')],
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
      ['Social Klub carousel 1', '', instagramPost('DPF2oqeDjqT')],
      ['Social Klub carousel 2', '', instagramPost('DO-Nu7hDqK4')],
      ['Social Klub carousel 3', '', instagramPost('DOgy_yPAcmB')],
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
    highlightPosts: [],
    samples: [
      ['Behind the scenes at PSSG', 'A look at a skincare content shoot with Wiseacre.', instagramPost('DgLVusVROGC')],
      ['The moment vs. the shoot', 'A look at how the final images came together.', instagramPost('DgLZK0bxfrk')],
    ],
  },
  pssg: {
    name: 'Plastic Surgery Specialty Group', category: 'Social Content',
    image: 'media/logos/pssg.png',
    summary: 'Short-form videos for PSSG’s skincare, wellness, and seasonal campaigns.',
    instagramAccount: 'pssmarin',
    samples: [
      ['All we want for Christmas', 'A holiday Reel inviting clients to visit PSSG before the break.', reel('DgJYy9sBRVx'), 'media/pssg/DgJYy9sBRVx.webp'],
      ['Patient Appreciation Week countdown', 'A campaign Reel counting down the final three days.', reel('DeMl-SOhwtR'), 'media/pssg/DeMl-SOhwtR.webp'],
      ['A little time at PSSG', 'A short video for the dermal filler campaign.', reel('DeJ_UjnuELU'), 'media/pssg/DeJ_UjnuELU.webp'],
      ['Come for the consultation', 'A lighthearted Reel with Dr. H during the VIP Patient Preview.', reel('Dd-DJE5PaWi'), 'media/pssg/Dd-DJE5PaWi.webp'],
      ['A pep talk for the treatment machines', 'A behind-the-scenes Reel from the first day of the VIP Patient Preview.', reel('Dd2n6qGMAbz'), 'media/pssg/Dd2n6qGMAbz.webp'],
      ['You deserve it', 'A Reel promoting VIP Preview consultations.', reel('Ddg21tExmc3'), 'media/pssg/Ddg21tExmc3.webp'],
      ['Meet Angel', 'An introduction to Angel, PSSG’s EMSCULPT representative.', reel('DdcR3pER3I3'), 'media/pssg/DdcR3pER3I3.webp'],
      ['Patient Appreciation Week is back', 'A Reel announcing Patient Appreciation Week and the VIP Preview.', reel('DdW4gQ1hFym'), 'media/pssg/DdW4gQ1hFym.webp'],
      ['Dr. H’s gym time', 'A playful look inside the EMSCULPT room.', reel('DdC0TwRzgJo'), 'media/pssg/DdC0TwRzgJo.webp'],
      ['Laser season is here', 'A rainy-day Reel introducing PSSG’s seasonal skincare campaign.', reel('Dc1zZ28yhFM'), 'media/pssg/Dc1zZ28yhFM.webp'],
    ],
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

function projectCard(slug, project, featured = false) {
  const href = slug === 'photography' ? '#photography' : '#work/' + slug;
  const art = project.image
    ? '<img src="' + project.image + '" alt="" loading="lazy"' + (project.wide ? ' class="wide"' : '') + '>'
    : '<span class="photography-wordmark"><span>Graciana Ratto</span><small>Photography</small></span>';
  return '<a class="card" href="' + href + '">' +
    (art ? '<div class="card-art" aria-hidden="true">' + art + '</div>' : '') +
    '<div class="card-body"><p class="kicker">' + project.category + '</p><h3>' + project.name +
    '</h3><p>' + project.summary + '</p><span class="text-link">' +
    (slug === 'photography' ? 'View Photography' : featured ? 'View Case Study' : 'View Project') + '</span></div></a>';
}

const featuredSlugs = ['hayes-valley', 'givva', 'social-klub', 'mustang-media-fest'];
const wiseacreSlugs = ['mbs-salon', 'ap-luxe', 'belle-marin', 'wiseacre', 'pssg', 'moonstruck']
  .sort((first, second) => projects[second].samples.length - projects[first].samples.length);
const cardGroups = { featured: featuredSlugs, wiseacre: wiseacreSlugs };
for (const row of document.querySelectorAll('[data-cards]')) {
  const group = row.dataset.cards;
  row.innerHTML = group === 'other'
    ? projectCard('photography', {
      name: 'Photography', category: 'Visual Storytelling', summary: 'Graduation portraits and architectural details from Spain.',
    })
    : cardGroups[group]
      .map(slug => projectCard(slug, projects[slug], group === 'featured')).join('');
}

const casePage = document.querySelector('#case');
function instagramCard(account, name, url, caption, media, carousel = false) {
  const linkLabel = url.includes('/reel/') ? 'Watch Reel on Instagram' : 'View post on Instagram';
  return '<article class="sample sample-post' + (carousel ? ' sample-carousel' : '') + '"><h3>' + name + '</h3>' +
    '<div class="post-panel"><a class="post-account" href="https://www.instagram.com/' + account + '/" target="_blank" rel="noopener">@' + account + '</a>' +
    media + '<div class="post-caption">' + caption +
    '<a class="text-link" href="' + url + '" target="_blank" rel="noopener" aria-label="' + linkLabel + ' — ' + name + '">' +
    linkLabel + '</a></div></div></article>';
}
function renderCase(project) {
  const isSocialKlub = project === projects['social-klub'];
  const belongsToHighlight = url => project.highlight && (!project.highlightPosts || project.highlightPosts.includes(url));
  const fields = [
    ['Project snapshot', 'snapshot'], ['Objective', 'objective'], ['Audience', 'audience'],
    ['My role', 'role'], ['Approach', 'approach'],
  ];
  const caseDetails = entries => {
    const content = entries.filter(([, key]) => project[key]).map(([title, key]) =>
      '<div class="case-detail"><h2>' + title + '</h2><p>' + project[key] + '</p></div>').join('');
    return content ? '<div class="case-details">' + content + '</div>' : '';
  };
  const samples = project.samples.map(([name, summary, url, still, slides]) => {
    const caption = summary ? summary.split('\n').map(paragraph => '<p>' + paragraph + '</p>').join('') : '';
    if (slides) {
      const [filename, count, folder = 'social-klub'] = slides;
      const images = Array.from({length: count}, (_, index) =>
        '<img src="media/' + folder + '/' + filename + '-' + (index + 1) +
        '.webp" alt="' + name + ', slide ' + (index + 1) + ' of ' + count + '" loading="lazy">').join('');
      const media =
        '<div class="sample-slides" tabindex="0" role="group" aria-label="' + name + ' slides">' + images + '</div>' +
        '<div class="slide-controls">' +
        (url
          ? '<button class="slide-arrow" type="button" data-slide-step="-1" aria-label="Previous slide"><span aria-hidden="true">‹</span></button>' +
            '<button class="slide-arrow" type="button" data-slide-step="1" aria-label="Next slide"><span aria-hidden="true">›</span></button>'
          : '<button class="button quiet" type="button" data-slide-step="-1">Previous</button>' +
            '<button class="button quiet" type="button" data-slide-step="1">Next</button>') + '</div>';
      return url ? instagramCard(project.instagramAccount, name, url, caption, media, true)
        : '<article class="sample sample-carousel"><h4>' + name + '</h4>' + caption + media + '</article>';
    }
    const isInstagram = url?.startsWith('https://www.instagram.com/');
    const isDrive = url?.startsWith('https://drive.google.com/file/d/');
    if (isInstagram && project.instagramAccount) {
      const preview = still ? '<img class="post-preview" src="' + still + '" alt="" loading="lazy">' : '';
      return instagramCard(project.instagramAccount, name, url, caption, preview);
    }
    if (isInstagram) {
      const source = url + 'embed/';
      const heading = isSocialKlub || belongsToHighlight(url) ? 'h4' : 'h3';
      return '<article class="sample sample-embed"><' + heading + '>' + name + '</' + heading + '>' +
        (summary ? '<p>' + summary + '</p>' : '') + '<iframe title="' + name + '" src="' + source + '" loading="lazy" allowfullscreen></iframe>' +
        '<a class="text-link" href="' + url + '" target="_blank" rel="noopener">View Live Post</a></article>';
    }
    const image = still || (url ? project.image : '');
    const art = image ? '<img src="' + image + '" alt="' + (still ? 'Mustang Media Fest marketing team' : '') + '" loading="lazy"' + (still ? ' class="still"' : '') + '>' : '';
    const heading = isSocialKlub ? 'h4' : 'h3';
    const body = art + '<' + heading + '>' + name + '</' + heading + '><p>' + summary + '</p>';
    return '<article class="sample">' + (url
      ? '<a class="sample-link" href="' + url + '" target="_blank" rel="noopener">' + body + '<span class="text-link">' +
        (isDrive ? 'Watch on Google Drive' : 'Watch the video') + '</span></a>'
      : body) + '</article>';
  });
  const highlightSamples = samples.filter((_, index) => belongsToHighlight(project.samples[index][2]));
  const socialPosts = isSocialKlub
    ? samples.filter((sample, index) => !highlightSamples.includes(sample) && project.samples[index][2]?.startsWith('https://www.instagram.com/'))
    : [];
  const otherSamples = samples.filter(sample => !highlightSamples.includes(sample) && !socialPosts.includes(sample));
  const moreSamples = (cards, label) => cards.length
    ? '<details class="more-work"><summary>' + label + '</summary><div class="sample-grid">' + cards.join('') + '</div></details>'
    : '';
  const featuredSamples = project === projects.givva ? [otherSamples[0], otherSamples[1], otherSamples[4]] : otherSamples.slice(0, 3);
  const deliverables = isSocialKlub
    ? '<h3 class="deliverable-group">Long-form content</h3><div class="sample-grid">' + otherSamples[0] + '</div>' +
      moreSamples(otherSamples.slice(1), 'More Instagram posts and Stories') +
      '<h3 class="deliverable-group">Instagram Posts</h3><div class="sample-grid">' + socialPosts.join('') + '</div>'
    : '<div class="sample-grid' + (project === projects.wiseacre ? ' wiseacre-videos' : '') + '">' + featuredSamples.join('') + '</div>' +
      moreSamples(otherSamples.filter(sample => !featuredSamples.includes(sample)), 'More deliverables');
  const highlightLink = project.highlight
    ? '<a class="button quiet" href="https://www.instagram.com/stories/highlights/' +
      project.highlight + '/" target="_blank" rel="noopener">View ' + project.name + ' Highlight</a>'
    : '';
  const highlights = highlightSamples.length
    ? '<h3 class="deliverable-group">Instagram Highlights</h3><div class="sample-grid">' + highlightSamples.slice(0, 3).join('') + '</div>' +
      moreSamples(highlightSamples.slice(3), 'More Instagram Highlights')
    : '';
  const otherDeliverables = otherSamples.length ? deliverables : '';
  const deliverablesSection = samples.length
    ? '<h2 class="subhead">Deliverables</h2>' + (isSocialKlub ? highlights + otherDeliverables : otherDeliverables + highlights)
    : '';
  casePage.innerHTML = '<a class="text-link" href="#featured-work">Back to Featured Work</a><div class="case-heading"><p class="kicker">' +
    project.category + (wiseacreSlugs.some(slug => projects[slug] === project) ? ' · Through Wiseacre Marketing' : '') +
    '</p><h1>' + project.name + '</h1><p class="lede">' + project.summary +
    '</p>' + highlightLink + '</div>' + caseDetails(fields) + deliverablesSection +
    caseDetails([['Results', 'outcome'], ['Reflection', 'reflection']]);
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
const aliases = { portfolio: 'featured-work', projects: 'featured-work', 'social-media': 'featured-work', 'mustang-media-fest': 'work/mustang-media-fest', 'work/hm-clinical-skin': 'work/hayes-valley' };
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
  const nav = anchor || active.dataset.page;
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === nav) link.setAttribute('aria-current', anchor ? 'location' : 'page');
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
