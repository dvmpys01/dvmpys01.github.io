import {mkdirSync, writeFileSync, cpSync} from 'node:fs';
import {profile as p, research, projects, publications, experience, education, service, patents} from './content.mjs';
import {equineFieldworkPhoto} from './research.mjs';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const out='dist';
mkdirSync(out,{recursive:true});
const arrow='<span aria-hidden="true">↗</span>';
const sourceLink=`<a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">University profile ${arrow}</a>`;
const scholarUrl='https://scholar.google.com/citations?user=q1wNnTgAAAAJ&hl=en';
const paperLink=paper=>paper.doi?`https://doi.org/${paper.doi}`:paper.url||paper.scholar||p.source;
const paper=(x,scope='archive')=>`<article id="${scope}-${x.id}" class="paper${x.kind==='Alternate record'?' alternate-record':''}" data-record="${x.id}" data-year="${x.year||0}" data-categories="${x.categories.join('|')}"><div class="paper-year">${x.year||'n.d.'}<span>${esc(x.categories.join(' / '))}</span></div><div><p class="paper-kind">${esc(x.kind)}</p><h3><a href="${esc(paperLink(x))}" target="_blank" rel="noopener noreferrer">${esc(x.title)} ${arrow}</a></h3>${x.originalTitle?`<p class="original-title" lang="ko">${esc(x.originalTitle)}</p>`:''}<p class="authors">${esc(x.authors)}</p><p class="journal"><em>${esc(x.journal||'Venue not supplied')}</em>${x.details?` · ${esc(x.details)}`:''}</p>${x.note?`<p class="record-note">${esc(x.note)}</p>`:''}<div class="paper-links">${x.doi?`<a href="https://doi.org/${esc(x.doi)}" target="_blank" rel="noopener noreferrer">DOI ${arrow}</a>`:''}${x.scholar?`<a href="${esc(x.scholar)}" target="_blank" rel="noopener noreferrer">Scholar record ${arrow}</a>`:`<a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">University record ${arrow}</a>`}</div></div></article>`;
const timeline=items=>`<ol class="timeline">${items.map(x=>`<li><p class="date">${esc(x.date||'Professional service')}</p><h3>${esc(x.title)}</h3><p>${esc(x.place)}</p>${x.detail?`<p class="muted">${esc(x.detail)}</p>`:''}</li>`).join('')}</ol>`;
const project=x=>`<article class="project-card"><div class="project-meta"><span>${esc(x.year)}</span><span>${esc(x.area)}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><p class="partner">${esc(x.partner)}</p></article>`;
function shell(title,description,body,page='index'){
  const url=p.url+(page==='index'?'/':`/${page}.html`);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | Yongsoo Park</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#193c34"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)} | Yongsoo Park"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${p.url}/assets/yongsoo-park-profile.jpg"><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="styles.css"><script src="site.js" defer></script></head>
<body><a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="container header-inner"><a class="brand" href="index.html" aria-label="Yongsoo Park home">YONGSOO PARK<span class="brand-dot" aria-hidden="true">.</span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">Menu <span aria-hidden="true">+</span></button><nav id="main-nav" aria-label="Main navigation"><a href="index.html#about">Profile</a><a href="index.html#research">Research</a><a href="publications.html"${page==='publications'?' aria-current="page"':''}>Publications</a><a href="index.html#teaching">Teaching</a><a href="outside-the-lab.html"${page==='outside-the-lab'?' aria-current="page"':''}>Outside the lab</a><a class="nav-contact" href="index.html#contact">Contact ${arrow}</a></nav></div></header>
<main id="main">${body}</main><footer class="site-footer"><div class="container footer-top"><div><a class="brand" href="index.html">YONGSOO PARK<span class="brand-dot" aria-hidden="true">.</span></a><p>Reproductive biotechnology for livestock research and industry.</p></div>${sourceLink}</div><div class="container footer-bottom"><p>© ${new Date().getFullYear()} Yongsoo Park</p><p>Research and publication records from Google Scholar and the university profile.</p><a href="#main">Back to top ↑</a></div></footer></body></html>`;
}
const photo=({src,alt,width,height,title,caption='',className=''})=>`<figure class="photo ${className}"><a class="photo-link" href="assets/${src}" target="_blank" rel="noopener noreferrer" aria-label="View full-size photo: ${esc(title)}"><img src="assets/${src}" alt="${esc(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"></a><figcaption><span class="photo-title">${esc(title)}</span>${caption?`<p>${esc(caption)}</p>`:''}</figcaption></figure>`;
const profileFieldwork=photo({...equineFieldworkPhoto,src:`research/${equineFieldworkPhoto.src}`,className:'profile-fieldwork'});
const personalPage=`
<section class="personal-page container" aria-labelledby="personal-title">
  <a class="back-link" href="index.html#about">← Back to profile</a>
  <div class="personal-page-intro"><p class="eyebrow">Beyond research</p><h1 id="personal-title">Outside the lab.</h1><p class="lead">Away from work, I enjoy time outdoors and time with my dog, Gamja.</p></div>
  <div class="personal-photo-grid">
    ${photo({src:'personal/gamja-portrait.jpg',alt:'A close-up of Gamja, a cream-colored dog, looking at the camera.',width:1080,height:1440,title:'Meet Gamja',caption:'My companion beyond the university.',className:'gamja-portrait'})}
    ${photo({src:'personal/misty-hills.jpg',alt:'Layers of misty hills beneath a soft pink and orange sky.',width:1440,height:1080,title:'A quieter perspective',caption:'Misty hills and an open sky.',className:'landscape-photo'})}
    ${photo({src:'personal/gamja-outdoors.jpg',alt:'Gamja sitting outdoors at night beside a path.',width:904,height:1440,title:'Out with Gamja',caption:'A moment from everyday life.',className:'gamja-outdoors'})}
  </div>
</section>`;
const categoryPapers=category=>publications.filter(x=>x.categories.includes(category.name));
const recordCount=n=>`${n} ${n===1?'record':'records'}`;
const researchPaper=(x,category)=>`<article class="research-paper${x.kind==='Alternate record'?' alternate-record':''}" id="${category}-${x.id}" data-record="${x.id}">
  <div class="research-paper-meta"><span>${x.year||'n.d.'}</span><span>${esc(x.kind)}</span></div>
  <h5><a href="${esc(paperLink(x))}" target="_blank" rel="noopener noreferrer">${esc(x.title)} ${arrow}</a></h5>
  ${x.originalTitle?`<p class="original-title" lang="ko">${esc(x.originalTitle)}</p>`:''}
  <p class="authors">${esc(x.authors)}</p>
  <p class="journal"><em>${esc(x.journal||'Venue not supplied')}</em>${x.details?` · ${esc(x.details)}`:''}</p>
  ${x.note?`<p class="record-note">${esc(x.note)}</p>`:''}
  <div class="paper-links">${x.doi?`<a href="https://doi.org/${esc(x.doi)}" target="_blank" rel="noopener noreferrer">DOI ${arrow}</a>`:''}${x.scholar?`<a href="${esc(x.scholar)}" target="_blank" rel="noopener noreferrer">Scholar ${arrow}</a>`:`<a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">University record ${arrow}</a>`}</div>
</article>`;
const publicationGroups=c=>{
  const papers=categoryPapers(c), used=new Set();
  for(const theme of c.publicationThemes){
    for(const id of theme.records||[]){
      if(used.has(id)||!papers.some(x=>x.id===id))throw new Error(`Invalid or repeated publication in ${c.id}/${theme.id}: ${id}`);
      used.add(id);
    }
  }
  const groups=c.publicationThemes.map(t=>({...t,papers:papers.filter(x=>t.fallback?!used.has(x.id):t.records.includes(x.id)).sort((a,b)=>(a.kind==='Alternate record')-(b.kind==='Alternate record'))}));
  if(groups.flatMap(g=>g.papers).length!==papers.length)throw new Error(`Incomplete publication themes for ${c.id}`);
  return groups.filter(g=>g.papers.length).map(g=>`<details class="publication-theme" data-publication-theme="${g.id}">
      <summary id="${c.id}-${g.id}-title">
        <span class="theme-title">${esc(g.title)}</span>
        <span class="theme-count">${recordCount(g.papers.length)}</span>
        <span class="theme-toggle" aria-hidden="true">+</span>
      </summary>
      <div class="theme-papers">${g.papers.map(x=>researchPaper(x,c.id)).join('')}</div>
    </details>`).join('');
};
const researchPanels=research.map(c=>{
  const highlight=c.highlight;
  const featuredPaper=highlight.paper && publications.find(p=>p.id===highlight.paper);
  return `<section class="research-panel" id="research-${c.id}" aria-labelledby="tab-${c.id}" data-research-panel="${c.id}">
    <div class="category-intro">
      <div class="category-copy">
        <h3>${esc(c.title)}</h3>
        <p class="category-summary">${esc(c.summary)}</p>
        <div class="category-highlight">
          <h4 id="${c.id}-highlights">${esc(highlight.title)}</h4>
          <p>${esc(highlight.text)}</p>
          ${featuredPaper?`<a class="text-link" href="${esc(paperLink(featuredPaper))}" target="_blank" rel="noopener noreferrer">Read the paper ${arrow}</a>`:''}
        </div>
      </div>
      <div class="category-photos${c.images.length===2?' category-photos-pair':''}" id="${c.id}-gallery">
        ${c.images.map(x=>photo({...x,src:`research/${x.src}`,className:x.height>x.width?'category-photo-portrait':'category-photo'})).join('')}
      </div>
    </div>
    <section class="category-publications" id="${c.id}-publications" aria-labelledby="${c.id}-papers-title">
      <div class="category-paper-heading">
        <h4 id="${c.id}-papers-title">Publications</h4>
        <a class="text-link" href="publications.html?species=${c.id}">Search this collection ${arrow}</a>
      </div>
      <div class="publication-themes">${publicationGroups(c)}</div>
    </section>
  </section>`;
}).join('');
const researchSection=`<section class="section research-section" id="research"><div class="container">
  <div class="section-label"><span>02 / Research</span><span class="small-rule"></span></div>
  <div class="section-heading"><h2>Research across species</h2></div>
  <div class="research-tabs" aria-label="Research species">${research.map(c=>`<a id="tab-${c.id}" href="#research-${c.id}" data-research-tab="${c.id}">${c.name}</a>`).join('')}</div>
  ${researchPanels}
</div></section>`;

const home=`
<section class="hero container" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow"><span class="small-rule"></span> Veterinary scientist & educator</p><h1 id="hero-title">Reproductive<br>biotechnology<br><em>for livestock.</em></h1><p class="hero-intro">I’m <strong>Yongsoo Park</strong>, a professor at the Korea National University of Agriculture and Fisheries. My work connects embryo production, cryopreservation, and reproductive physiology with practical needs in livestock breeding and animal-health research.</p><div class="hero-actions"><a class="button" href="#research">Explore my research <span aria-hidden="true">↓</span></a><a class="text-link" href="mailto:${p.email}">Get in touch ${arrow}</a></div></div>
<aside class="profile-card" aria-labelledby="profile-name">
  <img class="profile-portrait" src="assets/yongsoo-park-profile.jpg" alt="Portrait of Professor Yongsoo Park" width="902" height="1200" fetchpriority="high">
  <div class="profile-card-body">
    <div class="profile-name-row">
      <h2 id="profile-name">${esc(p.name)}</h2>
      <span class="korean-name" lang="ko">${esc(p.koreanName)}</span>
    </div>
    <p class="profile-role">${esc(p.role)}</p>
    <a class="profile-university" href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">${esc(p.institution)} ${arrow}</a>
  </div>
</aside></section>
<div class="focus-band"><div class="container focus-inner">${research.map(c=>`<a href="#research-${c.id}"><span>${c.number}</span> ${c.name}</a>`).join('')}</div></div>
<section class="section container about-section" id="about">
  <div class="section-label"><span>01 / Profile</span><span class="small-rule"></span></div>
  <div class="about-grid">
    <div class="about-copy">
      <h2>From embryo development to pregnancy</h2>
      <div class="prose">
        <p class="lead">I study how differences among donor animals and conditions in the lab affect embryo development and pregnancy after transfer.</p>
        <p>At the Hanwoo Research Laboratory, I studied reproduction in Korean native cattle. In horses, I co-authored a study of Korea’s first successful riding-horse embryo transfer that followed the case from embryo collection to the birth of a foal.</p>
        <p>In 2007, I held a research appointment at Colorado State University’s Animal Reproduction and Biotechnology Laboratory. I now teach animal reproduction, artificial insemination, and horse management at the Korea National University of Agriculture and Fisheries.</p>
        <div class="profile-actions">
          <a class="button" href="assets/yongsoo-park-cv.pdf" target="_blank" rel="noopener noreferrer">View CV (PDF) ${arrow}</a>
          <button class="text-link print-profile" type="button">Print this profile</button>
        </div>
      </div>
    </div>
    ${profileFieldwork}
  </div>
</section>
${researchSection}
<section class="section projects-section" id="projects"><div class="container"><div class="section-label"><span>03 / Applied projects</span><span class="small-rule"></span></div><div class="section-heading"><h2>From a research question<br>to a working method.</h2><p>Selected collaborations with public research programs, agricultural organizations, and the equine industry.</p></div><div class="project-grid">${projects.slice(0,6).map(project).join('')}</div><details class="more-projects"><summary>Earlier and additional projects <span aria-hidden="true">+</span></summary><div class="project-grid">${projects.slice(6).map(project).join('')}</div></details></div></section>
<section class="section container" id="experience"><div class="section-label"><span>04 / Experience & education</span><span class="small-rule"></span></div><div class="experience-grid"><div><h2>Research, teaching,<br>and service.</h2><h3 class="subheading">Academic & research appointments</h3>${timeline(experience)}</div><div><h3 class="subheading first-subheading">Education & research training</h3>${timeline(education)}<details class="service-details"><summary>Leadership & professional service <span aria-hidden="true">+</span></summary>${timeline(service)}</details></div></div></section>
<section class="section teaching-section" id="teaching"><div class="container"><div class="section-label"><span>05 / Teaching & practice</span><span class="small-rule"></span></div><div class="section-heading"><h2>Building knowledge.<br>Developing practical skills.</h2><p>Teaching connects animal physiology and reproduction with hands-on production, health, and management.</p></div><div class="teaching-grid"><article><span class="meta">Foundation courses</span><h3>Understand the biology.</h3><ul><li>Animal Reproduction</li><li>Animal Physiology</li><li>Horse Management & Practicum</li><li>Horse Production</li><li>Livestock Artificial Insemination & Practicum</li></ul></article><article><span class="meta">Advanced & applied courses</span><h3>Apply it in practice.</h3><ul><li>Horse Production Practice & Practicum</li><li>Clinical Diseases of Livestock</li><li>Horse Rearing Practice & Practicum</li><li>Applied Reproduction</li><li>Entrepreneurship Seminar & Thesis Supervision</li><li>Meat-horse Production Management</li></ul></article></div><div class="books"><h3>Books</h3><article><span>2019</span><div><h4><a href="https://member.kpa21.or.kr/wp-content/uploads/sites/2/2019/07/2019%EB%85%84-6%EC%9B%94%EC%9D%98-%EC%8B%A0%EA%B0%84.pdf#page=26" target="_blank" rel="noopener noreferrer">Practical Artificial Insemination in Cattle</a></h4><p lang="ko">소 인공수정 실무 · Shinkwang</p></div></article><article><span>2003</span><div><h4>Canine Reproductive Physiology</h4><p lang="ko">애견 번식 생리학 · Samyoung</p></div></article></div><details class="patents"><summary>Patents & practical tools <span aria-hidden="true">+</span></summary><p class="section-note">Selected devices and molecular markers listed in the official profile. Application and registration status are distinguished below.</p><div class="patent-grid">${patents.map(x=>`<article><p class="meta">${esc(x.status)}</p><h3>${esc(x.title)}</h3>${x.number?`<p class="patent-number">Korea · ${esc(x.number)}</p>`:''}</article>`).join('')}</div></details></div></section>
<section class="contact-section" id="contact"><div class="container"><div class="section-label"><span>06 / Contact</span><span class="small-rule"></span></div><div class="contact-grid"><div><h2>Let’s connect.</h2><p>For research and industry opportunities, collaborative R&D, and academic inquiries in reproductive biotechnology and animal health.</p><a class="contact-email" href="mailto:${p.email}">${p.email} ${arrow}</a></div><div class="contact-details"><dl><dt>Affiliation</dt><dd>${p.institution}</dd><dt>Office</dt><dd>${p.office}</dd><dt>Telephone</dt><dd><a href="tel:${p.phoneLink}">${p.phone}</a></dd><dt>Location</dt><dd>${p.address}</dd></dl></div></div></div></section>`;
const archive=`<section class="archive-hero container"><a class="back-link" href="index.html#research">← Back to research</a><p class="eyebrow">Research record</p><h1>Publications.</h1><p class="lead">A research record across cattle, horses, pigs, and the methods that connect them.</p><p class="muted">All 69 entries from <a href="${scholarUrl}" target="_blank" rel="noopener noreferrer">Google Scholar ${arrow}</a>, plus seven additional records from the university profile.</p></section><section class="container archive-section" aria-label="Publication archive"><form class="publication-tools" role="search"><div class="search-field"><label for="publication-search">Search publications</label><input type="search" id="publication-search" placeholder="Title, author, journal, or year" autocomplete="off"></div><div><label for="publication-topic">Species group</label><select id="publication-topic"><option value="all">All species groups</option>${research.map(c=>`<option value="${c.name}">${c.name}</option>`).join('')}</select></div><div><label for="publication-order">Order</label><select id="publication-order"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></div></form><p class="results-count" role="status" aria-live="polite">Showing ${publications.length} publication records</p><div id="publication-results" class="paper-list">${publications.map(x=>paper(x,'publication')).join('')}</div><p class="empty-results" hidden>No matching publications. Try a broader term or another species group.</p><p class="section-note archive-note">Journal articles, conference abstracts, the correction, and alternate-language records are labeled separately. The two alternate entries are retained for complete coverage of the supplied Scholar profile. Korean titles include an English title or a descriptive translation; the original is retained. “n.d.” indicates a record without a supplied date. Cross-species papers belong to both relevant groups.</p></section>`;
writeFileSync(`${out}/index.html`,shell('Reproductive Biotechnology','Yongsoo Park studies embryo production, semen preservation, and reproductive physiology across bovine, equine, and swine research.',home));
writeFileSync(`${out}/publications.html`,shell('Publications','Explore publications by Yongsoo Park in animal reproduction, equine genetics, veterinary science, and animal health.',archive,'publications'));
writeFileSync(`${out}/outside-the-lab.html`,shell('Outside the lab','Life beyond research: Yongsoo Park’s dog Gamja and moments outdoors.',personalPage,'outside-the-lab'));
writeFileSync(`${out}/404.html`,shell('Page not found','This page could not be found.',`<section class="container archive-hero"><p class="eyebrow">404</p><h1>Back to the right path.</h1><p>This page could not be found.</p><a class="button" href="/">Return to the portfolio ${arrow}</a></section>`));
cpSync('assets',`${out}/assets`,{recursive:true});
cpSync('styles.css',`${out}/styles.css`);cpSync('site.js',`${out}/site.js`);
writeFileSync(`${out}/.nojekyll`,'');
writeFileSync(`${out}/robots.txt`,`User-agent: *\nAllow: /\nSitemap: ${p.url}/sitemap.xml\n`);
writeFileSync(`${out}/sitemap.xml`,`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${p.url}/</loc></url><url><loc>${p.url}/publications.html</loc></url><url><loc>${p.url}/outside-the-lab.html</loc></url></urlset>`);
console.log(`Built portfolio: ${publications.length} publication records, ${projects.length} projects, ${patents.length} patents.`);
