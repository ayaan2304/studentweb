import fs from "node:fs/promises";

const file = "index.html";
let html = await fs.readFile(file, "utf8");

const directReplacements = [
  [
    "<h1 class=\"h1\">Building Premium<br/>Academic Projects</h1>",
    "<h1 class=\"h1\"></h1>",
  ],
  ["<div class=\"text-block-2\">Explore Services</div>", "<div class=\"text-block-2\">Explore Services</div>"],
  [">Blog<", ">Projects<"],
  ["Research Papers<br/>Major Projects<br/>Minor Projects<br/>Assignments<br/>Web Development<br/>Portfolio Websites<br/>UI/UX Design<br/>AI/ML Projects", "Research Papers<br/>Reports<br/>Major &amp; Minor Projects<br/>Assignments<br/>Website Designing<br/>Portfolio &amp; Resume<br/>UI/UX Design<br/>AI/ML Projects"],
  [
    "AI Attendance Management System with face recognition and smart analytics.",
    "Portfolio Website Development with modern animations, premium UI/UX, and responsive experiences.",
  ],
  ["Featured Project", "Portfolio Project"],
  ["Case Study", "Live Project"],
  [
    "Modern Full Stack Platform with auth, dashboards, and API integrations.",
    "Modern Full Stack Application with authentication, dashboards, and API integration.",
  ],
];

for (const [from, to] of directReplacements) {
  html = html.split(from).join(to);
}

// Anchor fixes for smooth section navigation.
html = html
  .replace(/href="#" class="services-link w-inline-block"/g, 'href="#Serv-Sec" class="services-link w-inline-block"')
  .replace(/href="#" class="get-button w-inline-block"/g, 'href="#Cont-Sec" class="get-button w-inline-block"')
  .replace(/href="#" class="get-button nav-mob-vers w-inline-block"/g, 'href="#Cont-Sec" class="get-button nav-mob-vers w-inline-block"')
  .replace(/href="#" class="contact-block-link w-inline-block"/g, 'href="#Cont-Sec" class="contact-block-link w-inline-block"')
  .replace(/href="#" class="footer-link">Home/g, 'href="#Main-Sec" class="footer-link">Home')
  .replace(/href="#" class="footer-link">Services/g, 'href="#Serv-Sec" class="footer-link">Services')
  .replace(/href="#" class="footer-link">About/g, 'href="#About-Sec" class="footer-link">About')
  .replace(/href="#" class="footer-link">Projects/g, 'href="#News-Sec" class="footer-link">Projects')
  .replace(/href="#" class="footer-link">Contact/g, 'href="#Cont-Sec" class="footer-link">Contact');

// Replace service card labels.
html = html
  .replace('<div class="h-appl">Research Papers</div>', '<div class="h-appl">Research Papers</div>')
  .replace(
    '<div class="text-appl">IEEE-style papers with citations and clean structure</div>',
    '<div class="text-appl">IEEE-style research papers with citations and clean formatting</div>',
  )
  .replace('<div class="h-appl">Major Projects</div>', '<div class="h-appl">Major &amp; Minor Projects</div>')
  .replace(
    '<div class="text-appl">Final-year systems with modern tech and documentation</div>',
    '<div class="text-appl">Advanced and mini projects with modern implementation support</div>',
  )
  .replace('<div class="h-appl">Portfolio Websites</div>', '<div class="h-appl">Portfolio &amp; Resume</div>')
  .replace(
    '<div class="text-appl">Cinematic personal sites with responsive premium UI/UX</div>',
    '<div class="text-appl">Portfolio and resume experiences with premium responsive UI</div>',
  )
  .replace('<div class="h-appl">AI/ML Projects</div>', '<div class="h-appl">Reports</div>')
  .replace(
    '<div class="text-appl">Model-driven projects with deployment-ready guidance</div>',
    '<div class="text-appl">Professional technical reports with structured formatting and clarity</div>',
  );

// Add checkbox services block before submit area.
html = html.replace(
  '<div data-w-id="90b34c64-f63d-0333-5d7a-d3a5eac4a4e4" class="div-block-39">',
  `<div class="form-div-block services-check-wrap"><label class="field-label">Select required services</label><div class="services-check-grid"><label class="services-check-item"><input type="checkbox" name="service-report" class="services-check-input"/><span>Report</span></label><label class="services-check-item"><input type="checkbox" name="service-research-paper" class="services-check-input"/><span>Research Paper</span></label><label class="services-check-item"><input type="checkbox" name="service-minor-project" class="services-check-input"/><span>Minor Project</span></label><label class="services-check-item"><input type="checkbox" name="service-major-project" class="services-check-input"/><span>Major Project</span></label><label class="services-check-item"><input type="checkbox" name="service-assignments" class="services-check-input"/><span>Assignments</span></label><label class="services-check-item"><input type="checkbox" name="service-website-designing" class="services-check-input"/><span>Website Designing</span></label></div><div style="width:0%" class="div-block-61"></div></div><div data-w-id="90b34c64-f63d-0333-5d7a-d3a5eac4a4e4" class="div-block-39">`,
);

// Remove footer contact details except email and remove newsletter block.
const footerStart = '<div class="contacts-block-footer"><h4 class="heading-h4 dop-numb">Contact</h4>';
const footerEnd = '<div class="all-rights-block-footer">';
const startIdx = html.indexOf(footerStart);
const endIdx = html.indexOf(footerEnd);
if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
  const replacement =
    '<div class="contacts-block-footer"><h4 class="heading-h4 dop-numb">Contact</h4><div class="div-block-42"><div class="text-block-15">E-mail</div><div class="text-block-14">yourbrand.projects@mail.com</div></div></div></div>' +
    footerEnd;
  html = html.slice(0, startIdx) + replacement + html.slice(endIdx + footerEnd.length);
}
html = html
  .replaceAll("09:00-21:00", "")
  .replaceAll("Sat-Sun", "")
  .replaceAll("10:00-18:00", "")
  .replaceAll("Phone", "")
  .replaceAll("Location", "")
  .replaceAll("Subscribe to news", "");

// Remove N.JEY powered credit.
html = html.replace(
  /<div class="text-block-18">POWERED BY:[\s\S]*?<\/div>/,
  "",
);

// Remove services Learn More buttons visually while preserving card size.
html = html.replace(/\.services-section \.lm-block,[\s\S]*?\.w-webflow-badge\{display:none!important;visibility:hidden!important;opacity:0!important;\}\s*/g, "");
const extraStyle = `
.services-section .lm-block,
.services-section .buttton-appl{display:none!important;}
.services-check-wrap{margin-top:16px;}
.services-check-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 18px;margin-top:10px;}
.services-check-item{display:flex;align-items:center;gap:10px;color:#303a41;font-size:14px;line-height:1.2;cursor:pointer;opacity:.9;transition:opacity .25s ease,transform .25s ease;}
.services-check-item:hover{opacity:1;transform:translateX(2px);}
.services-check-input{width:14px;height:14px;accent-color:#303a41;cursor:pointer;}
@media (max-width:767px){.services-check-grid{grid-template-columns:1fr;gap:8px;}}
.w-webflow-badge{display:none!important;visibility:hidden!important;opacity:0!important;}
`;
html = html.replace("</style></head>", `${extraStyle}</style></head>`);

// Add third project card for AI/ML project after second project.
html = html.replace(
  '</div><div class="link-an-all-event">',
  '<div data-w-id="03930714-f902-7d6c-61c0-6125bdf62cbf" class="new-event"><img src="./public/cdn.prod.website-files.com/63fa2e76284d8730b50d277a/63fdb99e9e3d344fecad8592_Rectangle 10660 (1).png" loading="lazy" alt="" class="image-9"/><div data-w-id="03930714-f902-7d6c-61c0-6125bdf62cc1" class="div-block-53"><img src="./public/cdn.prod.website-files.com/63fa2e76284d8730b50d277a/64043aae19731c29ecbd7bb2_Frame (21).svg" loading="lazy" alt="" class="image-10"/></div><div class="text-block-9">AI/ML Projects with datasets, trained models, and deployment-ready workflows.</div><div class="text-block-10">AI/ML Project</div></div></div><div class="link-an-all-event">',
);

// Keep typed text aligned with hero.
html = html.replace('strings: ["Testing the software"]', 'strings: ["Turning Student Ideas"]');

// Smooth anchor scrolling + project card links + badge cleanup.
const addonScript = `
<script>
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
const cards = document.querySelectorAll(".news-all-events-block .new-event");
const links = ["https://portfolioo-eight-pi.vercel.app/","https://miniprog-frontend.vercel.app/",""];
cards.forEach((card, i) => {
  card.style.cursor = links[i] ? "pointer" : "default";
  card.addEventListener("click", () => {
    if (!links[i]) return;
    window.open(links[i], "_blank", "noopener,noreferrer");
  });
});
document.querySelectorAll(".w-webflow-badge").forEach((n) => n.remove());
</script>`;
html = html.replace(/<script>\s*document\.querySelectorAll\('a\[href\^="#"\]'\)[\s\S]*?document\.querySelectorAll\("\.w-webflow-badge"\)\.forEach\(\(n\) => n\.remove\(\)\);\s*<\/script>/g, "");
html = html.replace("</body></html>", `${addonScript}</body></html>`);

await fs.writeFile(file, html, "utf8");
console.log("Requested modifications applied.");
