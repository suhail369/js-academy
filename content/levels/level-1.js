JSA.levelGuide(1, {
  overview: 'Level 1 is about **thinking like a programmer** and getting comfortable with the tools before any "real" programming concepts arrive. Students learn that a program is a list of precise instructions that run in order, meet JavaScript and find out where it is used, understand how a browser fetches and runs a web page, and tell HTML, CSS and JavaScript apart. Then they set up their coding spaces (the Academy Playground, the DevTools console and VS Code), write their first `console.log` programs, learn to show text, numbers and simple calculations, and learn to read error messages like detectives. The level ends with the Robot Introduction project. Code in this level uses **only** `console.log` with text, numbers and simple arithmetic — no variables yet (they arrive in Level 2).',
  whyItMatters: 'Everything later in the course rests on three habits formed here: **precision** (the computer does exactly what you write), **sequence** (statements run top to bottom) and **calm debugging** (errors are clues). Students who believe errors mean failure give up quickly; students who read errors as clues keep going. Level 1 also gives them a mental picture of the web — browser, server, HTML, CSS, JavaScript — that makes Level 8 (changing web pages) make sense. And it gives them the tools they will use every single lesson for the next six months.',
  goals: [
    'Explain what a program, an algorithm and a bug are, and why order and precision matter.',
    'Describe what JavaScript is (the language of the web, 1995, not Java) and name several places it is used.',
    'Explain how a browser requests a page from a server and then runs the downloaded JavaScript on the user\'s device.',
    'Say what HTML, CSS and JavaScript each do, using the house analogy (walls, paint, electricity).',
    'Use the Academy Playground (Run, Ctrl/Cmd + Enter, Console, Clear, Reset), the DevTools console and a basic VS Code project.',
    'Write `console.log` statements that show strings, numbers, calculations, several values with commas, escaped quotes and `\\n` new lines.',
    'Recognise SyntaxError, ReferenceError and TypeError, find the line number, and follow the detective routine to fix bugs.'
  ],
  prerequisites: [
    'Basic keyboard and mouse skills: typing, selecting text, copy and paste, and finding keys such as quotes, brackets and the semicolon.',
    'Comfortable reading and following multi-step instructions.',
    'Basic arithmetic: adding, subtracting, multiplying and dividing whole numbers.',
    'Access to a laptop or desktop computer with an up-to-date browser such as Chrome or Edge (VS Code needs a laptop or desktop; a Chromebook can use the Playground and DevTools).'
  ],
  keyVocabulary: [
    { term: 'program', meaning: 'A list of precise instructions that tells a computer what to do.' },
    { term: 'algorithm', meaning: 'A step-by-step plan for solving a problem or doing a task.' },
    { term: 'bug / debugging', meaning: 'A mistake in a program / finding and fixing those mistakes.' },
    { term: 'JavaScript', meaning: 'The programming language of the web; it runs in every modern browser.' },
    { term: 'browser / server', meaning: 'The app that requests and displays web pages / the always-on computer that stores and sends them.' },
    { term: 'URL', meaning: 'A web address made of a protocol, a domain name and a path.' },
    { term: 'HTML / CSS', meaning: 'The languages for a page\'s structure / a page\'s style.' },
    { term: 'console', meaning: 'The panel where `console.log` messages and error messages appear.' },
    { term: 'statement', meaning: 'One complete instruction, ending with a semicolon.' },
    { term: 'string', meaning: 'Text inside matching quotes, such as `"Hello"`.' },
    { term: 'escape character', meaning: 'The backslash `\\`, used in `\\"` (a quote inside a string) and `\\n` (a new line).' },
    { term: 'SyntaxError / ReferenceError / TypeError', meaning: 'Broken grammar / an unknown name / something used the wrong way.' }
  ],
  misconceptions: [
    { myth: 'The computer is clever and will work out what I meant.', truth: 'Computers follow instructions exactly and literally. If something is vague, missing or in the wrong order, the computer does the wrong thing without noticing.' },
    { myth: 'JavaScript is the same as Java (or a smaller version of it).', truth: 'They are completely different languages. The similar name was a marketing choice in 1995.' },
    { myth: 'JavaScript only works inside web browsers.', truth: 'Since Node.js (2009) it also runs on servers, and it powers desktop apps (like VS Code), phone apps, games and even robots.' },
    { myth: 'A web page\'s JavaScript runs on the server, far away.', truth: 'The browser downloads the JavaScript files and runs them on your own device. (Servers can run separate JavaScript with Node.js.)' },
    { myth: '`console.log` puts text on the web page.', truth: '`console.log` only writes in the console. Changing the page with JavaScript comes in Level 8.' },
    { myth: '`console.log("2 + 2")` will show 4.', truth: 'Anything in quotes is shown exactly as typed, so it shows `2 + 2`. Without quotes, `console.log(2 + 2)` shows 4.' },
    { myth: 'Getting an error means I am bad at coding.', truth: 'Every programmer gets errors every day. Error messages are clues that say what went wrong and on which line.' },
    { myth: 'If there is no error message, my program is correct.', truth: 'A program can run with no errors and still be wrong — for example, steps in the wrong order. Always check the output against what you expected.' }
  ],
  pacing: {
    explorer: 'About 2 to 2½ weeks. Take lessons 1.1 to 1.5 slowly with lots of unplugged activities (robot sandwich, browser/server role-play, house drawing), roughly one lesson per session. Spread lesson 1.6 (setup) over two sessions if needed — Playground first, VS Code later. Spend extra time on 1.7 and 1.8 with many tiny "type it, run it" wins, and let the project take two sessions using the Explorer milestone first.',
    challenger: 'About 1½ weeks. Lessons 1.1 to 1.4 can be paired up (two per session) with the challenger "going deeper" sections and questions. Move quickly to hands-on coding (1.6 to 1.8), add the order-of-operations and escape-sequence extras, and push for the Challenger stretch and several extensions in the project.'
  },
  unplugged: [
    {
      title: 'The robot sandwich',
      text: 'Bring bread (in its bag), jam, a blunt knife and a plate. The teacher plays a robot that follows instructions *exactly*. Students write or say step-by-step instructions to make a jam sandwich. Follow them literally ("put jam on the bread" → place the closed jar on the closed bag). Debrief: vague, missing or out-of-order steps are bugs. Swap roles so the students become the robot too.'
    },
    {
      title: 'Browser and server post office',
      text: 'One student is the Browser, one is the Server (or the teacher). Prepare paper "files": `index.html` (which says "I also need style.css and game.js"), `style.css` and `game.js`. The Browser writes requests on slips ("Please send /index.html"); the Server replies with the file and "200 OK", or "404 Not Found" for anything that does not exist. Count how many requests it took to "load the page".'
    },
    {
      title: 'Human JavaScript engine',
      text: 'Write `console.log` statements on index cards, one per card, including a few calculations and some with quotes around sums. Stack them in order. One student is the engine: they read the top card, say exactly what would be shown, and move to the next. Then add a "bug card" (`consol.log`) in the middle — the engine must stop and announce the error, and nothing below it is read. Finally show a card with a missing quote: the engine refuses to start at all (SyntaxError).'
    },
    {
      title: 'Build a web page house',
      text: 'Draw a house on paper in three stages: outline (HTML), colour it in (CSS), then add light switches, a doorbell and wires (JavaScript). Then hold up single lines of code on cards (`<p>Hi</p>`, `p { color: red; }`, `console.log("Hi");`) and let students stick each card onto the right part of the house.'
    }
  ],
  assessment: 'A student is ready for Level 2 when they can, without help: (1) explain in their own words what a program, an algorithm and a bug are; (2) say what HTML, CSS and JavaScript each do; (3) describe a page load in a few steps using "request" and "response"; (4) open the Playground, write several `console.log` statements and run them with the keyboard shortcut; (5) correctly predict the output of a short program that mixes strings, numbers, calculations, commas and `\\n` — especially `"2 + 2"` vs `2 + 2`; (6) read an error message, name its type and line, and fix a typo, a missing quote and a missing bracket; and (7) complete the Robot Introduction project meeting all requirements. Aim for at least 4 out of 5 on most lesson quizzes. If a student struggles mainly with typing accuracy (quotes, brackets, semicolons), give extra short "type it, run it" practice before moving on — Level 2 adds more syntax.',
  revisionPlan: 'Use the flashcards for 5 minutes at the start of each Level 2 session for the first two weeks (spaced repetition). Before starting Level 2, do a 20-minute revision session: (1) the human JavaScript engine game with a fresh set of cards; (2) a "bug zoo" where students fix five broken lines (one of each error type plus mismatched quotes and a missing comma); (3) re-take the two lowest-scoring lesson quizzes. One week later, ask them to rebuild a mini version of the robot project from memory in 10 minutes.',
  homeworkIdeas: [
    'Write a precise algorithm (at least 8 steps) for a routine at home — making a drink, feeding a pet, packing a school bag — and test it by reading it to a family member who must follow it literally.',
    'Be a JavaScript spotter: list five apps, games or websites used at home and, for each, write one front-end job and one back-end job it probably does.',
    'Draw and label a URL from a favourite (child-friendly) website, circling the protocol, domain name and path in different colours.',
    'In the Playground, write a "My Week" program: one line per day with an activity, plus a calculation of how many hours of sleep you get in a week (e.g. `9 * 7`).',
    'Write a joke program: the question on one line and the punchline after a `\\n`, with someone\'s words in escaped quotes.',
    'Make a "bug zoo" for a family member or friend: write three short programs, each with a different error, and explain the error messages to them.'
  ]
});
