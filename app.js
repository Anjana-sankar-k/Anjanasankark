const FORM_ID = ""; // paste your Formspree form ID here
const gh = "https://github.com/Anjana-sankar-k/";
const app = n => `https://${n}.streamlit.app/`;
// 8x8 pixel icons: each number is one row
const px = {home:[0x7c,0x45,0x7d,0x45,0x7c,0x7c,0,0xfe], work:[0x38,0x28,0xff,0x81,0xe7,0x81,0x81,0xff],
folder:[0x70,0x88,0xff,0x81,0x81,0x81,0x81,0xff], star:[0x10,0x10,0x38,0xfe,0x7c,0x38,0x6c,0x82],
face:[0x3c,0x42,0xa5,0x81,0xa5,0x99,0x42,0x3c], mail:[0,0xff,0xc3,0xa5,0x99,0x81,0xff,0]};
const icon = (k, s=16) => `<svg width="${s}" height="${s}" viewBox="0 0 8 8" aria-hidden="true">${px[k].map((r,y)=>[...Array(8).keys()].map(x=>r>>(7-x)&1?`<rect x="${x}" y="${y}" width="1" height="1"/>`:"").join("")).join("")}</svg>`;
const ext = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const btn = (url, text, cls="") => `<a class="btn ${cls}" href="${url}">${text}</a>`;
const roleCards = list => `<div class="grid">${list.map(([t,d,u]) => `<article class="box"><h3>${t}</h3><p>${d}</p>${u?ext("https://"+u,u):""}</article>`).join("")}</div>`;

const work = [
["Coach, Major League Hacking","Helped organize and mentor at 15+ international hackathons.","mlh.com"],
["Community Manager, Zostel Kochi","Managed a growing backpacker community for two months, handling social media and on-site activities. The Kochi property has been around for 3+ years.","zostel.com"],
["Tech, Tessat","Helped build the software for Tessat’s initial product, a CanSat.","tessat.space"],
["Technical Writer and Marketing, Latelogic","Worked on SEO marketing for a product studio that has launched multiple products.","latelogic.com"],
["Ghost writing, Tell Me Why","I grew up reading these and ended up writing in the same book. Full circle moments, for real."],
["Tech, Sherx","Built prototypes for a growing finance-management product during its early testing days."]];
const community = [
["Women in Tech Lead, TinkerHub CUSAT CS","Led hackathons and activities such as open mics, creating space for women in tech to express themselves."],
["Content Head, IRES-SEDS CUSAT","Helped host SpaceUp three years in a row and led newsletters and social media content."],
["Content, Marketing and Community, Make-A-Ton","Led blogs and content for Instagram, LinkedIn and X; became lead organizer, hosting the hackathon end to end across multiple events."],
["Community, Code Sakhi","Supported women-in-tech activities."],
["Student Lead, IEDC CUSAT","Led startup-friendly activities and Founder Next Door, a hands-on program connecting founders with aspiring founders."],
["Curation, TEDx CUSAT","Handled curation and brought people together."]];
const projects = {
"Active ones":[["Krishi SahayI",app("krishisahayi")],["The Better Plan (NASA Global Nominee)",app("thebetterplan")],["Human vs AI Detector (only statistical methods)",gh+"human-ai"],["CFO Advisor",app("cfoadvisor")]],
"Research projects":[["Krishi Research (presented at SPELLL 2025)",gh+"krishi-research-"],["SciVis 26",app("scivis26")],["Smarter, Smaller, Fairer",gh+"smarter_smaller_fairer"]],
"Random":["YAPMA","PixelPal","HMO","prophecy.exe"].map(n=>[n,gh+n])};
const quests = [
["Writing",ext("https://medium.com/@anjanasankar50","Read my Medium")],
["Reading",ext("https://sturdy-tarn-d7e.notion.site/Anjana-s-curated-list-of-book-recs-3fccb1b52b6980748198f82ce25f69f4?pvs=73","My curated book recs")],
["Hosting","Hosted multiple events as an active community builder."],
["Being a polyglot","Obsessed with learning languages. I can survive French, Chinese and Korean."],
["Travel","Community management at a hostel will do this to you, and soon enough you’ll be going to new places."],
["Tarot","Picked it up as a random hobby, then ended up reading for way too many people."],
["Dancing","Been dancing ever since I can remember; trained in Bharatanatyam + Mohiniyattam."]];

const pages = {
"/": () => `<div class="hero"><div><div class="label">Personal site / Anjana Sankar</div><h1>Hi, I am Anjana Sankar.</h1>
<p>A developer who loves marketing and coffee. In that order. Probably.</p><div class="row">${btn("/projects","Explore the work","primary")}${btn("/about","A little more about me")}</div></div>
<aside class="box signal"><p><b>Building useful things. Making people care. Learning in public.</b></p><p class="label">CURIOUS / RESTLESS / OPEN</p></aside></div>
<h2>Current interests</h2><p>Multidisciplinary research, NLP, AI experimentation and community-building.</p>
<div class="row">${btn("/work","Work &amp; community")}${btn("/sidequests","Sidequests")}${btn("/contact","Contact")}</div>`,
"/work": () => `<h1>Work</h1>${roleCards(work)}<h2>Community</h2>${roleCards(community)}`,
"/projects": () => `<h1>Projects</h1>` + Object.entries(projects).map(([g,l])=>`<h2>${g}</h2><div class="grid">${l.map(([n,u])=>`<div class="box"><h3>${icon("folder")}${ext(u,n)}</h3></div>`).join("")}</div>`).join(""),
"/sidequests": () => `<h1>Sidequests</h1><div class="grid">${quests.map(([t,d])=>`<section class="box"><h3>${icon("star")}${t}</h3><p>${d}</p></section>`).join("")}</div>`,
"/about": () => `<h1>Who I am when nobody’s watching.</h1>
<p>I recently watched <i>Spider-Man: Brand New Day</i> and saw a post about who we are if nobody remembered us. It got me thinking.</p>
<p>I won’t get too philosophical. (I’d probably make PowerPoints and spreadsheets for actionable insights.) I love building fun, impactful things that help me learn. Anything new and exciting and I’m like: <b>YES.</b></p>
<h2>Current interests</h2><p>Multidisciplinary research, NLP, AI, bringing people together for a cause, web development, okay-ish app development, and a little DevOps when I’m feeling brave.</p>
<p class="box">I will design a website only if I am held at gunpoint.</p>
<a class="btn primary" target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/1M5_lpryYcVeu5LoWuYkfmbkwRqFdijjx?usp=sharing">Download the profesh version</a>`,
"/contact": () => `<h1>Let’s make something worth remembering.</h1>
<p>Hit me up with an email if you can think of a good opportunity, collaboration, or project.</p>
<form><label>Your name<input name="name" required></label><label>Your email<input type="email" name="email" required></label>
<label>Message<textarea name="message" rows="5" required></textarea></label><button class="primary">Send a signal</button><p role="status"></p></form>`
};

const names = [["/","home","home"],["/work","work","work"],["/projects","projects","folder"],["/sidequests","sidequests","star"],["/about","about me","face"],["/contact","contact","mail"]];
const $ = s => document.querySelector(s);
function render() {
  const path = pages[location.pathname] ? location.pathname : "/";
  $("#main").innerHTML = pages[path]();
  $("#url").textContent = "http://anjanasankar.web" + path;
  $("#nav").innerHTML = names.map(([p,t,i])=>`<a href="${p}" ${p===path?'aria-current="page"':""}>${icon(i)}${t}</a>`).join("");
}
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="/"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); history.pushState(null,"",a.getAttribute("href")); render(); scrollTo(0,0); $("#main").focus({preventScroll:true});
});
document.addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, out = f.querySelector('[role="status"]');
  if (!FORM_ID) return out.textContent = "The form isn’t connected yet. Add FORM_ID in app.js.";
  out.textContent = "Sending…";
  try {
    const r = await fetch(`https://formspree.io/f/${FORM_ID}`, {method:"POST", body:new FormData(f), headers:{Accept:"application/json"}});
    if (!r.ok) throw 0;
    f.reset(); out.textContent = "Signal sent. Thank you!";
  } catch { out.textContent = "That didn’t send. Please try again in a minute."; }
});
$("#back").onclick = () => history.back();
addEventListener("popstate", render);
render();
