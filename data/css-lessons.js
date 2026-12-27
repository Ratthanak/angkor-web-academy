/**
 * Complete CSS Curriculum (75 Lessons across 3 Parts)
 * Angkor Web Academy
 */
(function () {
  const B = window.KWDA_LessonBuilder;

  const part1 = [
    {
      title: 'CSS Home',
      khTitle: 'ទំព័រដើម CSS',
      icon: '🎨',
      intro: 'CSS (Cascading Style Sheets) គឺជាភាសាសម្រាប់តុបតែងរូបរាង ពណ៌ ទំហំអក្សរ និងប្លង់ (Layout) នៃគេហទំព័រ HTML។ បើ HTML ប្រៀបដូចជាគ្រោងផ្ទះ CSS គឺជាការលាបពណ៌ និងតុបតែងខាងក្នុងផ្ទះឱ្យស្រស់ស្អាត។',
      syntax: 'h1 {\n  color: #2563eb;\n  font-size: 28px;\n}',
      basicCode: {
        html: '<h1>ស្វាគមន៍មកកាន់ CSS3</h1>\n<p>CSS ជួយឱ្យគេហទំព័រមានសោភ័ណភាពខ្ពស់។</p>',
        css: 'body { background: #f8fafc; font-family: sans-serif; padding: 16px; }\nh1 { color: #7c3aed; }\np { color: #334155; font-size: 16px; }',
        js: ''
      }
    },
    { title: 'CSS Introduction', khTitle: 'សេចក្តីផ្តើម CSS', icon: '📖', syntax: 'selector { property: value; }' },
    {
      title: 'CSS Syntax',
      khTitle: 'រចនាសម្ព័ន្ធសរសេរ CSS Syntax',
      icon: '📝',
      syntax: 'p {\n  color: red;\n  text-align: center;\n}',
      basicCode: {
        html: '<p>អត្ថបទនេះត្រូវបានតុបតែងដោយ CSS Syntax</p>',
        css: 'p {\n  color: #2563eb;\n  text-align: center;\n  font-weight: bold;\n}',
        js: ''
      }
    },
    {
      title: 'CSS Selectors',
      khTitle: 'ការជ្រើសរើសធាតុ CSS Selectors',
      icon: '🎯',
      syntax: '/* Element, Class (.), ID (#) */\np { }\n.card { }\n#header { }',
      basicCode: {
        html: '<h2 id="title">ID Selector</h2>\n<p class="highlight">Class Selector</p>\n<p>Element Selector</p>',
        css: '#title { color: #7c3aed; }\n.highlight { background: #fef08a; padding: 6px; }\np { font-family: sans-serif; }',
        js: ''
      }
    },
    { title: 'CSS How To', khTitle: 'វិធីភ្ជាប់ CSS ៣ របៀប', icon: '🔌', syntax: 'External (<link>), Internal (<style>), Inline (style="...")' },
    { title: 'CSS Comments', khTitle: 'មតិយោបល់ CSS Comments', icon: '💬', syntax: '/* នេះជា Comment ក្នុង CSS */' },
    { title: 'CSS Colors', khTitle: 'ពណ៌ក្នុង CSS (HEX, RGB, HSL)', icon: '🌈', syntax: 'color: #2563eb; background: rgba(16, 185, 129, 0.2);' },
    { title: 'CSS Backgrounds', khTitle: 'ផ្ទៃខាងក្រោយ Backgrounds', icon: '🖼️', syntax: 'background-color: #eff6ff;\nbackground-image: linear-gradient(135deg, #2563eb, #7c3aed);' },
    { title: 'CSS Borders', khTitle: 'ស៊ុម Borders', icon: '🔲', syntax: 'border: 2px solid #2563eb;\nborder-radius: 10px;' },
    { title: 'CSS Margins', khTitle: 'គម្លាតខាងក្រៅ Margins', icon: '↔️', syntax: 'margin: 20px auto;' },
    { title: 'CSS Padding', khTitle: 'គម្លាតខាងក្នុង Padding', icon: '📦', syntax: 'padding: 16px 24px;' },
    { title: 'CSS Height and Width', khTitle: 'កម្ពស់ និងទទឹង', icon: '📏', syntax: 'width: 100%; max-width: 600px; height: 150px;' },
    {
      title: 'CSS Box Model',
      khTitle: 'គំរូប្រអប់ CSS Box Model',
      icon: '📐',
      syntax: '/* Content + Padding + Border + Margin */\n.box {\n  width: 240px;\n  padding: 20px;\n  border: 4px solid #2563eb;\n  margin: 15px;\n}',
      basicCode: {
        html: '<div class="box-demo">ប្រអប់ Box Model</div>',
        css: '.box-demo {\n  width: 220px;\n  padding: 20px;\n  border: 5px solid #2563eb;\n  margin: 20px auto;\n  background: #eff6ff;\n  text-align: center;\n}',
        js: ''
      }
    },
    { title: 'CSS Outline', khTitle: 'ខ្សែបន្ទាត់ខាងក្រៅ Outline', icon: '⭕', syntax: 'outline: 3px dashed #7c3aed; outline-offset: 4px;' },
    { title: 'CSS Text', khTitle: 'ការតុបតែងអក្សរ Text', icon: '🔤', syntax: 'text-align: center; text-decoration: none; line-height: 1.8;' },
    { title: 'CSS Fonts', khTitle: 'ពុម្ពអក្សរ Fonts', icon: '✒️', syntax: 'font-family: "Noto Sans Khmer", sans-serif; font-size: 18px;' },
    { title: 'CSS Icons', khTitle: 'រូបតំណាង Icons', icon: '⭐', syntax: '<i class="icon">★</i>' },
    { title: 'CSS Links', khTitle: 'ការតុបតែងតំណភ្ជាប់ Links', icon: '🔗', syntax: 'a:hover { color: #10b981; text-decoration: underline; }' },
    { title: 'CSS Lists', khTitle: 'ការតុបតែងបញ្ជី Lists', icon: '📋', syntax: 'ul { list-style-type: square; }' },
    { title: 'CSS Tables', khTitle: 'ការតុបតែងតារាង Tables', icon: '📊', syntax: 'table { border-collapse: collapse; width: 100%; }' },
    { title: 'CSS Display', khTitle: 'ការបង្ហាញ Display (block, inline, none)', icon: '👁️', syntax: 'display: flex; /* ឬ block, inline-block, none */' },
    { title: 'CSS Max-width', khTitle: 'ទទឹងអតិបរមា Max-width', icon: '📐', syntax: 'max-width: 1200px; margin: auto;' },
    { title: 'CSS Position', khTitle: 'ទីតាំងធាតុ CSS Position', icon: '📍', syntax: 'position: relative | absolute | fixed | sticky;' },
    { title: 'CSS Z-index', khTitle: 'លំដាប់ជាន់លើគ្នា Z-index', icon: '🗂️', syntax: 'position: relative; z-index: 10;' },
    { title: 'CSS Overflow', khTitle: 'ការគ្រប់គ្រងខ្លឹមសារលើស Overflow', icon: '📜', syntax: 'overflow: auto; max-height: 200px;' },
    { title: 'CSS Float', khTitle: 'ការបណ្ដែតធាតុ Float', icon: '🎈', syntax: 'float: left; clear: both;' },
    { title: 'CSS Inline-block', khTitle: 'ការប្រើ Inline-block', icon: '🧱', syntax: 'display: inline-block; width: 120px;' },
    { title: 'CSS Align', khTitle: 'ការតម្រឹមធាតុ Align', icon: '⚖️', syntax: 'margin: 0 auto; text-align: center;' },
    { title: 'CSS Combinators', khTitle: 'ឧបករណ៍ភ្ជាប់ Combinators', icon: '🔗', syntax: 'div > p { }  div + p { }' },
    { title: 'CSS Pseudo-classes', khTitle: 'ស្ថានភាព Pseudo-classes (:hover, :focus)', icon: '✨', syntax: 'button:hover { background: #1d4ed8; }' },
    { title: 'CSS Pseudo-elements', khTitle: 'ធាតុបន្ថែម Pseudo-elements (::before, ::after)', icon: '🎭', syntax: 'p::first-letter { font-size: 200%; }' },
    { title: 'CSS Opacity', khTitle: 'ភាពថ្លា Opacity', icon: '🌫️', syntax: 'opacity: 0.75;' },
    { title: 'CSS Navigation Bar', khTitle: 'របារម៉ឺនុយ Navigation Bar', icon: '🧭', syntax: 'nav ul { display: flex; list-style: none; gap: 16px; }' },
    { title: 'CSS Dropdowns', khTitle: 'ម៉ឺនុយទម្លាក់ចុះ Dropdowns', icon: '🔽', syntax: '.dropdown:hover .dropdown-menu { display: block; }' },
    { title: 'CSS Image Gallery', khTitle: 'វិចិត្រសាលរូបភាព Image Gallery', icon: '🖼️', syntax: '.gallery { display: grid; grid-template-columns: repeat(3, 1fr); }' },
    { title: 'CSS Image Sprites', khTitle: 'បច្ចេកទេស Image Sprites', icon: '🎞️', syntax: 'background: url(sprite.png) -40px 0;' },
    { title: 'CSS Attribute Selectors', khTitle: 'ការជ្រើសរើសតាម Attribute', icon: '🏷️', syntax: 'input[type="text"] { border: 1px solid #2563eb; }' },
    { title: 'CSS Forms', khTitle: 'ការតុបតែង Form ឱ្យស្អាត', icon: '📝', syntax: 'input, select { width: 100%; padding: 10px; border-radius: 6px; }' },
    { title: 'CSS Counters', khTitle: 'ការរាប់លេខស្វ័យប្រវត្តិ Counters', icon: '🔢', syntax: 'counter-reset: section; counter-increment: section;' },
    { title: 'CSS Website Layout', khTitle: 'រចនាប្លង់គេហទំព័រពេញលេញ', icon: '🏗️', syntax: 'header, nav, main, footer' }
  ];

  const part2 = [
    { title: 'CSS Units', khTitle: 'ខ្នាតរង្វាស់ CSS (px, %, em, rem, vw, vh)', icon: '📏', level: 'Intermediate', syntax: 'font-size: 1.25rem; width: 80vw;' },
    { title: 'CSS Specificity', khTitle: 'អាទិភាពនៃ Selectors (Specificity)', icon: '⚖️', level: 'Intermediate', syntax: 'Inline (1000) > ID (100) > Class (10) > Element (1)' },
    { title: 'CSS !important', khTitle: 'ការប្រើប្រាស់ !important', icon: '❗', level: 'Intermediate', syntax: 'color: red !important;' },
    { title: 'CSS Math Functions', khTitle: 'អនុគមន៍គណិតវិទ្យា (calc, min, max, clamp)', icon: '🧮', level: 'Intermediate', syntax: 'width: calc(100% - 40px);' },
    { title: 'CSS Variables', khTitle: 'អថេរក្នុង CSS (--var)', icon: '📦', level: 'Intermediate', syntax: ':root { --primary: #2563eb; }\nh1 { color: var(--primary); }' },
    { title: 'CSS Box Sizing', khTitle: 'ការកំណត់ Box Sizing', icon: '📦', level: 'Intermediate', syntax: '* { box-sizing: border-box; }' },
    {
      title: 'CSS Media Queries',
      khTitle: 'ការកំណត់ Responsive តាមអេក្រង់',
      icon: '📱',
      level: 'Intermediate',
      syntax: '@media (max-width: 768px) {\n  .grid { grid-template-columns: 1fr; }\n}'
    },
    { title: 'CSS Responsive Design', khTitle: 'ការរចនាគេហទំព័រ Responsive', icon: '💻', level: 'Intermediate', syntax: 'Fluid grids + Flexible images + Media queries' },
    {
      title: 'CSS Flexbox',
      khTitle: 'ប្រព័ន្ធតម្រឹម Flexbox',
      icon: '🧲',
      level: 'Intermediate',
      syntax: '.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}',
      basicCode: {
        html: '<div class="flex-box">\n  <div class="item">ប្រអប់ ១</div>\n  <div class="item">ប្រអប់ ២</div>\n  <div class="item">ប្រអប់ ៣</div>\n</div>',
        css: '.flex-box { display: flex; gap: 12px; justify-content: space-around; padding: 16px; background: #eff6ff; border-radius: 10px; }\n.item { background: #2563eb; color: white; padding: 16px 24px; border-radius: 8px; font-weight: bold; }',
        js: ''
      }
    },
    {
      title: 'CSS Grid',
      khTitle: 'ប្រព័ន្ធក្រឡាចត្រង្គ CSS Grid',
      icon: '🪟',
      level: 'Intermediate',
      syntax: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}',
      basicCode: {
        html: '<div class="grid-demo">\n  <div>1</div><div>2</div><div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>',
        css: '.grid-demo { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.grid-demo div { background: #7c3aed; color: white; padding: 20px; text-align: center; border-radius: 8px; font-weight: bold; }',
        js: ''
      }
    },
    { title: 'CSS Transitions', khTitle: 'ចលនាផ្លាស់ប្តូររលូន Transitions', icon: '🎞️', level: 'Intermediate', syntax: 'transition: all 0.3s ease;' },
    {
      title: 'CSS Animations',
      khTitle: 'ចលនាមានជីវិត CSS Animations',
      icon: '🎬',
      level: 'Advanced',
      syntax: '@keyframes bounce {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-12px); }\n}',
      basicCode: {
        html: '<div class="ball">🚀</div>',
        css: '@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }\n.ball { font-size: 40px; display: inline-block; animation: float 1.5s infinite ease-in-out; padding: 20px; }',
        js: ''
      }
    },
    { title: 'CSS Transform', khTitle: 'ការបម្លែងទ្រង់ទ្រាយ Transform', icon: '🔄', level: 'Intermediate', syntax: 'transform: scale(1.05) rotate(3deg);' },
    { title: 'CSS 2D Transforms', khTitle: 'ការបម្លែង 2D (translate, rotate, scale)', icon: '📐', level: 'Intermediate', syntax: 'transform: translate(20px, 10px);' },
    { title: 'CSS 3D Transforms', khTitle: 'ការបម្លែង 3D (rotateX, rotateY, perspective)', icon: '🧊', level: 'Advanced', syntax: 'transform: perspective(600px) rotateY(25deg);' },
    { title: 'CSS Shadows', khTitle: 'ស្រមោល Text និង Box Shadow', icon: '🌑', level: 'Intermediate', syntax: 'box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);' },
    { title: 'CSS Gradients', khTitle: 'ពណ៌ជម្រាល Gradients', icon: '🌅', level: 'Intermediate', syntax: 'background: linear-gradient(135deg, #2563eb, #10b981);' },
    { title: 'CSS Filters', khTitle: 'តម្រងរូបភាព Filters (blur, brightness)', icon: '📷', level: 'Intermediate', syntax: 'filter: brightness(1.1) contrast(1.05);' },
    { title: 'CSS Object-fit', khTitle: 'ការតម្រឹមរូបភាព Object-fit', icon: '🖼️', level: 'Intermediate', syntax: 'img { width: 100%; height: 200px; object-fit: cover; }' },
    { title: 'CSS Object-position', khTitle: 'ទីតាំងរូបភាព Object-position', icon: '🎯', level: 'Intermediate', syntax: 'object-position: center top;' },
    { title: 'CSS Clip-path', khTitle: 'ការកាត់រាងធាតុ Clip-path', icon: '✂️', level: 'Advanced', syntax: 'clip-path: polygon(50% 0%, 100% 100%, 0% 100%);' },
    { title: 'CSS Masking', khTitle: 'បច្ចេកទេស CSS Masking', icon: '🎭', level: 'Advanced', syntax: 'mask-image: linear-gradient(to bottom, black, transparent);' },
    { title: 'CSS Multiple Columns', khTitle: 'អត្ថបទច្រើនជួរ Multiple Columns', icon: '📰', level: 'Intermediate', syntax: 'column-count: 3; column-gap: 24px;' },
    { title: 'CSS Pagination', khTitle: 'ប៊ូតុងប្តូរទំព័រ Pagination', icon: '📄', level: 'Intermediate', syntax: '.pagination a.active { background: #2563eb; color: white; }' },
    { title: 'CSS Tooltips', khTitle: 'ប្រអប់ព័ត៌មានលេចឡើង Tooltips', icon: '💬', level: 'Intermediate', syntax: '.tooltip:hover .tooltiptext { visibility: visible; }' },
    { title: 'CSS Scrollbars', khTitle: 'ការតុបតែង Scrollbar', icon: '🖱️', level: 'Advanced', syntax: '::-webkit-scrollbar { width: 8px; }' },
    { title: 'CSS Scroll Snap', khTitle: 'ការរមូរជាប់ទីតាំង Scroll Snap', icon: '🧲', level: 'Advanced', syntax: 'scroll-snap-type: x mandatory; scroll-snap-align: start;' },
    { title: 'CSS Custom Properties', khTitle: 'Custom Properties កម្រិតខ្ពស់', icon: '⚙️', level: 'Advanced', syntax: '--card-radius: 16px;' },
    { title: 'CSS Dark Mode', khTitle: 'ការបង្កើតមុខងារ Dark Mode', icon: '🌙', level: 'Advanced', syntax: '[data-theme="dark"] { --bg: #0f172a; --text: #f8fafc; }' }
  ];

  const part3 = [
    { title: 'CSS Exercises', khTitle: 'លំហាត់អនុវត្ត CSS សរុប', icon: '🏋️', level: 'Intermediate', syntax: 'អនុវត្ត Flexbox, Grid, និង Box Model' },
    { title: 'CSS Quiz', khTitle: 'តេស្តវាស់ស្ទង់ចំណេះដឹង CSS', icon: '✅', level: 'Intermediate', syntax: 'សំណួរត្រួតពិនិត្យចំណេះដឹង CSS3' },
    { title: 'CSS Examples', khTitle: 'កម្រងឧទាហរណ៍ CSS ស្អាតៗ', icon: '📚', level: 'Intermediate', syntax: 'Buttons, Cards, Navbars, និង Grids' },
    { title: 'CSS References', khTitle: 'ឯកសារយោង CSS Properties', icon: '📖', level: 'Intermediate', syntax: 'បញ្ជី Properties សំខាន់ៗក្នុង CSS3' },
    { title: 'CSS Mini Project', khTitle: 'គម្រោងខ្នាតតូច CSS', icon: '🛠️', level: 'Advanced', syntax: 'រចនា Product Card និង Responsive Navigation Bar' },
    { title: 'CSS Final Project', khTitle: 'គម្រោងបញ្ចប់វគ្គ CSS', icon: '🏆', level: 'Advanced', syntax: 'រចនា Responsive School Website ពេញលេញ' }
  ];

  const groups = [
    { part: 'Part I: CSS Fundamentals', items: part1 },
    { part: 'Part II: CSS Advanced', items: part2 },
    { part: 'Part III: CSS Practice & Assessment', items: part3 }
  ];

  const lessons = [];
  let num = 1;
  groups.forEach((g) => {
    g.items.forEach((item) => {
      lessons.push(B.build('css', g.part, num++, item));
    });
  });

  window.KWDA_CSS_LESSONS = lessons;
})();
