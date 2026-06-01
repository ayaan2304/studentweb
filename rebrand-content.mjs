import fs from "node:fs/promises";

const filePath = "index.html";
let html = await fs.readFile(filePath, "utf8");

const replacements = [
  ["<title>Concept IT Company</title>", "<title>Premium Student Services</title>"],
  ["Testing<br/>the software", "Building Premium<br/>Academic Projects"],
  [
    'for<span class="text-span-9"> </span>your<span class="text-span-10"> </span><span class="text-span-11">business</span>',
    'for<span class="text-span-9"> </span>modern<span class="text-span-10"> </span><span class="text-span-11">students</span>',
  ],
  ['<div class="text-block-2">Services</div>', '<div class="text-block-2">Explore Services</div>'],
  ["<h3 class=\"heading-4\">About</h3>", "<h3 class=\"heading-4\">WHO I AM</h3>"],
  ["<h2 class=\"heading-5\">Next-Gen</h2>", "<h2 class=\"heading-5\">Creative Developer</h2>"],
  [
    '<h2 class="heading-6">Tech <span class="text-span-2">Titans</span></h2>',
    '<h2 class="heading-6">&amp; Student <span class="text-span-2">Specialist</span></h2>',
  ],
  [
    "COMPIT is committed to providing the best quality services to their clients, and their dedication to their work has made them a leading provider of IT services in the region. Whether it&#x27;s testing, auditing, technical support or consulting, TestiQA has the expertise to help clients achieve their technology goals and improve the overall efficiency of their business.",
    "I build professional student solutions blending modern design, development, and innovation. From research papers and technical reports to full stack, UI/UX, portfolio, and AI/ML projects, every delivery is crafted for premium quality and smooth experience.",
  ],
  ["<h2 class=\"heading-3\">Services</h2>", "<h2 class=\"heading-3\">Student Services</h2>"],
  ["<div class=\"h-appl\">Testing</div>", "<div class=\"h-appl\">Research Papers</div>"],
  ["Assess software performance and security", "IEEE-style papers with citations and clean structure"],
  ["<div class=\"h-appl\">Audit</div>", "<div class=\"h-appl\">Major Projects</div>"],
  ["Comprehensive review of processes for compliance", "Final-year systems with modern tech and documentation"],
  ["<div class=\"h-appl\">Support</div>", "<div class=\"h-appl\">Portfolio Websites</div>"],
  ["Technical assistance for product maintenance", "Cinematic personal sites with responsive premium UI/UX"],
  ["<div class=\"h-appl\">consulting</div>", "<div class=\"h-appl\">AI/ML Projects</div>"],
  ["Expert advice to improve processes and operations", "Model-driven projects with deployment-ready guidance"],
  ["<h2 class=\"heading-5-copy\">News</h2>", "<h2 class=\"heading-5-copy\">Selected Work</h2>"],
  [
    "The latest robots and technologies of the future: all technology news for 2021 in one issue!",
    "AI Attendance Management System with face recognition and smart analytics.",
  ],
  [
    "The latest robots and technologies of the future: all technology news for 2021 in one issue!",
    "Modern Full Stack Platform with auth, dashboards, and API integrations.",
  ],
  ["12.02.2023", "Featured Project"],
  ["12.02.2023", "Case Study"],
  ["all events<br/>in the", "featured work<br/>for"],
  ['comp<span class="text-span-3">IT</span>', 'student<span class="text-span-3">x</span>'],
  [
    'Our team is ready for <span class="text-span-6">anything</span>',
    'Start your next <span class="text-span-6">project</span>',
  ],
  [
    "Leave contacts to discuss the project and terms of cooperation or contact us",
    "Need a professional project, report, website, or AI solution? Let&#x27;s build a premium result together.",
  ],
  ["<h2 class=\"heading-10\">Your contacts</h2>", "<h2 class=\"heading-10\">LET&#x27;S CONNECT</h2>"],
  ["testemailforconcept.@mail.ru", "yourbrand.projects@mail.com"],
  [
    "There are many variations of passages of Lorem Ipsum available, but the majority",
    "Building premium academic projects and digital experiences for modern students.",
  ],
  ["© 2023. All rights reserved", "© 2026 Your Brand Name - All Rights Reserved."],
];

for (const [from, to] of replacements) {
  html = html.replace(from, to);
}

html = html.replace(
  /<p class="paragraph">[\s\S]*?<\/p>/,
  '<p class="paragraph">Research Papers<br/>Major Projects<br/>Minor Projects<br/>Assignments<br/>Web Development<br/>Portfolio Websites<br/>UI/UX Design<br/>AI/ML Projects</p>',
);

await fs.writeFile(filePath, html, "utf8");
console.log("Rebranding text replacements applied.");
