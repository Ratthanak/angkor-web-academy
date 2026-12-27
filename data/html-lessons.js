/**
 * Complete HTML Curriculum (63 Lessons across 5 Parts)
 * Angkor Web Academy
 */
(function () {
  const B = window.KWDA_LessonBuilder;

  const part1 = [
    {
      title: 'HTML Home',
      khTitle: 'ទំព័រដើម HTML',
      icon: '🏠',
      intro: 'HTML (HyperText Markup Language) គឺជាភាសាស្តង់ដារសម្រាប់បង្កើតរចនាសម្ព័ន្ធនៃគេហទំព័រទាំងអស់នៅលើអ៊ីនធឺណិត។ វាប្រៀបដូចជាគ្រោងឆ្អឹងនៃផ្ទះមួយដែលកំណត់ថាផ្នែកណាជាចំណងជើង កថាខណ្ឌ រូបភាព ឬតំណភ្ជាប់។',
      objectives: [
        'ស្គាល់អត្ថន័យ និងតួនាទីរបស់ HTML ក្នុងការបង្កើតគេហទំព័រ។',
        'យល់ដឹងពីរចនាសម្ព័ន្ធមូលដ្ឋាននៃឯកសារ HTML5។',
        'អាចសរសេរទំព័រ HTML ដំបូងរបស់ខ្លួន និងមើលលទ្ធផលក្នុង Browser។'
      ],
      explanation: 'នៅពេលអ្នកបើកគេហទំព័រណាមួយដូចជា Google, YouTube ឬ Facebook កម្មវិធី Browser (ដូចជា Chrome ឬ Edge) នឹងអានកូដ HTML (HyperText Markup Language) ដើម្បីបង្ហាញអត្ថបទ រូបភាព និងប៊ូតុងឱ្យអ្នកឃើញ។ HTML មិនមែនជាភាសា Programming ដែលមានលក្ខខណ្ឌគណនាទេ តែវាជា Markup Language ដែលប្រើ Tags (ស្លាក) ដើម្បីសម្គាល់ខ្លឹមសារ។',
      syntax: '<!DOCTYPE html>\n<html lang="km">\n<head>\n  <meta charset="UTF-8">\n  <title>ចំណងជើងទំព័រ</title>\n</head>\n<body>\n  <h1>សួស្តី HTML!</h1>\n</body>\n</html>',
      basicCode: {
        html: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>សួស្តីពិភពលោក!</h1>\n  <p>នេះជាទំព័រ HTML ដំបូងរបស់ខ្ញុំ។</p>\n</body>\n</html>',
        css: 'body { font-family: sans-serif; padding: 16px; }',
        js: ''
      },
      interCode: {
        html: '<header>\n  <h1>Angkor Web Academy</h1>\n  <p>រៀនបង្កើតគេហទំព័រដោយខ្លួនឯង</p>\n</header>\n<main>\n  <p>HTML គឺជាជំហានទី ១ នៃ Web Development។</p>\n</main>',
        css: 'header { background: #2563eb; color: white; padding: 16px; border-radius: 8px; }',
        js: ''
      },
      practCode: {
        html: '<div class="profile">\n  <h2>សួស្តី! ខ្ញុំឈ្មោះ សុខា</h2>\n  <p>ខ្ញុំជាសិស្សកំពុងរៀន HTML5 នៅថ្នាក់ទី ១២។</p>\n  <button onclick="alert(\'ស្វាគមន៍មកកាន់ HTML!\')">សួស្តី</button>\n</div>',
        css: '.profile { border: 2px solid #10b981; padding: 16px; border-radius: 12px; background: #ecfdf5; } button { background: #10b981; color: white; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }',
        js: ''
      },
      lineByLine: [
        '<!DOCTYPE html> ប្រាប់ Browser ថាឯកសារនេះប្រើស្តង់ដារ HTML5។',
        '<html> គឺជាធាតុមេ (Root Element) ដែលគ្របដណ្តប់ទំព័រទាំងមូល។',
        '<head> ផ្ទុកព័ត៌មានសម្ងាត់ ឬ Metadata ដូចជា Title និង Charset។',
        '<body> ផ្ទុកខ្លឹមសារទាំងអស់ដែលអ្នកប្រើប្រាស់មើលឃើញលើអេក្រង់។'
      ],
      expectedOutput: 'អេក្រង់នឹងបង្ហាញចំណងជើងធំ "សួស្តីពិភពលោក!" និងកថាខណ្ឌ "នេះជាទំព័រ HTML ដំបូងរបស់ខ្ញុំ។"។',
      commonMistakes: [
        { mistake: 'ភ្លេចសរសេរ <!DOCTYPE html> នៅបន្ទាត់ដំបូង។', fix: 'ត្រូវដាក់ <!DOCTYPE html> ជានិច្ច ដើម្បីឱ្យ Browser បង្ហាញតាមស្តង់ដារ HTML5។' },
        { mistake: 'សរសេរ Tag បើក <h1> តែភ្លេចបិទ </h1>។', fix: 'ពិនិត្យមើលឱ្យគ្រប់ Tag ដែលមានគូត្រូវមានសញ្ញា / នៅ Tag បិទ។' }
      ]
    },
    {
      title: 'HTML Introduction',
      khTitle: 'សេចក្តីផ្តើម HTML',
      icon: '📖',
      concept: 'HTML ត្រូវបានបង្កើតឡើងដោយលោក Tim Berners-Lee ក្នុងឆ្នាំ 1991។ វាប្រើ Element ដែលមាន Tag បើក និង Tag បិទ ដើម្បីប្រាប់ Browser ពីប្រភេទនៃខ្លឹមសារ។',
      syntax: '<tagname>ខ្លឹមសារនៅទីនេះ...</tagname>',
      basicCode: {
        html: '<h1>ស្វាគមន៍មកកាន់ HTML</h1>\n<p>HTML ងាយស្រួលរៀន និងសប្បាយអនុវត្ត។</p>',
        css: '',
        js: ''
      }
    },
    {
      title: 'HTML Editors',
      khTitle: 'កម្មវិធីសរសេរកូដ HTML',
      icon: '💻',
      concept: 'អ្នកអាចសរសេរកូដ HTML ដោយប្រើកម្មវិធីសាមញ្ញដូចជា Notepad ឬកម្មវិធីជំនាញដូចជា Visual Studio Code (VS Code)។ បន្ទាប់មករក្សាទុកជាកន្ទុយ .html ហើយបើកក្នុង Browser។',
      syntax: 'index.html  -->  បើកដោយ Chrome / Edge / Firefox',
      basicCode: {
        html: '<h2>បង្កើតឯកសារ index.html</h2>\n<p>ប្រើ VS Code ហើយដំឡើង Extension "Live Server" ដើម្បីមើលលទ្ធផលរហ័ស។</p>',
        css: 'h2 { color: #2563eb; }',
        js: ''
      }
    },
    {
      title: 'HTML Basic',
      khTitle: 'មូលដ្ឋានគ្រឹះ HTML',
      icon: '🧱',
      syntax: '<h1>Heading 1</h1>\n<p>Paragraph</p>\n<a href="https://example.com">Link</a>\n<img src="img.jpg" alt="រូបភាព">',
      basicCode: {
        html: '<h1>ចំណងជើងកម្រិត ១</h1>\n<h2>ចំណងជើងកម្រិត ២</h2>\n<p>នេះគឺជាកថាខណ្ឌមួយ។</p>\n<a href="#demo">នេះគឺជាតំណភ្ជាប់ (Link)</a>',
        css: '',
        js: ''
      }
    },
    {
      title: 'HTML Elements',
      khTitle: 'ធាតុរបស់ HTML',
      icon: '🧩',
      syntax: '<starttag>Content</endtag>\n<!-- ធាតុទទេ (Empty Element) -->\n<br>\n<hr>',
      basicCode: {
        html: '<p>បន្ទាត់ទី ១ <br> បន្ទាត់ទី ២ (ប្រើ &lt;br&gt; ដើម្បីចុះបន្ទាត់)</p>\n<hr>\n<p>បន្ទាត់ខាងលើគឺ &lt;hr&gt; សម្រាប់គូសបន្ទាត់ផ្ដេក។</p>',
        css: '',
        js: ''
      }
    },
    {
      title: 'HTML Attributes',
      khTitle: 'គុណលក្ខណៈ HTML Attributes',
      icon: '🏷️',
      syntax: '<tagname attribute="value">Content</tagname>',
      basicCode: {
        html: '<p title="ព័ត៌មានបន្ថែម">ដាក់ Mouse លើអក្សរនេះដើម្បីមើល Attribute "title"!</p>\n<a href="https://developer.mozilla.org" target="_blank">បើក MDN ក្នុង Tab ថ្មី</a>',
        css: 'p { cursor: help; color: #2563eb; }',
        js: ''
      }
    },
    {
      title: 'HTML Headings',
      khTitle: 'ចំណងជើង (h1 ដល់ h6)',
      icon: '🔤',
      syntax: '<h1>ធំជាងគេ</h1>\n<h2>...</h2>\n<h6>តូចជាងគេ</h6>',
      basicCode: {
        html: '<h1>Heading 1 (សំខាន់បំផុត)</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6</h6>',
        css: '',
        js: ''
      }
    },
    {
      title: 'HTML Paragraphs',
      khTitle: 'កថាខណ្ឌ HTML',
      icon: '¶',
      syntax: '<p>អត្ថបទកថាខណ្ឌទី ១</p>\n<pre>រក្សាទុកដកឃ្លា និងការចុះបន្ទាត់ដើម</pre>',
      basicCode: {
        html: '<p>កថាខណ្ឌទី ១៖ ការសរសេរអត្ថបទក្នុងគេហទំព័រ។</p>\n<p>កថាខណ្ឌទី ២៖ Browser នឹងបង្កើតគម្លាតដោយស្វ័យប្រវត្តិ។</p>\n<pre>\n  កំណាព្យខ្មែរ៖\n    រៀនកូដថ្ងៃនេះ\n    រុងរឿងថ្ងៃស្អែក\n</pre>',
        css: 'pre { background: #f1f5f9; padding: 10px; border-radius: 6px; }',
        js: ''
      }
    },
    {
      title: 'HTML Styles',
      khTitle: 'ការតុបតែង Styles',
      icon: '🎨',
      syntax: '<tagname style="property:value;">',
      basicCode: {
        html: '<h2 style="color: #2563eb; text-align: center;">អក្សរពណ៌ខៀវនៅកណ្តាល</h2>\n<p style="background-color: #fef3c7; padding: 10px; font-size: 18px;">ផ្ទៃខាងក្រោយពណ៌លឿង</p>',
        css: '',
        js: ''
      }
    },
    {
      title: 'HTML Formatting',
      khTitle: 'ទម្រង់អក្សរ Formatting',
      icon: '✍️',
      syntax: '<b>ដិត</b> <strong>សំខាន់</strong> <i>ទ្រេត</i> <em>សង្កត់ន័យ</em> <mark>គូសចំណាំ</mark>',
      basicCode: {
        html: '<p>នេះជាអក្សរ <b>Bold (ដិត)</b> និង <strong>Strong (សំខាន់)</strong>។</p>\n<p>នេះជាអក្សរ <i>Italic (ទ្រេត)</i> និង <mark>Highlighted (គូសពណ៌)</mark>។</p>\n<p>រូបមន្តទឹក៖ H<sub>2</sub>O និង 2<sup>3</sup> = 8</p>',
        css: '',
        js: ''
      }
    },
    { title: 'HTML Quotations', khTitle: 'ការដកស្រង់សម្តី', icon: '💬', syntax: '<blockquote cite="url">...</blockquote>\n<q>សម្តីខ្លី</q>' },
    { title: 'HTML Comments', khTitle: 'មតិយោបល់ក្នុងកូដ Comments', icon: '📝', syntax: '<!-- នេះជា Comment មិនបង្ហាញលើអេក្រង់ទេ -->' },
    { title: 'HTML Colors', khTitle: 'ពណ៌ក្នុង HTML', icon: '🌈', syntax: 'style="color: rgb(37,99,235); background: #eff6ff;"' },
    { title: 'HTML CSS', khTitle: 'ការភ្ជាប់ CSS ទៅ HTML', icon: '🖌️', syntax: '<link rel="stylesheet" href="style.css">' },
    {
      title: 'HTML Links',
      khTitle: 'តំណភ្ជាប់ Links',
      icon: '🔗',
      syntax: '<a href="url" target="_blank">អត្ថបទតំណភ្ជាប់</a>',
      basicCode: {
        html: '<a href="https://www.w3schools.com" target="_blank">ចូលទៅកាន់ W3Schools</a><br><br>\n<a href="mailto:teacher@school.edu.kh">ផ្ញើអ៊ីមែលទៅគ្រូ</a>',
        css: 'a { color: #2563eb; font-weight: bold; }',
        js: ''
      }
    },
    {
      title: 'HTML Images',
      khTitle: 'រូបភាពក្នុង HTML',
      icon: '🖼️',
      syntax: '<img src="path/image.jpg" alt="ការពិពណ៌នារូបភាព" width="300">',
      basicCode: {
        html: '<img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'260\' height=\'120\'><rect width=\'260\' height=\'120\' rx=\'12\' fill=\'%232563eb\'/><text x=\'50%\' y=\'55%\' fill=\'white\' font-size=\'18\' text-anchor=\'middle\' font-family=\'sans-serif\'>Angkor Web Academy</text></svg>" alt="គំរូរូបភាព SVG">',
        css: 'img { border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }',
        js: ''
      }
    },
    { title: 'HTML Favicon', khTitle: 'រូបតំណាងទំព័រ Favicon', icon: '⭐', syntax: '<link rel="icon" type="image/x-icon" href="favicon.ico">' },
    { title: 'HTML Page Title', khTitle: 'ចំណងជើងទំព័រ Page Title', icon: '🏷️', syntax: '<title>Angkor Web Academy</title>' },
    {
      title: 'HTML Tables',
      khTitle: 'តារាង Tables',
      icon: '📊',
      syntax: '<table>\n  <tr><th>ក្បាលតារាង</th></tr>\n  <tr><td>ទិន្នន័យ</td></tr>\n</table>',
      basicCode: {
        html: '<table>\n  <tr><th>ល.រ</th><th>ឈ្មោះសិស្ស</th><th>ពិន្ទុ</th></tr>\n  <tr><td>១</td><td>សុខ ដារ៉ា</td><td>95</td></tr>\n  <tr><td>២</td><td>ចាន់ ស្រីនិច</td><td>92</td></tr>\n</table>',
        css: 'table { width: 100%; border-collapse: collapse; } th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; } th { background: #2563eb; color: white; }',
        js: ''
      }
    },
    {
      title: 'HTML Lists',
      khTitle: 'បញ្ជី Lists (ul, ol, dl)',
      icon: '📋',
      syntax: '<ul><li>ធាតុ</li></ul>\n<ol><li>លេខ ១</li></ol>',
      basicCode: {
        html: '<h3>មុខវិជ្ជាត្រូវរៀន (Unordered List)</h3>\n<ul><li>HTML5</li><li>CSS3</li><li>JavaScript</li></ul>\n<h3>ជំហានសិក្សា (Ordered List)</h3>\n<ol><li>អានមេរៀន</li><li>សរសេរកូដ</li><li>ធ្វើលំហាត់</li></ol>',
        css: '',
        js: ''
      }
    },
    { title: 'HTML Block & Inline', khTitle: 'ធាតុ Block និង Inline', icon: '📦', syntax: '<div>Block</div>  <span>Inline</span>' },
    { title: 'HTML Div', khTitle: 'ការប្រើប្រាស់ Div Container', icon: '🗂️', syntax: '<div class="container">...</div>' },
    { title: 'HTML Classes', khTitle: 'ការប្រើប្រាស់ Class', icon: '🎯', syntax: '<div class="card highlight">...</div>' },
    { title: 'HTML Id', khTitle: 'ការប្រើប្រាស់ Id តែមួយគត់', icon: '🆔', syntax: '<h1 id="main-header">ចំណងជើង</h1>' },
    { title: 'HTML Global Attributes', khTitle: 'Global Attributes ទូទៅ', icon: '🌐', syntax: 'id, class, style, title, lang, data-*, hidden' }
  ];

  const part2 = [
    { title: 'HTML Iframes', khTitle: 'ការបង្ហាញទំព័រក្នុងទំព័រ Iframe', icon: '🪟', syntax: '<iframe src="url" title="ពិពណ៌នា"></iframe>' },
    { title: 'HTML JavaScript', khTitle: 'ការភ្ជាប់ JavaScript ក្នុង HTML', icon: '⚡', syntax: '<script src="script.js"></script>' },
    { title: 'HTML File Paths', khTitle: 'ផ្លូវឯកសារ File Paths', icon: '📁', syntax: '<img src="images/logo.png">' },
    { title: 'HTML Head', khTitle: 'ផ្នែក Head នៃ HTML', icon: '🧠', syntax: '<head><meta><title><link><style></head>' },
    { title: 'HTML Layout', khTitle: 'ប្លង់គេហទំព័រ HTML Layout', icon: '📐', syntax: '<header><nav><main><aside><footer>' },
    { title: 'HTML Responsive', khTitle: 'ទំព័រប្រែប្រួលតាមអេក្រង់ Responsive', icon: '📱', syntax: '<meta name="viewport" content="width=device-width, initial-scale=1.0">' },
    { title: 'HTML Computer Code', khTitle: 'ការបង្ហាញកូដកុំព្យូទ័រ', icon: '⌨️', syntax: '<code>let x = 5;</code> <kbd>Ctrl+C</kbd>' },
    {
      title: 'HTML Semantic Elements',
      khTitle: 'ធាតុ Semantic មានន័យច្បាស់លាស់',
      icon: '🏛️',
      syntax: '<article>, <section>, <nav>, <header>, <footer>',
      basicCode: {
        html: '<header><h2>ព័ត៌មានបច្ចេកវិទ្យា</h2></header>\n<article>\n  <h3>ហេតុអ្វីត្រូវប្រើ Semantic HTML?</h3>\n  <p>វាជួយឱ្យ Search Engine (SEO) និង Screen Reader យល់ពីរចនាសម្ព័ន្ធទំព័រ។</p>\n</article>\n<footer><p>© 2026 Angkor Web Academy</p></footer>',
        css: 'header, article, footer { padding: 10px; margin-bottom: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }',
        js: ''
      }
    },
    { title: 'HTML Style Guide', khTitle: 'ក្បួនសរសេរកូដ HTML ស្អាត', icon: '📏', syntax: 'ប្រើអក្សរតូច (lowercase) និង Indent 2 ដកឃ្លា' },
    { title: 'HTML Entities', khTitle: 'តួអក្សរពិសេស Entities', icon: '🔣', syntax: '&lt;  &gt;  &amp;  &copy;  &nbsp;' },
    { title: 'HTML Symbols', khTitle: 'និមិត្តសញ្ញា Symbols', icon: '∑', syntax: '&euro;  &trade;  &rarr;  &hearts;' },
    { title: 'HTML Emojis', khTitle: 'ការប្រើរូបតំណាង Emoji', icon: '😊', syntax: '<p>&#128512; &#128640; &#127891;</p>' },
    { title: 'HTML Charsets', khTitle: 'ការកំណត់អក្សរ UTF-8', icon: '🔤', syntax: '<meta charset="UTF-8">' },
    { title: 'HTML URL Encode', khTitle: 'ការបម្លែងអក្សរ URL Encode', icon: '🔗', syntax: 'ដកឃ្លា = %20' },
    {
      title: 'HTML Forms',
      khTitle: 'ទម្រង់បញ្ចូលទិន្នន័យ Forms',
      icon: '📝',
      syntax: '<form action="/submit" method="POST">\n  <label>ឈ្មោះ៖</label>\n  <input type="text" required>\n  <button type="submit">បញ្ជូន</button>\n</form>',
      basicCode: {
        html: '<form onsubmit="event.preventDefault(); alert(\'បានបញ្ជូនទិន្នន័យ!\');">\n  <label for="fname">ឈ្មោះសិស្ស៖</label><br>\n  <input type="text" id="fname" placeholder="បញ្ចូលឈ្មោះ..." required><br><br>\n  <button type="submit">ចុះឈ្មោះ</button>\n</form>',
        css: 'input { padding: 8px; border: 1px solid #94a3b8; border-radius: 6px; } button { padding: 8px 16px; background: #2563eb; color: white; border: none; border-radius: 6px; }',
        js: ''
      }
    },
    { title: 'HTML Form Attributes', khTitle: 'គុណលក្ខណៈ Form Attributes', icon: '⚙️', syntax: 'action, method, target, autocomplete, novalidate' },
    { title: 'HTML Form Elements', khTitle: 'ធាតុផ្សំក្នុង Form', icon: '📋', syntax: '<input>, <label>, <select>, <textarea>, <button>, <fieldset>' },
    { title: 'HTML Input Types', khTitle: 'ប្រភេទ Input ផ្សេងៗ', icon: '⌨️', syntax: 'text, password, email, number, date, checkbox, radio, file' },
    { title: 'HTML Input Attributes', khTitle: 'គុណលក្ខណៈ Input Attributes', icon: '🔧', syntax: 'value, readonly, disabled, placeholder, required, maxlength' },
    { title: 'HTML Input Form Attributes', khTitle: 'Input Form Attributes', icon: '📎', syntax: 'form, formaction, formmethod, formtarget' }
  ];

  const part3 = [
    {
      title: 'HTML Canvas',
      khTitle: 'ការគូរក្រាហ្វិក Canvas',
      icon: '🎨',
      level: 'Intermediate',
      syntax: '<canvas id="myCanvas" width="300" height="150"></canvas>',
      basicCode: {
        html: '<canvas id="c" width="280" height="120" style="border:1px solid #cbd5e1; border-radius:8px;"></canvas>',
        css: '',
        js: 'const ctx = document.getElementById("c").getContext("2d");\nctx.fillStyle = "#2563eb";\nctx.fillRect(20, 20, 100, 70);\nctx.fillStyle = "#10b981";\nctx.beginPath();\nctx.arc(190, 55, 35, 0, Math.PI * 2);\nctx.fill();'
      }
    },
    {
      title: 'HTML SVG',
      khTitle: 'ក្រាហ្វិកវ៉ិចទ័រ SVG',
      icon: '📐',
      level: 'Intermediate',
      syntax: '<svg width="100" height="100"><circle cx="50" cy="50" r="40" fill="blue" /></svg>',
      basicCode: {
        html: '<svg width="200" height="110">\n  <rect x="10" y="10" width="80" height="80" rx="12" fill="#7c3aed" />\n  <circle cx="145" cy="50" r="38" fill="#10b981" />\n</svg>',
        css: '',
        js: ''
      }
    },
    { title: 'HTML Media', khTitle: 'ពហុផ្សព្វផ្សាយ Multimedia', icon: '🎬', level: 'Intermediate', syntax: 'ទម្រង់វីដេអូ MP4, WebM និងសំឡេង MP3, OGG' },
    { title: 'HTML Video', khTitle: 'ការបញ្ចូលវីដេអូ HTML5', icon: '🎥', level: 'Intermediate', syntax: '<video width="320" controls><source src="movie.mp4" type="video/mp4"></video>' },
    { title: 'HTML Audio', khTitle: 'ការបញ្ចូលសំឡេង HTML5', icon: '🔊', level: 'Intermediate', syntax: '<audio controls><source src="sound.mp3" type="audio/mpeg"></audio>' },
    { title: 'HTML Plug-ins', khTitle: 'កម្មវិធីជំនួយ Plug-ins', icon: '🔌', level: 'Intermediate', syntax: '<object data="file.pdf"></object>' },
    { title: 'HTML YouTube', khTitle: 'ការបង្កប់វីដេអូ YouTube', icon: '▶️', level: 'Intermediate', syntax: '<iframe src="https://www.youtube.com/embed/VIDEO_ID"></iframe>' }
  ];

  const part4 = [
    { title: 'HTML Geolocation API', khTitle: 'API កំណត់ទីតាំងភូមិសាស្ត្រ', icon: '📍', level: 'Advanced', syntax: 'navigator.geolocation.getCurrentPosition(callback)' },
    { title: 'HTML Drag and Drop API', khTitle: 'API អូស និងទម្លាក់', icon: '🖱️', level: 'Advanced', syntax: '<div draggable="true" ondragstart="drag(event)"></div>' },
    { title: 'HTML Web Storage API', khTitle: 'API រក្សាទុកទិន្នន័យក្នុង Browser', icon: '💾', level: 'Advanced', syntax: 'localStorage.setItem("name", "Sokha");' },
    { title: 'HTML Web Workers API', khTitle: 'API ដំណើរការកូដនៅផ្ទៃខាងក្រោយ', icon: '⚙️', level: 'Advanced', syntax: 'const w = new Worker("worker.js");' },
    { title: 'HTML SSE API', khTitle: 'Server-Sent Events API', icon: '📡', level: 'Advanced', syntax: 'const source = new EventSource("updates.php");' }
  ];

  const part5 = [
    { title: 'HTML Exercises', khTitle: 'លំហាត់អនុវត្ត HTML សរុប', icon: '🏋️', level: 'Intermediate', syntax: 'អនុវត្តសរសេររចនាសម្ព័ន្ធទំព័រ HTML5 ពេញលេញ' },
    { title: 'HTML Quiz', khTitle: 'តេស្តវាស់ស្ទង់ចំណេះដឹង HTML', icon: '✅', level: 'Intermediate', syntax: 'សំណួរត្រួតពិនិត្យចំណេះដឹងពីមេរៀនទី ១ ដល់ ៥៧' },
    { title: 'HTML Examples', khTitle: 'កម្រងឧទាហរណ៍កូដ HTML', icon: '📚', level: 'Intermediate', syntax: 'ប្រមូលផ្តុំគំរូកូដ HTML ប្រើញឹកញាប់' },
    { title: 'HTML References', khTitle: 'ឯកសារយោង HTML Tags', icon: '📖', level: 'Intermediate', syntax: 'បញ្ជី HTML5 Tags & Global Attributes' },
    { title: 'HTML Mini Project', khTitle: 'គម្រោងខ្នាតតូច HTML', icon: '🛠️', level: 'Advanced', syntax: 'បង្កើតទំព័រប្រវត្តិរូបសិស្ស (Personal Profile Page)' },
    { title: 'HTML Final Project', khTitle: 'គម្រោងបញ្ចប់វគ្គ HTML', icon: '🏆', level: 'Advanced', syntax: 'បង្កើតគេហទំព័រព័ត៌មានសាលារៀនពេញលេញដោយប្រើ HTML5' }
  ];

  const groups = [
    { part: 'Part I: HTML Fundamentals', items: part1 },
    { part: 'Part II: HTML Advanced', items: part2 },
    { part: 'Part III: HTML Graphics & Media', items: part3 },
    { part: 'Part IV: HTML APIs', items: part4 },
    { part: 'Part V: HTML Practice & Assessment', items: part5 }
  ];

  const lessons = [];
  let num = 1;
  groups.forEach((g) => {
    g.items.forEach((item) => {
      lessons.push(B.build('html', g.part, num++, item));
    });
  });

  window.KWDA_HTML_LESSONS = lessons;
})();
