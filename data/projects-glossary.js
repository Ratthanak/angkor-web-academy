/**
 * Mini Projects, Final Projects, Glossary & FAQ Data
 * Angkor Web Academy
 */
window.KWDA_EXTRAS = {
  projects: [
    // HTML Projects
    {
      id: 'proj-html-profile',
      category: 'HTML',
      title: 'Personal Profile Page',
      khTitle: 'ទំព័រប្រវត្តិរូបផ្ទាល់ខ្លួន',
      desc: 'បង្កើតទំព័រណែនាំខ្លួនឯងដែលមានរូបភាព ប្រវត្តិសង្ខេប ចំណង់ចំណូលចិត្ត និងព័ត៌មានទំនាក់ទំនង។',
      requirements: ['ប្រើ <h1>, <p>, <ul>, <img>, និង <a>', 'ប្រើ Semantic Tags (<header>, <section>, <footer>)'],
      steps: ['១. បង្កើត Header ដាក់ឈ្មោះ និងតួនាទី', '២. បង្កើតផ្នែក About Me និង Skills List', '៣. បន្ថែមតំណភ្ជាប់ទំនាក់ទំនង'],
      expected: 'ទំព័រប្រវត្តិរូបស្អាត មានរបៀបរៀបរយ និងងាយស្រួលអាន។',
      challenges: ['បន្ថែមតារាងកាលវិភាគសិក្សាប្រចាំសប្តាហ៍', 'បន្ថែម Favicon ផ្ទាល់ខ្លួន'],
      code: {
        html: '<header>\n  <h1>សុខ ដារ៉ា</h1>\n  <p>សិស្សអភិវឌ្ឍន៍គេហទំព័រ | ភ្នំពេញ</p>\n</header>\n<section>\n  <h2>អំពីខ្ញុំ</h2>\n  <p>ខ្ញុំចូលចិត្តរៀន HTML, CSS និង JavaScript ដើម្បីបង្កើតគេហទំព័រមានប្រយោជន៍។</p>\n  <h3>ជំនាញ</h3>\n  <ul><li>HTML5</li><li>CSS3</li><li>JavaScript</li></ul>\n</section>\n<footer><p>ទំនាក់ទំនង៖ dara@example.com</p></footer>',
        css: 'body { font-family: sans-serif; max-width: 600px; margin: auto; padding: 16px; }\nheader { background: #2563eb; color: white; padding: 16px; border-radius: 10px; }',
        js: ''
      }
    },
    {
      id: 'proj-html-reg',
      category: 'HTML',
      title: 'Student Registration Form',
      khTitle: 'ទម្រង់ចុះឈ្មោះសិស្ស',
      desc: 'បង្កើត Form ចុះឈ្មោះសិស្សថ្មីដោយប្រើ Input Types ត្រឹមត្រូវ។',
      requirements: ['ប្រើ <form>, <label>, <input>, <select>', 'ដាក់ required លើវាលចាំបាច់'],
      steps: ['១. បង្កើតប្រអប់បញ្ចូលឈ្មោះ អ៊ីមែល ថ្ងៃខែឆ្នាំកំណើត', '២. បន្ថែមជម្រើសថ្នាក់រៀន', '៣. បន្ថែមប៊ូតុង Submit'],
      expected: 'Form ដែលត្រួតពិនិត្យទិន្នន័យមុនពេលបញ្ជូន។',
      challenges: ['បន្ថែម Radio buttons សម្រាប់ភេទ'],
      code: {
        html: '<form onsubmit="event.preventDefault(); alert(\'ចុះឈ្មោះសិស្សជោគជ័យ!\');">\n  <h2>ចុះឈ្មោះចូលរៀន</h2>\n  <label>ឈ្មោះពេញ៖</label><br>\n  <input type="text" required placeholder="បញ្ចូលឈ្មោះ"><br><br>\n  <label>អ៊ីមែល៖</label><br>\n  <input type="email" required placeholder="student@school.edu.kh"><br><br>\n  <label>មុខវិជ្ជា៖</label><br>\n  <select><option>HTML & CSS</option><option>JavaScript</option></select><br><br>\n  <button type="submit">បញ្ជូនពាក្យសុំ</button>\n</form>',
        css: 'form { background: #f8fafc; padding: 20px; border-radius: 10px; border: 1px solid #cbd5e1; }\ninput, select { width: 100%; padding: 8px; margin-top: 4px; }\nbutton { background: #10b981; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; }',
        js: ''
      }
    },
    {
      id: 'proj-html-school',
      category: 'HTML',
      title: 'School Information Page',
      khTitle: 'ទំព័រព័ត៌មានសាលារៀន',
      desc: 'បង្ហាញព័ត៌មានសាលា មុខវិជ្ជា និងសេចក្តីជូនដំណឹងសម្រាប់សិស្ស។',
      requirements: ['ប្រើ Semantic HTML', 'មានតារាងម៉ោងសិក្សា'],
      steps: ['១. រៀបចំ Banner សាលា', '២. បន្ថែមបញ្ជីមុខវិជ្ជា', '៣. បង្ហាញម៉ោងសិក្សា'],
      expected: 'ទំព័រសាលារៀនមានរចនាសម្ព័ន្ធច្បាស់លាស់។',
      challenges: ['បន្ថែមផែនទីទីតាំងសាលា'],
      code: {
        html: '<header><h1>វិទ្យាល័យបច្ចេកវិទ្យាខ្មែរ</h1></header>\n<main><section><h2>សេចក្តីជូនដំណឹង</h2><p>បើកបវេសនកាលថ្មីថ្ងៃទី ១ ខែវិច្ឆិកា។</p></section></main>',
        css: 'header { background: #1e293b; color: white; padding: 16px; border-radius: 8px; }',
        js: ''
      }
    },
    // CSS Projects
    {
      id: 'proj-css-navbar',
      category: 'CSS',
      title: 'Responsive Navigation Bar',
      khTitle: 'របារម៉ឺនុយ Responsive',
      desc: 'រចនា Navigation Bar ដែលស្អាត និងតម្រឹមដោយ Flexbox។',
      requirements: ['ប្រើ display: flex', 'មាន Hover effect លើ Link'],
      steps: ['១. បង្កើត <nav> មាន Logo និង Links', '២. តម្រឹមដោយ justify-content: space-between'],
      expected: 'ម៉ឺនុយទំនើប និងមានចលនារលូនពេលដាក់ Mouse លើ។',
      challenges: ['បន្ថែម Dropdown submenu'],
      code: {
        html: '<nav class="navbar">\n  <div class="logo">KhmerDev</div>\n  <ul class="links">\n    <li><a href="#">ទំព័រដើម</a></li>\n    <li><a href="#">មេរៀន</a></li>\n    <li><a href="#">លំហាត់</a></li>\n  </ul>\n</nav>',
        css: '.navbar { display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 12px 20px; border-radius: 10px; color: white; }\n.links { display: flex; list-style: none; gap: 16px; margin: 0; }\n.links a { color: #cbd5e1; text-decoration: none; }\n.links a:hover { color: #38bdf8; }',
        js: ''
      }
    },
    {
      id: 'proj-css-card',
      category: 'CSS',
      title: 'Product Card Design',
      khTitle: 'រចនាកាតផលិតផល',
      desc: 'បង្កើត Card បង្ហាញផលិតផលជាមួយ Shadow, Border Radius និង Button Hover។',
      requirements: ['ប្រើ box-shadow និង border-radius', 'មានតម្លៃ និងប៊ូតុងទិញ'],
      steps: ['១. បង្កើត Container .product-card', '២. ដាក់ Badge តម្លៃ និងប៊ូតុង'],
      expected: 'Product Card មានសោភ័ណភាពកម្រិត E-commerce។',
      challenges: ['បន្ថែម Hover scale effect'],
      code: {
        html: '<div class="p-card">\n  <span class="tag">ថ្មី</span>\n  <h3>សៀវភៅរៀន Web Dev</h3>\n  <p>មគ្គុទ្ទេសក៍ HTML, CSS & JS ជាភាសាខ្មែរ</p>\n  <div class="price">$15.00</div>\n  <button>ទិញឥឡូវ</button>\n</div>',
        css: '.p-card { max-width: 260px; padding: 18px; border-radius: 14px; border: 1px solid #e2e8f0; box-shadow: 0 8px 20px rgba(0,0,0,0.08); font-family: sans-serif; }\n.tag { background: #10b981; color: white; padding: 2px 8px; border-radius: 99px; font-size: 12px; }\n.price { font-size: 20px; font-weight: bold; color: #2563eb; margin: 10px 0; }\nbutton { width: 100%; padding: 10px; background: #2563eb; color: white; border: none; border-radius: 8px; cursor: pointer; }',
        js: ''
      }
    },
    // JavaScript Projects
    {
      id: 'proj-js-calc',
      category: 'JavaScript',
      title: 'Simple Calculator',
      khTitle: 'ម៉ាស៊ីនគិតលេខសាមញ្ញ',
      desc: 'បង្កើតម៉ាស៊ីនគិតលេខ បូក ដក គុណ ចែក ដោយប្រើ JavaScript Functions និង DOM។',
      requirements: ['Input ២ សម្រាប់លេខ', 'ប៊ូតុងប្រមាណវិធី ៤', 'បង្ហាញលទ្ធផលភ្លាមៗ'],
      steps: ['១. ចាប់តម្លៃពី Input ទាំងពីរ', '២. បម្លែងជា Number()', '៣. គណនា និងបង្ហាញលទ្ធផល'],
      expected: 'ម៉ាស៊ីនគិតលេខដំណើរការត្រឹមត្រូវ និងការពារការចែកនឹងសូន្យ។',
      challenges: ['បន្ថែមប្រវត្តិគណនា (History)'],
      code: {
        html: '<div class="calc">\n  <h3>ម៉ាស៊ីនគិតលេខ</h3>\n  <input id="n1" type="number" value="12"> <input id="n2" type="number" value="4"><br><br>\n  <button onclick="calc(\'+\')">+</button>\n  <button onclick="calc(\'-\')">-</button>\n  <button onclick="calc(\'*\')">×</button>\n  <button onclick="calc(\'/\')">÷</button>\n  <p id="res">លទ្ធផល៖ --</p>\n</div>',
        css: '.calc { padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px; font-family: sans-serif; } input { width: 80px; padding: 6px; } button { padding: 6px 12px; margin-right: 4px; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer; }',
        js: 'function calc(op) {\n  const a = Number(document.getElementById("n1").value);\n  const b = Number(document.getElementById("n2").value);\n  let r = 0;\n  if (op === "+") r = a + b;\n  if (op === "-") r = a - b;\n  if (op === "*") r = a * b;\n  if (op === "/") r = b !== 0 ? (a / b).toFixed(2) : "មិនអាចចែកនឹង 0!";\n  document.getElementById("res").textContent = "លទ្ធផល៖ " + r;\n}'
      }
    },
    {
      id: 'proj-js-clock',
      category: 'JavaScript',
      title: 'Digital Clock',
      khTitle: 'នាឡិកាឌីជីថល',
      desc: 'បង្ហាញម៉ោងបច្ចុប្បន្នដែលដើររៀងរាល់វិនាទីដោយប្រើ Date() និង setInterval()។',
      requirements: ['ប្រើ new Date()', 'ធ្វើបច្ចុប្បន្នភាពរៀងរាល់ 1000ms'],
      steps: ['១. បង្កើតអនុគមន៍ updateClock()', '២. ហៅ setInterval(updateClock, 1000)'],
      expected: 'នាឡិកាឌីជីថលដើរទៀងទាត់រៀងរាល់វិនាទី។',
      challenges: ['បន្ថែមកាលបរិច្ឆេទ និងប្តូរទម្រង់ 12h/24h'],
      code: {
        html: '<div id="clock">00:00:00</div>',
        css: '#clock { font-size: 36px; font-weight: bold; font-family: monospace; background: #0f172a; color: #34d399; padding: 20px; text-align: center; border-radius: 12px; }',
        js: 'function tick() {\n  document.getElementById("clock").textContent = new Date().toLocaleTimeString();\n}\ntick();\nsetInterval(tick, 1000);'
      }
    },
    {
      id: 'proj-js-todo',
      category: 'JavaScript',
      title: 'To-do List',
      khTitle: 'កម្មវិធីកត់ត្រាការងារ To-do List',
      desc: 'បង្កើតកម្មវិធីបន្ថែម និងលុបបញ្ជីការងារប្រចាំថ្ងៃ។',
      requirements: ['បន្ថែមធាតុថ្មីចូល <ul>', 'ចុចលើធាតុដើម្បីគូសសម្គាល់ថាបានធ្វើរួច'],
      steps: ['១. ចាប់តម្លៃពី Input', '២. បង្កើត <li> ដោយ createElement', '៣. បន្ថែមប៊ូតុងលុប'],
      expected: 'កម្មវិធី To-do List អាចប្រើប្រាស់បានជាក់ស្តែង។',
      challenges: ['រក្សាទុកទិន្នន័យក្នុង localStorage'],
      code: {
        html: '<div>\n  <input id="taskIn" placeholder="កិច្ចការថ្មី..."> <button onclick="addTask()">បន្ថែម</button>\n  <ul id="taskList"></ul>\n</div>',
        css: 'button { background: #7c3aed; color: white; border: none; padding: 6px 12px; border-radius: 6px; } li { margin: 6px 0; cursor: pointer; }',
        js: 'function addTask() {\n  const inp = document.getElementById("taskIn");\n  if (!inp.value.trim()) return;\n  const li = document.createElement("li");\n  li.textContent = inp.value + " (ចុចដើម្បីលុប)";\n  li.onclick = () => li.remove();\n  document.getElementById("taskList").appendChild(li);\n  inp.value = "";\n}'
      }
    },
    {
      id: 'proj-js-grade',
      category: 'JavaScript',
      title: 'Student Grade Calculator',
      khTitle: 'កម្មវិធីគណនានិទ្ទេសសិស្ស',
      desc: 'បញ្ចូលពិន្ទុ ៣ មុខវិជ្ជា រួចគណនាមធ្យមភាគ និងកំណត់និទ្ទេស A-F។',
      requirements: ['ប្រើ if / else if', 'គណនាមធ្យមភាគ'],
      steps: ['១. បញ្ចូលពិន្ទុគណិត រូប និងកុំព្យូទ័រ', '២. គណនា Average', '៣. បង្ហាញនិទ្ទេស'],
      expected: 'បង្ហាញមធ្យមភាគ និងនិទ្ទេសសិស្សត្រឹមត្រូវ។',
      challenges: ['ការពារកុំឱ្យបញ្ចូលពិន្ទុលើសពី ១០០'],
      code: {
        html: '<input id="s1" type="number" value="85"> <input id="s2" type="number" value="90"> <input id="s3" type="number" value="88">\n<button onclick="grade()">គណនា</button>\n<p id="gOut"></p>',
        css: 'input { width: 65px; padding: 6px; }',
        js: 'function grade() {\n  const avg = (+s1.value + +s2.value + +s3.value) / 3;\n  const g = avg >= 90 ? "A" : avg >= 80 ? "B" : avg >= 70 ? "C" : avg >= 50 ? "D" : "F";\n  gOut.textContent = `មធ្យមភាគ៖ ${avg.toFixed(1)} | និទ្ទេស៖ ${g}`;\n}'
      }
    },
    // Final Integrated Projects
    {
      id: 'proj-final-school',
      category: 'Final Project',
      title: 'School Management Website',
      khTitle: 'គេហទំព័រគ្រប់គ្រងសាលារៀន (HTML + CSS + JS)',
      desc: 'គម្រោងរួមបញ្ចូល HTML5, CSS3 និង JavaScript ដើម្បីគ្រប់គ្រងបញ្ជីសិស្ស ស្វែងរក និងបន្ថែមសិស្សថ្មី។',
      requirements: ['រចនា Dashboard ស្អាត', 'បន្ថែម និងត្រងឈ្មោះសិស្សតាម JavaScript', 'ប្រើ LocalStorage'],
      steps: ['១. រៀបចំតារាងបញ្ជីសិស្ស', '២. សរសេរ Form បន្ថែមសិស្ស', '៣. ភ្ជាប់ Search និង Delete'],
      expected: 'កម្មវិធីគ្រប់គ្រងសិស្សពេញលេញដំណើរការក្នុង Browser។',
      challenges: ['បន្ថែមមុខងារគណនាពិន្ទុមធ្យមសិស្សទាំងអស់'],
      code: {
        html: '<div class="school-app">\n  <h3>ប្រព័ន្ធគ្រប់គ្រងសិស្ស</h3>\n  <input id="stuName" placeholder="ឈ្មោះសិស្ស"> <button onclick="addStu()">+ បន្ថែម</button>\n  <ul id="stuList"></ul>\n</div>',
        css: '.school-app { padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #cbd5e1; font-family: sans-serif; } button { background: #2563eb; color: white; border: none; padding: 6px 12px; border-radius: 6px; }',
        js: 'const students = ["សុខ ដារ៉ា", "ចាន់ ស្រីនិច"];\nfunction render() {\n  document.getElementById("stuList").innerHTML = students.map((s, i) => `<li>${i+1}. ${s}</li>`).join("");\n}\nfunction addStu() {\n  const v = document.getElementById("stuName").value.trim();\n  if (v) { students.push(v); document.getElementById("stuName").value = ""; render(); }\n}\nrender();'
      }
    },
    {
      id: 'proj-html-table',
      category: 'HTML',
      title: 'Simple Table Website',
      khTitle: 'គេហទំព័រតារាងកាលវិភាគសិក្សា',
      desc: 'បង្កើតតារាងកាលវិភាគសិក្សាប្រចាំសប្តាហ៍ដោយប្រើ <table>, <thead>, <tbody>។',
      requirements: ['ប្រើ <table>, <tr>, <th>, <td>', 'បែងចែកម៉ោងសិក្សាច្បាស់លាស់'],
      steps: ['១. បង្កើតក្បាលតារាងថ្ងៃចន្ទ-សុក្រ', '២. បំពេញមុខវិជ្ជាតាមម៉ោង'],
      expected: 'តារាងកាលវិភាគស្អាត ងាយស្រួលមើល។',
      challenges: ['ប្រើ colspan សម្រាប់ម៉ោងសម្រាក'],
      code: {
        html: '<table>\n  <thead><tr><th>ម៉ោង</th><th>ចន្ទ</th><th>អង្គារ</th><th>ពុធ</th></tr></thead>\n  <tbody>\n    <tr><td>8:00</td><td>HTML5</td><td>CSS3</td><td>JavaScript</td></tr>\n    <tr><td>10:00</td><td>អនុវត្ត</td><td>Flexbox</td><td>DOM</td></tr>\n  </tbody>\n</table>',
        css: 'table { width: 100%; border-collapse: collapse; font-family: sans-serif; } th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: center; } th { background: #2563eb; color: white; }',
        js: ''
      }
    },
    {
      id: 'proj-css-login',
      category: 'CSS',
      title: 'Login and Registration Page',
      khTitle: 'ទំព័រចូលប្រើប្រាស់ Login & Register',
      desc: 'រចនាផ្ទាំង Login ទំនើបកណ្តាលអេក្រង់ដោយប្រើ Flexbox និង Box Shadow។',
      requirements: ['តម្រឹមកណ្តាលអេក្រង់', 'មាន Hover effect លើប៊ូតុង'],
      steps: ['១. បង្កើត Card .login-box', '២. តុបតែង Input និង Button'],
      expected: 'ផ្ទាំង Login ស្អាតដូចគេហទំព័រទំនើប។',
      challenges: ['បន្ថែមប៊ូតុង Show/Hide Password'],
      code: {
        html: '<div class="login-box">\n  <h2>ចូលគណនី</h2>\n  <input type="email" placeholder="អ៊ីមែល">\n  <input type="password" placeholder="ពាក្យសម្ងាត់">\n  <button onclick="alert(\'ចូលប្រើជោគជ័យ!\')">ចូលប្រព័ន្ធ</button>\n</div>',
        css: '.login-box { max-width: 300px; margin: 20px auto; padding: 24px; border-radius: 14px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); font-family: sans-serif; }\ninput { width: 100%; padding: 10px; margin: 8px 0; border: 1px solid #cbd5e1; border-radius: 8px; box-sizing: border-box; }\nbutton { width: 100%; padding: 10px; background: #7c3aed; color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }',
        js: ''
      }
    },
    {
      id: 'proj-css-gallery',
      category: 'CSS',
      title: 'Image Gallery',
      khTitle: 'វិចិត្រសាលរូបភាព Grid Gallery',
      desc: 'បង្កើត Image Gallery ដែលប្រែប្រួលតាមទំហំអេក្រង់ដោយប្រើ CSS Grid។',
      requirements: ['ប្រើ display: grid', 'ប្រើ auto-fit និង minmax'],
      steps: ['១. បង្កើត .gallery container', '២. ដាក់កាតរូបភាព ៤'],
      expected: 'Gallery រៀបជួរស្វ័យប្រវត្តិស្អាត។',
      challenges: ['បន្ថែម Zoom effect ពេលដាក់ Mouse លើ'],
      code: {
        html: '<div class="gallery">\n  <div class="pic">🌅 ភ្នំពេញ</div>\n  <div class="pic">🏛️ អង្គរវត្ត</div>\n  <div class="pic">🏖️ កំពត</div>\n  <div class="pic">🌿 មណ្ឌលគិរី</div>\n</div>',
        css: '.gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; }\n.pic { background: linear-gradient(135deg, #2563eb, #10b981); color: white; padding: 28px 10px; text-align: center; border-radius: 10px; font-weight: bold; transition: transform 0.2s; }\n.pic:hover { transform: scale(1.05); }',
        js: ''
      }
    },
    {
      id: 'proj-js-slider',
      category: 'JavaScript',
      title: 'Image Slider',
      khTitle: 'កម្មវិធីប្តូររូបភាព Image Slider',
      desc: 'បង្កើត Image/Slide Carousel ដែលអាចចុច Next / Previous ដោយ JavaScript។',
      requirements: ['រក្សាទុកទិន្នន័យ Slide ក្នុង Array', 'ប្តូរ Index ពេលចុចប៊ូតុង'],
      steps: ['១. បង្កើត Array slides', '២. សរសេរអនុគមន៍ next() និង prev()'],
      expected: 'អាចចុចរំកិល Slide ទៅមុខ និងថយក្រោយបាន។',
      challenges: ['បន្ថែម Auto-play រៀងរាល់ 3 វិនាទី'],
      code: {
        html: '<div class="slider">\n  <div id="slideBox">Slide 1: រៀន HTML5</div>\n  <button onclick="move(-1)">← មុន</button>\n  <button onclick="move(1)">បន្ទាប់ →</button>\n</div>',
        css: '.slider { text-align: center; font-family: sans-serif; } #slideBox { padding: 30px; background: #0f172a; color: #38bdf8; border-radius: 12px; font-size: 20px; font-weight: bold; margin-bottom: 10px; } button { padding: 6px 14px; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer; }',
        js: 'const slides = ["Slide 1: រៀន HTML5", "Slide 2: រៀន CSS3", "Slide 3: រៀន JavaScript"];\nlet idx = 0;\nfunction move(step) {\n  idx = (idx + step + slides.length) % slides.length;\n  document.getElementById("slideBox").textContent = slides[idx];\n}'
      }
    },
    {
      id: 'proj-final-shop',
      category: 'Final Project',
      title: 'Online Shopping Website',
      khTitle: 'គេហទំព័រលក់ទំនិញអនឡាញ (Mini E-Commerce)',
      desc: 'បង្កើតគេហទំព័រលក់ទំនិញដែលអាចចុច Add to Cart និងគណនាតម្លៃសរុបដោយ JavaScript។',
      requirements: ['បង្ហាញបញ្ជីទំនិញ', 'បូកសរុបចំនួន និងតម្លៃក្នុងកន្ត្រក'],
      steps: ['១. បង្ហាញកាតទំនិញ', '២. សរសេរអនុគមន៍ addToCart(price)'],
      expected: 'អ្នកប្រើអាចចុចទិញទំនិញ និងឃើញតម្លៃសរុបកើនឡើងភ្លាមៗ។',
      challenges: ['បន្ថែមប៊ូតុង Clear Cart'],
      code: {
        html: '<div class="shop">\n  <h3>ហាងសៀវភៅខ្មែរ (Cart: <span id="cnt">0</span> | $<span id="tot">0</span>)</h3>\n  <button onclick="add(12)">ទិញសៀវភៅ HTML ($12)</button>\n  <button onclick="add(15)">ទិញសៀវភៅ JS ($15)</button>\n</div>',
        css: '.shop { padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px; font-family: sans-serif; } button { margin: 4px; padding: 8px 12px; background: #10b981; color: white; border: none; border-radius: 6px; cursor: pointer; }',
        js: 'let count = 0, total = 0;\nfunction add(price) {\n  count++; total += price;\n  document.getElementById("cnt").textContent = count;\n  document.getElementById("tot").textContent = total;\n}'
      }
    }
  ],

  glossary: [
    { term: 'HTML (HyperText Markup Language)', kh: 'ភាសាសម្គាល់សម្រាប់បង្កើតរចនាសម្ព័ន្ធគេហទំព័រ (ចំណងជើង កថាខណ្ឌ រូបភាព តារាង)។' },
    { term: 'CSS (Cascading Style Sheets)', kh: 'ភាសាសម្រាប់តុបតែងពណ៌ ពុម្ពអក្សរ គម្លាត និងប្លង់គេហទំព័រ។' },
    { term: 'JavaScript (JS)', kh: 'ភាសា Programming ដែលធ្វើឱ្យគេហទំព័រមានអន្តរកម្ម ចលនា និងគណនាទិន្នន័យ។' },
    { term: 'DOM (Document Object Model)', kh: 'រចនាសម្ព័ន្ធដើមឈើនៃធាតុ HTML ដែល JavaScript អាចចូលកែប្រែបាន។' },
    { term: 'Tag / Element', kh: 'ស្លាកសម្គាល់ក្នុង HTML ដូចជា <h1>...</h1> ឬ <p>...</p>។' },
    { term: 'Attribute', kh: 'ព័ត៌មានបន្ថែមដាក់ក្នុង Tag បើក ដូចជា href, src, class, id។' },
    { term: 'Selector', kh: 'ការកំណត់គោលដៅធាតុ HTML ក្នុង CSS ដូចជា .class, #id, ឬ tag។' },
    { term: 'Flexbox & Grid', kh: 'ប្រព័ន្ធតម្រឹមប្លង់ទំនើបក្នុង CSS3 សម្រាប់រៀបចំធាតុលើអេក្រង់។' },
    { term: 'Responsive Design', kh: 'ការរចនាគេហទំព័រឱ្យមើលស្អាតលើគ្រប់ទំហំអេក្រង់ (ទូរស័ព្ទ Tablet និង Computer)។' },
    { term: 'LocalStorage', kh: 'ទំហំផ្ទុកទិន្នន័យក្នុង Browser ដែលមិនបាត់បង់ពេល Refresh ទំព័រ។' },
    { term: 'API (Application Programming Interface)', kh: 'ស្ពានតភ្ជាប់សម្រាប់ទាញ ឬផ្ញើទិន្នន័យរវាងកម្មវិធី និង Server។' },
    { term: 'Sandbox Iframe', kh: 'ប្រអប់ដំណើរការកូដដាច់ដោយឡែកដើម្បីសុវត្ថិភាពពីទំព័រមេ។' }
  ],

  faq: [
    {
      q: 'តើអ្នកមិនចេះអង់គ្លេសខ្លាំងអាចរៀន Web Development បានទេ?',
      a: 'បាន! គេហទំព័រនេះពន្យល់ជាភាសាខ្មែរច្បាស់លាស់ និងរក្សាពាក្យបច្ចេកទេសសំខាន់ៗជាភាសាអង់គ្លេសក្នុងវង់ក្រចក ដើម្បីឱ្យអ្នកងាយយល់ និងងាយប្រើការងារពិត។'
    },
    {
      q: 'តើត្រូវដំឡើងកម្មវិធីអ្វីខ្លះដើម្បីចាប់ផ្តើមរៀន?',
      a: 'អ្នកអាចសាកល្បងសរសេរកូដផ្ទាល់ក្នុង Code Playground លើគេហទំព័រនេះភ្លាមៗដោយមិនបាច់ដំឡើងអ្វីទាំងអស់! បើចង់សរសេរលើកុំព្យូទ័រ សូមដំឡើង Visual Studio Code។'
    },
    {
      q: 'តើវឌ្ឍនភាពនៃការសិក្សា (Progress) ត្រូវបានរក្សាទុកយ៉ាងដូចម្តេច?',
      a: 'រាល់មេរៀនដែលអ្នកបានរៀនចប់ Bookmark កំណត់ត្រា និងពិន្ទុប្រឡង ត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្តិនៅក្នុង LocalStorage នៃ Browser របស់អ្នក។'
    },
    {
      q: 'តើគ្រូបង្រៀនអាចប្រើប្រាស់គេហទំព័រនេះក្នុងថ្នាក់រៀនដោយរបៀបណា?',
      a: 'គ្រូបង្រៀនអាចបើកមេរៀននីមួយៗលើ Projector ប្រើ Playground ដើម្បីបង្ហាញលទ្ធផលផ្ទាល់ និងប្រើសំណួរត្រួតពិនិត្យចំណេះដឹង ព្រមទាំង Print មេរៀនចែកជូនសិស្ស។'
    }
  ]
};
