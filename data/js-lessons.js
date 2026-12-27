/**
 * Complete JavaScript Curriculum (97 Lessons across 5 Parts)
 * Angkor Web Academy
 */
(function () {
  const B = window.KWDA_LessonBuilder;

  const part1 = [
    {
      title: 'JavaScript Home',
      khTitle: 'ទំព័រដើម JavaScript',
      icon: '⚡',
      intro: 'JavaScript (JS) គឺជាភាសាសរសេរកម្មវិធីដ៏ពេញនិយមបំផុតលើពិភពលោកសម្រាប់បង្កើតអន្តរកម្ម (Interactivity) នៅលើគេហទំព័រ។ ប្រសិនបើ HTML ជាគ្រោងឆ្អឹង និង CSS ជាសម្លៀកបំពាក់ នោះ JavaScript គឺជាខួរក្បាលដែលធ្វើឱ្យគេហទំព័រមានចលនា និងឆ្លើយតបនឹងអ្នកប្រើប្រាស់។',
      syntax: 'document.getElementById("demo").innerHTML = "សួស្តី JavaScript!";',
      basicCode: {
        html: '<h2 id="title">ចុចប៊ូតុងខាងក្រោម</h2>\n<button onclick="changeText()">ផ្លាស់ប្តូរអត្ថបទ</button>',
        css: 'button { padding: 8px 16px; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer; }',
        js: 'function changeText() {\n  document.getElementById("title").textContent = "JavaScript ដំណើរការជោគជ័យ! 🚀";\n  console.log("ផ្លាស់ប្តូរអត្ថបទរួចរាល់!");\n}'
      }
    },
    { title: 'JavaScript Introduction', khTitle: 'សេចក្តីផ្តើម JavaScript', icon: '📖', syntax: 'element.style.color = "blue";' },
    { title: 'JavaScript Where To', khTitle: 'ទីតាំងដាក់កូដ JavaScript', icon: '📍', syntax: '<script src="script.js" defer></script>' },
    {
      title: 'JavaScript Output',
      khTitle: 'ការបង្ហាញលទ្ធផល Output',
      icon: '📺',
      syntax: 'console.log("Hello");\nalert("សួស្តី");\ndocument.getElementById("id").textContent = "OK";',
      basicCode: {
        html: '<p id="out">រង់ចាំលទ្ធផល...</p>',
        css: '',
        js: 'document.getElementById("out").textContent = "លទ្ធផលពី textContent!";\nconsole.log("លទ្ធផលក្នុង Console:", 10 + 20);'
      }
    },
    { title: 'JavaScript Statements', khTitle: 'ឃ្លាបញ្ជា Statements', icon: '📝', syntax: 'let a = 5; let b = 6; let sum = a + b;' },
    { title: 'JavaScript Syntax', khTitle: 'ក្បួនសរសេរ JS Syntax', icon: '📐', syntax: 'const price = 100; // Case-sensitive' },
    { title: 'JavaScript Comments', khTitle: 'មតិយោបល់ JS Comments', icon: '💬', syntax: '// មតិយោបល់ ១ បន្ទាត់\n/* មតិយោបល់ច្រើនបន្ទាត់ */' },
    {
      title: 'JavaScript Variables',
      khTitle: 'អថេរ Variables',
      icon: '📦',
      syntax: 'let studentName = "សុខា";\nconst birthYear = 2008;',
      basicCode: {
        html: '<div id="varOut"></div>',
        css: '',
        js: 'let name = "ដារ៉ា";\nlet score = 95;\ndocument.getElementById("varOut").textContent = `សិស្ស ${name} ទទួលបានពិន្ទុ ${score}`;'
      }
    },
    { title: 'JavaScript Let', khTitle: 'ការប្រើប្រាស់ពាក្យគន្លឹះ let', icon: '🔓', syntax: 'let count = 1; count = 2;' },
    { title: 'JavaScript Const', khTitle: 'ការប្រើប្រាស់ពាក្យគន្លឹះ const', icon: '🔒', syntax: 'const PI = 3.14159;' },
    { title: 'JavaScript Operators', khTitle: 'សញ្ញាប្រមាណវិធី Operators', icon: '➕', syntax: '+, -, *, /, %, ===, &&, ||' },
    { title: 'JavaScript Arithmetic', khTitle: 'ប្រមាណវិធីគណិតវិទ្យា', icon: '🧮', syntax: 'let total = (10 + 5) * 2;' },
    { title: 'JavaScript Assignment', khTitle: 'ការផ្តល់តម្លៃ Assignment', icon: '📥', syntax: 'let x = 10; x += 5; // 15' },
    { title: 'JavaScript Data Types', khTitle: 'ប្រភេទទិន្នន័យ Data Types', icon: '🏷️', syntax: 'String, Number, Boolean, Array, Object, Null, Undefined' },
    {
      title: 'JavaScript Functions',
      khTitle: 'អនុគមន៍ Functions',
      icon: '⚙️',
      syntax: 'function greet(name) {\n  return "សួស្តី " + name;\n}',
      basicCode: {
        html: '<p id="fnOut"></p>',
        css: '',
        js: 'function calcArea(width, height) {\n  return width * height;\n}\ndocument.getElementById("fnOut").textContent = "ផ្ទៃក្រឡា = " + calcArea(8, 5);'
      }
    },
    {
      title: 'JavaScript Objects',
      khTitle: 'វត្ថុ Objects',
      icon: '🗂️',
      syntax: 'const student = { name: "សុខា", age: 18, grade: "A" };',
      basicCode: {
        html: '<div id="objOut"></div>',
        css: '',
        js: 'const student = { name: "ចាន់ធី", major: "Web Dev", score: 98 };\ndocument.getElementById("objOut").textContent = `${student.name} - ${student.major} (${student.score})`;'
      }
    },
    { title: 'JavaScript Events', khTitle: 'ព្រឹត្តិការណ៍ Events', icon: '🖱️', syntax: 'button.addEventListener("click", handler);' },
    { title: 'JavaScript Strings', khTitle: 'អក្សរ Strings & Template Literals', icon: '🔤', syntax: 'const msg = `សួស្តី ${name}!`;' },
    { title: 'JavaScript String Methods', khTitle: 'វិធីសាស្ត្រគ្រប់គ្រង String', icon: '✂️', syntax: 'str.length, str.toUpperCase(), str.slice(), str.includes()' },
    { title: 'JavaScript Numbers', khTitle: 'លេខ Numbers', icon: '🔢', syntax: 'let num = 3.14; Number.isInteger(num);' },
    { title: 'JavaScript Number Methods', khTitle: 'វិធីសាស្ត្រ Number Methods', icon: '📏', syntax: 'num.toFixed(2), Number("42"), parseInt("42px")' },
    {
      title: 'JavaScript Arrays',
      khTitle: 'បញ្ជីទិន្នន័យ Arrays',
      icon: '📚',
      syntax: 'const subjects = ["HTML", "CSS", "JavaScript"];',
      basicCode: {
        html: '<ul id="list"></ul>',
        css: '',
        js: 'const skills = ["HTML5", "CSS3", "JavaScript"];\ndocument.getElementById("list").innerHTML = skills.map(s => `<li>${s}</li>`).join("");'
      }
    },
    { title: 'JavaScript Array Methods', khTitle: 'វិធីសាស្ត្រ Array Methods', icon: '🛠️', syntax: 'push(), pop(), shift(), unshift(), slice(), splice()' },
    { title: 'JavaScript Array Sorting', khTitle: 'ការតម្រៀប Array Sorting', icon: '🔃', syntax: 'nums.sort((a, b) => a - b);' },
    { title: 'JavaScript Array Iteration', khTitle: 'ការរត់កាត់ធាតុ Array (map, filter, reduce)', icon: '🔁', syntax: 'arr.map(x => x * 2).filter(x => x > 5);' },
    { title: 'JavaScript Dates', khTitle: 'កាលបរិច្ឆេទ និងពេលវេលា Dates', icon: '📅', syntax: 'const now = new Date();' },
    { title: 'JavaScript Math', khTitle: 'គណិតវិទ្យា Math Object', icon: '📐', syntax: 'Math.round(4.6), Math.random(), Math.max(10, 20)' },
    { title: 'JavaScript Booleans', khTitle: 'តម្លៃពិត/មិនពិត Booleans', icon: '✅', syntax: 'const isPassed = score >= 50;' },
    { title: 'JavaScript Comparisons', khTitle: 'ការប្រៀបធៀប Comparisons', icon: '⚖️', syntax: '===, !==, >, <, >=, <=' },
    {
      title: 'JavaScript Conditions',
      khTitle: 'លក្ខខណ្ឌ if / else if / else',
      icon: '🔀',
      syntax: 'if (score >= 50) {\n  console.log("ជាប់");\n} else {\n  console.log("ធ្លាក់");\n}',
      basicCode: {
        html: '<p id="grade"></p>',
        css: '',
        js: 'const score = 85;\nlet result = score >= 80 ? "និទ្ទេស A (ល្អប្រសើរ)" : "ជាប់";\ndocument.getElementById("grade").textContent = result;'
      }
    },
    { title: 'JavaScript Switch', khTitle: 'លក្ខខណ្ឌ Switch Case', icon: '🎛️', syntax: 'switch(day) { case 1: ... break; default: ... }' },
    {
      title: 'JavaScript Loops',
      khTitle: 'រង្វិលជុំ Loops (for, while)',
      icon: '🔄',
      syntax: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}',
      basicCode: {
        html: '<div id="loopOut"></div>',
        css: '',
        js: 'let text = "";\nfor (let i = 1; i <= 5; i++) {\n  text += `ជុំទី ${i} | `;\n}\ndocument.getElementById("loopOut").textContent = text;'
      }
    },
    { title: 'JavaScript Break and Continue', khTitle: 'ការបញ្ឈប់ និងរំលង Break / Continue', icon: '⏭️', syntax: 'if (i === 3) continue; if (i === 7) break;' },
    { title: 'JavaScript Type Conversion', khTitle: 'ការបម្លែងប្រភេទទិន្នន័យ', icon: '🔀', syntax: 'String(123), Number("45"), Boolean(1)' },
    { title: 'JavaScript Bitwise Operations', khTitle: 'ប្រមាណវិធី Bitwise', icon: '💾', syntax: '&, |, ^, ~, <<, >>' },
    { title: 'JavaScript Errors', khTitle: 'ការគ្រប់គ្រងកំហុស try / catch', icon: '🛡️', syntax: 'try { ... } catch (err) { console.error(err.message); }' },
    { title: 'JavaScript Debugging', khTitle: 'ការស្វែងរកកំហុស Debugging', icon: '🐛', syntax: 'console.log(), console.table(), debugger;' },
    { title: 'JavaScript Scope', khTitle: 'ដែនកំណត់អថេរ Scope', icon: '🔭', syntax: 'Global Scope, Function Scope, Block Scope' },
    { title: 'JavaScript Hoisting', khTitle: 'គោលការណ៍ Hoisting', icon: '🏗️', syntax: 'Function declarations are hoisted to the top' },
    { title: 'JavaScript Strict Mode', khTitle: 'របៀបតឹងរ៉ឹង Strict Mode', icon: '📜', syntax: '"use strict";' }
  ];

  const part2 = [
    { title: 'JavaScript this Keyword', khTitle: 'ពាក្យគន្លឹះ this', icon: '👆', level: 'Intermediate', syntax: 'const user = { name: "A", say() { return this.name; } };' },
    { title: 'JavaScript Arrow Functions', khTitle: 'អនុគមន៍ព្រួញ Arrow Functions', icon: '➡️', level: 'Intermediate', syntax: 'const add = (a, b) => a + b;' },
    { title: 'JavaScript Classes', khTitle: 'ថ្នាក់ Classes (OOP)', icon: '🏛️', level: 'Intermediate', syntax: 'class Student { constructor(name) { this.name = name; } }' },
    { title: 'JavaScript Modules', khTitle: 'ការបំបែកឯកសារ Modules (import/export)', icon: '📦', level: 'Intermediate', syntax: 'export const appName = "KWDA";' },
    { title: 'JavaScript JSON', khTitle: 'ទិន្នន័យ JSON', icon: '📄', level: 'Intermediate', syntax: 'JSON.stringify(obj) / JSON.parse(text)' },
    { title: 'JavaScript Promises', khTitle: 'ការសន្យា Promises', icon: '🤝', level: 'Advanced', syntax: 'new Promise((resolve, reject) => { ... })' },
    {
      title: 'JavaScript Async and Await',
      khTitle: 'ការសរសេរ Async / Await',
      icon: '⏳',
      level: 'Advanced',
      syntax: 'async function loadData() {\n  const res = await fetch(url);\n  return await res.json();\n}'
    },
    { title: 'JavaScript Callbacks', khTitle: 'អនុគមន៍ Callbacks', icon: '📞', level: 'Intermediate', syntax: 'function run(cb) { cb(); }' },
    { title: 'JavaScript Closures', khTitle: 'គោលគំនិត Closures', icon: '🔐', level: 'Advanced', syntax: 'function outer() { let c = 0; return () => ++c; }' },
    { title: 'JavaScript Recursion', khTitle: 'អនុគមន៍ហៅខ្លួនឯង Recursion', icon: '🌀', level: 'Advanced', syntax: 'function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); }' },
    { title: 'JavaScript Regular Expressions', khTitle: 'លំនាំអក្សរ RegExp', icon: '🔍', level: 'Advanced', syntax: 'const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;' },
    { title: 'JavaScript Sets', khTitle: 'សំណុំទិន្នន័យមិនស្ទួន Set', icon: '⭕', level: 'Intermediate', syntax: 'const unique = new Set([1, 2, 2, 3]);' },
    { title: 'JavaScript Maps', khTitle: 'រចនាសម្ព័ន្ធ Map', icon: '🗺️', level: 'Intermediate', syntax: 'const map = new Map(); map.set("kh", "Cambodia");' },
    { title: 'JavaScript Destructuring', khTitle: 'ការបំបែកទិន្នន័យ Destructuring', icon: '📤', level: 'Intermediate', syntax: 'const { name, age } = student;' },
    { title: 'JavaScript Spread Operator', khTitle: 'សញ្ញាពង្រីក Spread (...)', icon: '✨', level: 'Intermediate', syntax: 'const merged = [...arr1, ...arr2];' },
    { title: 'JavaScript Rest Parameters', khTitle: 'ប៉ារ៉ាម៉ែត្រ Rest (...args)', icon: '📥', level: 'Intermediate', syntax: 'function sum(...nums) { return nums.reduce((a,b) => a+b, 0); }' },
    { title: 'JavaScript Iterators', khTitle: 'Iterators', icon: '➡️', level: 'Advanced', syntax: 'const it = arr[Symbol.iterator]();' },
    { title: 'JavaScript Generators', khTitle: 'Generators (function*)', icon: '⚡', level: 'Advanced', syntax: 'function* gen() { yield 1; yield 2; }' },
    { title: 'JavaScript Symbol', khTitle: 'ប្រភេទទិន្នន័យ Symbol', icon: '🔣', level: 'Advanced', syntax: 'const id = Symbol("id");' },
    { title: 'JavaScript WeakMap', khTitle: 'WeakMap', icon: '🗺️', level: 'Advanced', syntax: 'const wm = new WeakMap();' },
    { title: 'JavaScript WeakSet', khTitle: 'WeakSet', icon: '⭕', level: 'Advanced', syntax: 'const ws = new WeakSet();' }
  ];

  const part3 = [
    { title: 'JavaScript DOM Introduction', khTitle: 'សេចក្តីផ្តើមអំពី DOM', icon: '🌳', level: 'Intermediate', syntax: 'document.body, document.title' },
    { title: 'JavaScript DOM Selectors', khTitle: 'ការជ្រើសរើសធាតុ DOM', icon: '🎯', level: 'Intermediate', syntax: 'document.querySelector(".card")' },
    { title: 'JavaScript DOM Elements', khTitle: 'ការបង្កើត និងលុបធាតុ DOM', icon: '🧱', level: 'Intermediate', syntax: 'document.createElement("div")' },
    { title: 'JavaScript DOM HTML', khTitle: 'ការផ្លាស់ប្តូរខ្លឹមសារ HTML', icon: '📝', level: 'Intermediate', syntax: 'el.textContent = "អត្ថបទថ្មី";' },
    { title: 'JavaScript DOM CSS', khTitle: 'ការផ្លាស់ប្តូរ Style តាម JS', icon: '🎨', level: 'Intermediate', syntax: 'el.style.backgroundColor = "#2563eb";' },
    { title: 'JavaScript DOM Events', khTitle: 'ព្រឹត្តិការណ៍ DOM Events', icon: '🖱️', level: 'Intermediate', syntax: 'click, input, submit, keydown' },
    { title: 'JavaScript Event Listeners', khTitle: 'ការប្រើ addEventListener', icon: '👂', level: 'Intermediate', syntax: 'btn.addEventListener("click", () => {});' },
    { title: 'JavaScript DOM Navigation', khTitle: 'ការផ្លាស់ទីក្នុង DOM Tree', icon: '🧭', level: 'Intermediate', syntax: 'parentElement, children, nextElementSibling' },
    { title: 'JavaScript DOM Nodes', khTitle: 'DOM Nodes', icon: '🔗', level: 'Intermediate', syntax: 'appendChild(), removeChild()' },
    { title: 'JavaScript DOM Collections', khTitle: 'HTMLCollection', icon: '📚', level: 'Intermediate', syntax: 'document.getElementsByClassName("item")' },
    { title: 'JavaScript DOM Node Lists', khTitle: 'NodeList (querySelectorAll)', icon: '📋', level: 'Intermediate', syntax: 'document.querySelectorAll("p").forEach(...)' },
    { title: 'JavaScript Form Validation', khTitle: 'ការត្រួតពិនិត្យ Form Validation', icon: '✅', level: 'Intermediate', syntax: 'if (input.value.trim() === "") { showError(); }' },
    { title: 'JavaScript Browser Objects', khTitle: 'BOM (Browser Object Model)', icon: '🌐', level: 'Intermediate', syntax: 'window, screen, location, history, navigator' },
    { title: 'JavaScript Window', khTitle: 'Window Object', icon: '🪟', level: 'Intermediate', syntax: 'window.innerWidth, window.innerHeight' },
    { title: 'JavaScript Screen', khTitle: 'Screen Object', icon: '🖥️', level: 'Intermediate', syntax: 'screen.width, screen.height' },
    { title: 'JavaScript Location', khTitle: 'Location Object', icon: '📍', level: 'Intermediate', syntax: 'location.href, location.reload()' },
    { title: 'JavaScript History', khTitle: 'History Object', icon: '⏪', level: 'Intermediate', syntax: 'history.back(), history.forward()' },
    { title: 'JavaScript Navigator', khTitle: 'Navigator Object', icon: '🧭', level: 'Intermediate', syntax: 'navigator.language, navigator.onLine' },
    { title: 'JavaScript Timing Events', khTitle: 'setTimeout និង setInterval', icon: '⏱️', level: 'Intermediate', syntax: 'setTimeout(() => {}, 1000);' },
    {
      title: 'JavaScript Local Storage',
      khTitle: 'ការរក្សាទុកទិន្នន័យ Local Storage',
      icon: '💾',
      level: 'Intermediate',
      syntax: 'localStorage.setItem("key", "value");\nlocalStorage.getItem("key");'
    },
    { title: 'JavaScript Session Storage', khTitle: 'Session Storage', icon: '🗂️', level: 'Intermediate', syntax: 'sessionStorage.setItem("step", "1");' }
  ];

  const part4 = [
    { title: 'JavaScript Fetch API', khTitle: 'ការទាញទិន្នន័យពី API (Fetch)', icon: '🌐', level: 'Advanced', syntax: 'fetch(url).then(r => r.json()).then(data => {});' },
    { title: 'JavaScript Web API', khTitle: 'សេចក្តីផ្តើម Web APIs', icon: '🔌', level: 'Advanced', syntax: 'Browser built-in APIs' },
    { title: 'JavaScript Geolocation', khTitle: 'Geolocation API', icon: '📍', level: 'Advanced', syntax: 'navigator.geolocation.getCurrentPosition(...)' },
    { title: 'JavaScript Web Storage', khTitle: 'Web Storage API', icon: '💾', level: 'Advanced', syntax: 'localStorage & sessionStorage' },
    { title: 'JavaScript Drag and Drop', khTitle: 'Drag and Drop API', icon: '🖱️', level: 'Advanced', syntax: 'dragstart, dragover, drop' },
    { title: 'JavaScript Canvas', khTitle: 'គូរក្រាហ្វិក 2D លើ Canvas', icon: '🎨', level: 'Advanced', syntax: 'canvas.getContext("2d")' },
    { title: 'JavaScript Web Workers', khTitle: 'Web Workers API', icon: '⚙️', level: 'Advanced', syntax: 'new Worker("worker.js")' },
    { title: 'JavaScript Cookies', khTitle: 'ការប្រើប្រាស់ Cookies', icon: '🍪', level: 'Advanced', syntax: 'document.cookie = "user=Sokha; path=/";' },
    { title: 'JavaScript Web Animations', khTitle: 'Web Animations API', icon: '🎬', level: 'Advanced', syntax: 'element.animate([{ opacity: 0 }, { opacity: 1 }], 500);' }
  ];

  const part5 = [
    { title: 'JavaScript Exercises', khTitle: 'លំហាត់អនុវត្ត JavaScript សរុប', icon: '🏋️', level: 'Intermediate', syntax: 'លំហាត់ Functions, Arrays, និង DOM' },
    { title: 'JavaScript Quiz', khTitle: 'តេស្តវាស់ស្ទង់ចំណេះដឹង JavaScript', icon: '✅', level: 'Intermediate', syntax: 'សំណួរត្រួតពិនិត្យចំណេះដឹង JS' },
    { title: 'JavaScript Examples', khTitle: 'កម្រងឧទាហរណ៍ JavaScript', icon: '📚', level: 'Intermediate', syntax: 'Calculator, Clock, To-do List' },
    { title: 'JavaScript References', khTitle: 'ឯកសារយោង JavaScript', icon: '📖', level: 'Intermediate', syntax: 'បញ្ជី Built-in Methods & DOM APIs' },
    { title: 'JavaScript Mini Project', khTitle: 'គម្រោងខ្នាតតូច JavaScript', icon: '🛠️', level: 'Advanced', syntax: 'បង្កើត To-do List & Digital Clock' },
    { title: 'JavaScript Final Project', khTitle: 'គម្រោងបញ្ចប់វគ្គ JavaScript', icon: '🏆', level: 'Advanced', syntax: 'បង្កើតកម្មវិធីគ្រប់គ្រងសាលារៀន HTML + CSS + JS' }
  ];

  const groups = [
    { part: 'Part I: JavaScript Fundamentals', items: part1 },
    { part: 'Part II: JavaScript Advanced', items: part2 },
    { part: 'Part III: JavaScript DOM', items: part3 },
    { part: 'Part IV: JavaScript Web APIs', items: part4 },
    { part: 'Part V: JavaScript Practice & Assessment', items: part5 }
  ];

  const lessons = [];
  let num = 1;
  groups.forEach((g) => {
    g.items.forEach((item) => {
      lessons.push(B.build('js', g.part, num++, item));
    });
  });

  window.KWDA_JS_LESSONS = lessons;
})();
