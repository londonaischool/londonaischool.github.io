import { mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import { pathways, programmes, challenges, projects, stages } from './content.mjs';
const out = new URL('../dist/', import.meta.url);
await rm(out,{recursive:true,force:true}); await mkdir(out,{recursive:true});
await cp(new URL('../assets/',import.meta.url),new URL('assets/',out),{recursive:true});
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const repo = new URL('../', import.meta.url);
const postSlug = '2026-01-18-Benchmarking-AI-Tutors';
const articlePath = `articles/${postSlug}`;
const postTitle = 'Benchmarking AI Tutors: From Answer Correctness to Pedagogical Guidance';
const postSummary = 'How to evaluate AI tutors on their ability to guide learners.';
const postBody = await readFile(new URL('content/benchmarking-ai-tutors.html', repo), 'utf8');
const collection = await readFile(new URL('content/hacker-news.html', repo), 'utf8');
const educationPath = 'resources/ai-education-hacker-news';
const coursesPath = 'hackercourses';
const interestForm = 'https://forms.gle/RnL6Sz1wyr31j46T9';
const email = 'mailto:hi@londonai.school';
const teacherTopics = [
  {
    slug: 'ai-mentor',
    title: 'AI Mentor',
    description: 'How an AI mentor can support practice and reflection.',
    body: `<h2>Guide the next step</h2>
      <p>We’re designing AI mentors to ask learners to explain their thinking, offer hints when they get stuck, and give feedback they can use to revise their work.</p>
      <h2>Review the learner’s reasoning</h2>
      <p>Ask learners to explain a decision or repeat a task independently. Their explanation helps you see what they understood and where they still need guidance.</p>`,
  },
  {
    slug: 'human-oversight',
    title: 'Human Oversight',
    description: 'When an educator needs to review, intervene or make a decision.',
    body: `<h2>Review progress at key points</h2>
      <p>Use project reviews to check understanding and agree on the next step. Step in when feedback is misleading, a learner is stuck, or a decision needs context the AI mentor cannot provide.</p>
      <h2>Match supervision to the learner</h2>
      <p>Younger learners need more visible adult support. Educators are responsible for safeguarding and for decisions that affect a learner’s progress.</p>`,
  },
  {
    slug: 'learning-model',
    title: 'Learning Model',
    description: 'How to guide a learner through building, research and exploration.',
  },
];
let root='';
const url = p => root + p.replace(/^\//,'');
const link = (p,t,c='text-link',attrs='') => `<a class="${c}" href="${url(p)}" ${attrs}>${t}</a>`;
const buttons = () => `<div class="buttons">${pathways.map(p=>link(`students/${p.slug}/`,`For ${p.age.replace(' ·','')}`,'btn light',`data-event="hero_${p.slug}_click"`)).join('')}</div>`;
function header(){return `<a class="skip" href="#main">Skip to content</a><header class="header"><div class="wrap nav">${link('','<span class="brand-icon" aria-hidden="true">L</span><span>London<br>AI School</span>','brand','aria-label="London AI School home"')}<nav class="nav-links" id="navigation" aria-label="Main navigation"><details><summary>Students</summary><div class="dropdown">${pathways.map(p=>link(`students/${p.slug}/`,p.age,'')).join('')}${link('challenges/','Challenges','')}</div></details><details><summary>Teachers</summary><div class="dropdown">${teacherTopics.map(({slug, title}) => link(`teachers/${slug}/`, title, '')).join('')}</div></details><details><summary>Resources</summary><div class="dropdown">${link('articles/','Articles','')}${link(coursesPath+'/', 'Hacker Courses', '')}</div></details><details><summary>About</summary><div class="dropdown">${link('about/','Mission &amp; School','')}${link('contact/','Contact','')}</div></details>${link('register/','Register interest','mobile-only')}</nav><div class="nav-actions">${link('challenges/','Try a Challenge','')}${link('register/','Register interest','btn','data-event="register_interest_open"')}</div><button class="menu-toggle" aria-expanded="false" aria-controls="navigation" aria-label="Open navigation">☰</button></div></header>`}
function coursesHeader() {
  const logo = '<span class="brand-icon" aria-hidden="true">L</span>';
  return `<a class="skip" href="#main">Skip to content</a>
    <header class="courses-header"><div class="wrap">${link('', logo + '<span>London AI School</span>', 'brand', 'aria-label="London AI School home"')}</div></header>`;
}
function footer(){return `<footer class="footer"><div class="wrap"><div class="footer-top"><div>${link('','London AI School','brand')}<p class="meta" style="margin-top:16px">Independent · Project-driven · AI-native</p></div><nav class="footer-links" aria-label="Footer">${[['students/kids/','Kids'],['students/teens/','Teens'],['students/adults/','Adults'],['challenges/','Challenges'],['projects/','Projects'],['about/','About'],['contact/','Contact']].map(([p,t])=>link(p,t,'')).join('')}</nav></div><div class="footer-bottom"><p>London AI School is an independent learning initiative and is not a degree-awarding institution.</p><span>London-based. Globally oriented.</span></div></div></footer>`}
function cta(){return `<section class="final"><div class="wrap"><h2>Start with a challenge.<br>Stay for a project.</h2><div class="buttons">${link('challenges/','Try a Challenge','btn')}${pathways.map(p=>link(`students/${p.slug}/`,`Explore ${p.slug[0].toUpperCase()+p.slug.slice(1)}`,'btn light')).join('')}</div></div></section>`}
const eyebrow = text => `<span class="eyebrow">${text}</span>`;
function pageHero(label,title,copy,actions=''){return `<section class="page-hero wrap">${eyebrow(label)}<h1>${title}</h1><p>${copy}</p>${actions}</section>`}
function pathCards(){return `<div class="grid3">${pathways.map(p=>`<article class="path-card"><div class="path-top"><span>${p.age}</span><b aria-hidden="true">${p.mark}</b></div><h3>${p.title}</h3><p>${p.description}</p>${p.stages?`<div class="path-stages">${p.stages}</div>`:''}${link(`students/${p.slug}/`,`Explore ${p.slug[0].toUpperCase()+p.slug.slice(1)}`)}</article>`).join('')}</div>`}
function challengeCards(){return `<div class="grid3">${challenges.map(c=>link(`${c.slug==='prove-it'?'prove-it':`challenges/${c.slug}`}/`,`<div class="challenge-symbol" aria-hidden="true">${c.symbol}</div><h3>${c.title}</h3><p>${c.description}</p><div class="challenge-foot"><span class="meta">${c.duration} · ${c.skill}</span><span>Play challenge</span></div>`,'challenge-card','data-event="challenge_open"')).join('')}</div>`}
function diagram(type){return type==='tokens'?`<div class="token-diagram" aria-label="Text is split into tokens and used to predict the next token"><span class="token">Think</span><span class="token">.</span><span class="token">Build</span><span aria-hidden="true">···</span><span class="token">Explore</span></div>`:`<div class="agent-diagram" aria-label="An agent connects a goal with tools and evaluation"><span class="agent-node">Goal</span><span aria-hidden="true">—</span><span class="agent-node core">Agent</span><span aria-hidden="true">—</span><span class="agent-node">Evaluate</span></div>`}
function programmeCards(list=programmes){return `<div class="grid${list.length===1?'2':'2'}">${list.map(p=>`<article class="programme"><div class="programme-art">${diagram(p.diagram)}</div><div class="programme-body"><div class="meta">${p.audience} / ${p.label}</div><h3>${p.title}</h3><p>${p.description}</p><ul>${p.outcomes.map(x=>`<li>${x}</li>`).join('')}</ul>${link(`${p.slug}/`,'Explore the project','text-link',`data-event="programme_${p.slug==='llm'?'teens':'adults'}_open"`)}<div class="programme-bottom">8 weeks · Project-based · Small cohort<br>Planned format · dates to be announced</div></div></article>`).join('')}</div>`}
function mentor(){return `<section class="section" id="mentor"><div class="wrap"><div class="mentor-grid"><div class="mentor-copy">${eyebrow('A different kind of support')}<h2>Your AI mentor shouldn’t just give you answers.</h2><h3>It should know when to ask another question.</h3><p>We are developing personalised AI mentors that prompt reflection, ask questions and help learners work through difficulty, with human oversight at key moments.</p><strong>Guidance before answers.</strong></div><div class="chat"><div class="chat-header"><span>THE AI MENTOR</span><span>Illustrative conversation</span></div><div class="chat-messages"><div class="message"><span>Learner</span>Why is my model overfitting?</div><div class="message mentor"><span>AI mentor</span>Before we change anything: what evidence tells you it is overfitting?</div><div class="message"><span>Learner</span>Training loss falls, but validation loss rises.</div><div class="message mentor"><span>AI mentor</span>Good. What are three possible causes?</div></div></div></div><div class="oversight"><article><h3>AI scales attention.</h3><p>Day-to-day questioning, practice, feedback and project guidance.</p></article><article><h3>Humans provide judgment.</h3><p>Calibration, project reviews, difficult decisions and a change of direction.</p></article><article><h3>A school sets the standard.</h3><p>Learning goals, safeguarding, assessment and quality control.</p></article></div></div></section>`}
function learning(){return `<section class="section" id="learning"><div class="wrap">${eyebrow('The learning model')}<h2>Build. Research. Explore.</h2><p>Follow a question far enough to make something real.</p><div class="learning"><article><h3>Build</h3><strong>Make something real.</strong><p>Models, agents, proofs, experiments, systems.</p></article><article><h3>Research</h3><strong>Ask why it works.</strong><p>Test assumptions, compare approaches and investigate failure.</p></article><article><h3>Explore</h3><strong>Go beyond the brief.</strong><p>Follow questions that emerge from the work.</p></article></div></div></section>`}
function projectArt(p){return `<div class="project-art" aria-hidden="true"><pre>${p.visual==='model'?'text → tokens → attention\n         ↓\n      prediction\n\nloss  ▇▆▅▄▃▂▂▁':p.visual==='proof'?'theorem odd_add_odd\n  (a b : ℤ) :\n  Even ((2*a+1) + (2*b+1))\n\n  ✓ verified':'[ paper ]  [ paper ]\n     \\      /\n    [ compare ]\n         ↓\n    [ evidence ]'}</pre></div>`}
function projectCards(){return `<div class="grid3">${projects.map(p=>`<article class="project-card">${link(`projects/${p.slug}/`,projectArt(p),'',`aria-label="Explore ${p.title}"`)}<h3>${link(`projects/${p.slug}/`,p.title,'')}</h3><p>${p.description}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></article>`).join('')}</div>`}
function home(){return `<section class="hero"><div class="wrap"><div class="hero-grid"><div>${eyebrow('A new kind of school')}<h1><span>Think.</span><span>Build.</span><span>Explore.</span></h1><p class="hero-copy">Learn to think, build and create in a world shaped by AI.</p>${buttons()}<div class="hero-note">Or start small. ${link('challenges/','Try a Challenge','', 'data-event="hero_challenge_click"')}</div></div><div class="hero-diagram" role="img" aria-label="Thinking, building and exploring connected around your next question"><div class="orb"></div><div class="orb two"></div><div class="orb three"></div><span class="diagram-label top">THINK / question</span><span class="diagram-label left">BUILD / experiment</span><span class="diagram-label right">EXPLORE / discover</span><div class="diagram-center"><b>What if?</b><span>Start here.</span></div><span class="diagram-caption">A question. A project. A new possibility.</span></div></div><div class="hero-bottom"><span>INDEPENDENT · PROJECT-DRIVEN · AI-NATIVE</span><span>LONDON-BASED. GLOBALLY ORIENTED.</span></div></div></section><section class="section"><div class="wrap"><div class="section-head"><div>${eyebrow('Find your starting point')}<h2>Choose where to begin.</h2><p>Different ages. Different projects. The same goal: learning how to think, build and explore.</p></div></div>${pathCards()}</div></section><section class="section challenges"><div class="wrap"><div class="section-head"><div>${eyebrow('A little productive struggle')}<h2>Don’t start with a course.<br>Start with a challenge.</h2><p>Five minutes is enough to discover how you think.</p></div></div>${challengeCards()}</div></section><section class="section"><div class="wrap"><div class="section-head"><div>${eyebrow('Flagship projects')}<h2>Learn by building<br>something difficult.</h2><p>Our programmes are organised around real projects, not passive lessons.</p></div></div>${programmeCards()}</div></section><section class="philosophy"><div class="wrap">${eyebrow('What we believe')}<h2>Projects, not credentials.</h2><p>Build something. Test it. Break it.<br>Understand why. Make it better.</p><p class="small">AI is getting stronger. Thinking still matters.</p></div></section>${mentor()}${learning()}<section class="section"><div class="wrap"><div class="section-head"><div>${eyebrow('From questions to working things')}<h2>What people build</h2><p>Illustrative project briefs. A first look at the work we want to make possible.</p></div>${link('projects/','Explore the projects')}</div>${projectCards()}</div></section><section class="section"><div class="wrap fit"><h2>For curious people who would rather build than watch.</h2><div><p>You do not need to know everything before you begin.</p><p>You do need to be willing to struggle with difficult questions, test your ideas and keep going when the first answer fails.</p>${link('about/','Get to know the school')}</div></div></section>${cta()}`}
function kids(){return `${pageHero('Kids · 0–13','Curiosity first.','Age-appropriate projects for learning how to question, notice patterns, test ideas, create and explain.',link('register/','Register interest as a parent or guardian','btn'))}<section class="section"><div class="wrap"><div class="section-head"><div><h2>The tools will change.<br>The habits of mind will stay.</h2><p>Projects are vehicles for thinking, not outputs to show off.</p></div></div>${stages.map(s=>`<article class="stage" id="${s.id}"><div>${eyebrow(s.label)}<h3>${s.title}</h3><strong>${s.tagline}</strong></div><div><p>${s.copy}</p><div class="meta">EXAMPLE EXPERIENCES</div><ul>${s.projects.map(p=>`<li>${p}</li>`).join('')}</ul></div></article>`).join('')}<div class="notice"><strong>Parent-led. Human-guided.</strong><p>Younger learners explore with a parent, guardian or facilitator. Early Years activities use adult-mediated AI-assisted storytelling, rather than independent chatbot use. Interactive AI features will require age-appropriate design, parental consent and safeguarding review before launch.</p><p style="margin-bottom:0">Please use a parent or guardian’s contact details when registering interest. Children should not share personal information with AI systems.</p></div></div></section>${cta()}`}
function audience(p){return `${pageHero(p.age,p.subtitle,p.description,link('register/','Register interest','btn'))}<section class="section"><div class="wrap">${eyebrow('Your first serious project')}<h2>${p.slug==='teens'?'From tokens to transformers.':'From a problem to a working system.'}</h2>${programmeCards(programmes.filter(x=>x.slug===(p.slug==='teens'?'llm':'agents')))}<div class="notice" style="margin-top:35px"><strong>AI-first, human-guided.</strong><p style="margin-bottom:0">${p.slug==='teens'?'Human oversight remains visible for young learners. Project reviews, clear boundaries and parent or guardian communication are part of the planned model.':'AI supports routine questioning and practice. Human mentors provide calibration, project reviews and support for difficult decisions.'}</p></div></div></section>${learning()}${cta()}`}
function programme(p){return `${pageHero(p.audience,p.title,p.tagline,link('register/','Register interest','btn'))}<section class="section"><div class="wrap grid2"><div><div class="programme-art">${diagram(p.diagram)}</div><p class="meta" style="margin-top:18px">8 weeks · Project-based · Small cohort<br>Planned format · cohort dates and fees to be announced</p></div><div><h2>What you’ll build</h2><p>${p.description}</p><ul>${p.outcomes.map(x=>`<li>${x}</li>`).join('')}</ul><p class="notice">Programme outline in development. Register interest to tell us what you would like to build; enrolment is not currently open.</p></div></div></section>${learning()}${cta()}`}
function challenge(c){return `${pageHero(`${c.skill} · ${c.duration}`,c.title,c.description)}<section class="section"><div class="wrap"><form class="challenge-box" data-challenge="${c.slug}" data-correct="${c.correct}"><div class="meta">SHORT PLAYABLE PREVIEW</div><h2 style="font-size:30px;margin-top:16px">${c.question}</h2><blockquote>${c.prompt}</blockquote><fieldset class="options"><legend>Choose an answer</legend>${c.options.map((o,i)=>`<label><input type="radio" name="answer" value="${i}" required><span>${o}</span></label>`).join('')}</fieldset><button class="btn" type="submit">Check my reasoning</button><div class="answer" role="status" hidden><h3 class="answer-title"></h3><p>${c.explanation}</p></div></form><div style="max-width:800px;margin:25px auto">${link('challenges/','Explore another challenge')}</div></div></section>${cta()}`}
function register(){
  return pageHero('Keep in touch', 'Register interest.', 'Tell us which pathway interests you using the school’s expression of interest form. Cohort dates and programme details are still being developed.')
    + `<section class="section"><div class="wrap reading"><p>For a child’s pathway, a parent or guardian should complete the form using their own contact details.</p><div class="buttons"><a class="btn" href="${interestForm}">Continue to Google Forms</a><a class="btn light" href="${email}">Ask us a question</a></div></div></section>`;
}
const articles = {
 'about': ['The school','A new kind of school for an age of intelligence.','Make exceptional education more accessible through AI.', `<h2>Learn AI. Learn with AI. Learn to think.</h2><p>London AI School is an independent learning initiative. Our current focus is learning through language models, agents, reasoning, research and experimentation.</p><p>The long-term ambition is broader: make high-quality personalised education more accessible.</p><h2>AI-first, human-guided</h2><p>We’re designing AI mentors to help learners practise, get feedback and work through difficult questions. Human mentors review projects, notice when someone needs extra support and help learners decide what to do next. Younger learners work with more visible adult guidance.</p><h2>Capability that lasts</h2><p>Tools will change. Models will change. The ability to ask good questions, reason carefully, test assumptions and build useful things will continue to matter.</p>`],
 'teachers':['For educators','AI-first, human-guided.','AI scales attention. Humans provide judgment.',`<h2>Teaching with AI</h2><p>We are developing a learning model in which AI handles routine explanation, questioning, practice and feedback. Human mentors focus on calibration, project reviews, motivation and decisions that need context.</p><h2>A visible role for people</h2><p>For Kids and Teens, human oversight and parent or guardian trust are central. Younger learners should explore with an adult or facilitator.</p><h2>Future mentor programmes</h2><p>Mentor programmes and teaching resources are being explored. There are no published openings or teacher training cohorts yet.</p>`],
 'research/ai-mentors':['Research area','Guidance before answers.','How can an AI mentor help learners think independently?',`<h2>A question worth investigating</h2><p>We are exploring mentors that ask for evidence, prompt reflection and adapt the level of help. The aim is to preserve productive struggle while providing support when it is needed.</p><h2>What we want to test</h2><ul><li>When should a mentor ask another question?</li><li>How can a learner demonstrate understanding?</li><li>When should a human mentor intervene?</li></ul><p>This is a research direction, not a report of validated findings or a live autonomous tutoring product.</p>`],
 'research/human-oversight':['Research area','Humans provide judgment.','Designing support around the moments that matter.',`<h2>Three roles, one learning system</h2><p>The AI mentor supports explanation, practice, feedback and reflection. A human mentor brings context to calibration, escalation, reviews and changes in direction. The institution defines standards, curriculum, safeguarding and assessment principles.</p><h2>Age-appropriate oversight</h2><p>Younger learners need more visible human support. For adults, support may be available primarily at checkpoints, reviews and difficult decisions. Human involvement remains part of the model.</p>`],
 'research/learning-with-ai':['Research area','Learning with AI.','What should education look like when intelligence is more accessible?',`<h2>Beyond getting an answer</h2><p>Our questions centre on reasoning, evidence, experimentation and independent explanation. We want to understand how AI can widen access to personalised education while supporting the learner’s own judgment.</p><h2>Projects and mastery</h2><p>Projects make understanding visible. A working system, an explanation of its failures and a considered next experiment can reveal more than the completion of a lesson.</p>`],
 'resources/language-models':['Topic guide','Language models','From text and tokens to training and evaluation.',`<h2>Questions to start with</h2><ul><li>How does text become tokens?</li><li>What does next-token prediction learn?</li><li>What changes when we add attention?</li><li>How do we tell whether a model generalises?</li></ul><h2>Build to understand</h2><p>The planned language model project connects these questions to a small transformer you can train, test and explain.</p>`],
 'resources/lean':['Topic guide','Logic, proof and verification.','An answer can sound convincing. A proof has to survive verification.',`<h2>From examples to proof</h2><p>Examples help us notice patterns. A proof explains why a claim holds in every case covered by its assumptions.</p><h2>Machine verification</h2><p>ProofLab is an illustrative project brief exploring AI-generated Lean proofs and machine verification. A dedicated course is a possible future programme.</p>`]
};
async function page(path,title,bodyFn,description='Project-based AI learning for kids, teens and adults. Build language models, AI agents and real systems while developing reasoning, research and judgment.'){
 root = path ? '../'.repeat(path.split('/').length) : './';
 const body = bodyFn();
 const isCourses = path === coursesPath;
 const isStudentPage = path === 'students' || path.startsWith('students/');
 const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#153b73"><title>${esc(title)}${path?' — London AI School':''}</title><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><link rel="icon" href="${url('assets/favicon.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${url('assets/styles.css')}">${[educationPath, coursesPath].includes(path) ? `<link rel="stylesheet" href="${url('assets/signals.css')}">` : ''}${isCourses ? '' : `<script src="${url('assets/main.js')}" defer></script>`}</head><body${isStudentPage ? ' class="student-page"' : ''}>${isCourses ? coursesHeader() : header()}<main id="main">${body}</main>${footer()}</body></html>`;
 const directory = new URL(path?`${path}/`:'',out); await mkdir(directory,{recursive:true});await writeFile(new URL('index.html',directory),html);
}
await page('','London AI School — Think. Build. Explore.',home);
await page('students','Choose where to begin',()=>`${pageHero('Students','Choose where to begin.','Different ages. Different projects. The same goal: learning how to think, build and explore.')}<section class="section"><div class="wrap">${pathCards()}</div></section>${cta()}`);
await page('students/kids','Curiosity first.',kids);
for(const p of pathways.slice(1)) await page(`students/${p.slug}`,p.age,()=>audience(p));
for(const p of programmes) await page(p.slug,p.title,()=>programme(p));
await page('challenges','Start with a challenge',()=>`${pageHero('Think for yourself','Start with a challenge.','Three short previews in judgment, reasoning and systems thinking. No account needed.')}<section class="section challenges"><div class="wrap"><h2 class="sr-only">Choose a challenge</h2>${challengeCards()}</div></section>${cta()}`);
for(const c of challenges) await page(c.slug==='prove-it'?'prove-it':`challenges/${c.slug}`,c.title,()=>challenge(c));
await page('projects','What people build',()=>`${pageHero('Project briefs','What people build','Illustrative projects to make the learning concrete. These are example briefs, not published learner case studies.')}<section class="section"><div class="wrap"><h2 class="sr-only">Example project briefs</h2>${projectCards()}</div></section>${cta()}`);
for(const p of projects) await page(`projects/${p.slug}`,p.title,()=>`${pageHero('Illustrative project brief',p.title,p.description)}<section class="section"><div class="wrap reading">${projectArt(p)}<div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><h2>Build. Test. Explain.</h2><p>Investigate how the system works, compare approaches and document where it fails. The goal is a working experiment and a clear account of what you learned.</p><div class="notice">This is an example project direction. A real learner case study will be published here when available.</div></div></section>${cta()}`);
for(const [path,[label,title,copy,body]] of Object.entries(articles)) await page(path,title,()=>`${pageHero(label,title,copy)}<section class="section"><div class="wrap reading">${body}${link('register/','Register interest')}</div></section>${path==='about'?learning():''}${cta()}`);
for (const {slug, title, description, body} of teacherTopics) {
  await page(`teachers/${slug}`, title, () => `
    ${pageHero('For educators', title, description)}
    ${body ? `<section class="section"><div class="wrap reading">${body}</div></section>` : learning()}
    <section class="section"><div class="wrap reading" aria-label="Other teacher resources">
      ${teacherTopics.filter(topic => topic.slug !== slug).map(topic =>
        link(`teachers/${topic.slug}/`, topic.title)
      ).join(' ')}
    </div></section>`, description);
}
await page('research','Research Notes & Areas',()=>`${pageHero('Our own questions','Research Notes & Areas','Read London AI School’s published research notes and explore the questions we are investigating.')}<section class="section"><div class="wrap"><h2>Published research</h2><p>${postSummary}</p>${link(articlePath+'/',postTitle)}</div></section><section class="section"><div class="wrap"><h2>Research areas</h2><div class="grid3">${['ai-mentors','human-oversight','learning-with-ai'].map(s=>`<article class="path-card">${eyebrow('Research area')}<h3>${articles[`research/${s}`][1]}</h3><p>${articles[`research/${s}`][2]}</p>${link(`research/${s}/`,'Explore the question')}</article>`).join('')}</div></div></section>`);
await page('resources', 'Resources', () => `
  ${pageHero('London AI School', 'Resources', 'Read our articles and discover learning materials shared on Hacker News.')}
  <section class="section"><div class="wrap reading">
    <h2>Articles</h2><p>Writing on AI, learning and research from London AI School.</p>
    ${link('articles/', 'Browse articles')}
    <h2>Hacker Courses</h2><p>Courses, lectures, textbooks and learning paths shared on Hacker News.</p>
    ${link(coursesPath+'/', 'Browse Hacker Courses')}
  </div></section>`);

const collections = [
  { path: educationPath, key: 'edu', title: 'AI Education Signals from Hacker News',
    description: 'Hacker News discussions about AI in schools and universities, including tutoring, assessment and policy.',
    relatedPath: coursesPath, relatedLabel: 'Browse Hacker Courses' },
  { path: coursesPath, key: 'learn', title: 'Hacker Courses',
    description: 'Courses, lectures, textbooks and learning paths for AI, machine learning and LLMs, shared on Hacker News.' },
];

for (const {path, key, title, description, relatedPath, relatedLabel} of collections) {
  await page(path, title, () => `${key === 'edu' ? `<script>if (location.hash === '#learning') location.replace(${JSON.stringify(url(coursesPath+'/'))} + location.search);</script>` : ''}
    ${key === 'learn'
      ? `<section class="wrap courses-intro"><h1>${title}</h1><p>${description}</p></section>`
      : pageHero('Hacker News archive', title, description, link(relatedPath+'/', relatedLabel))}
    <section class="section${key === 'learn' ? ' courses-results' : ''}"><div class="wrap reading" data-collection="${key}">${collection}</div></section>
    <script src="${url('assets/signals.js')}"></script>`, description);
}
await page('articles', 'Articles', () => `
  ${pageHero('Resources', 'Articles', 'Writing on AI, learning and research from London AI School.')}
  <section class="section"><div class="wrap reading">
    <ul class="article-list" role="list">
      <li>${link(articlePath+'/', postTitle)}<p>${postSummary}</p></li>
      <li>${link(educationPath+'/', 'AI Education from Hacker News')}<p>A searchable archive of discussions about AI in schools and universities.</p></li>
    </ul>
  </div></section>`);
await page(articlePath, postTitle, () => `${pageHero('Research note · Evaluation', postTitle, postSummary)}<section class="section"><article class="wrap reading">${postBody}</article></section>`, postSummary);
await page('register', 'Register interest', register);
await page('contact', 'Contact', () => `${pageHero('Get in touch', 'Let’s start a conversation.', 'Interested in a pathway, mentoring or the school’s research direction?')}<section class="section"><div class="wrap reading"><h2>Contact London AI School</h2><div class="buttons"><a class="btn" data-event="contact_click" href="${email}">Email hi@londonai.school</a>${link('register/', 'Register interest', 'btn light')}</div></div></section>`);
await page('404','Page not found',()=>pageHero('404','A different starting point.','That page could not be found. Return to the school to choose a pathway.',link('','Back to the school','btn')));
// GitHub Pages serves a root 404.html; its assets use a build-time repository prefix.
const base = process.env.BASE_PATH || '/';
if(!base.startsWith('/') || !base.endsWith('/')) throw Error('BASE_PATH must start and end with /');
const missing = await readFile(new URL('404/index.html',out),'utf8');
await writeFile(new URL('404.html',out),missing.replaceAll('../',base));
await writeFile(new URL('.nojekyll',out),'');
for (const filename of ['CNAME', 'resources-data.json', 'favicon.svg', 'apple-touch-icon.png']) {
  await cp(new URL(filename, repo), new URL(filename, out));
}
for (const [oldPath, target, title] of [
  ['about.html', './about/', 'About London AI School'],
  ['resources.html', './resources/ai-education-hacker-news/', 'AI Education Signals from Hacker News'],
  ['posts/index.html', '../articles/', 'Articles'],
  [`posts/${postSlug}/index.html`, `../../${articlePath}/`, postTitle]
]) {
  const redirectPath = new URL(oldPath, out);
  await mkdir(new URL('.', redirectPath), { recursive: true });
  await writeFile(redirectPath, `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="description" content="${title}"><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0;url=${target}"><title>${title}</title></head><body><h1>${title}</h1><p><a href="${target}">Continue to the new page</a></p><script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script></body></html>`);
}
console.log('Built the static website in dist/');
