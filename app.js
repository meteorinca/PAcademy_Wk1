/* ═══════════════════════════════════════════════════════════
   Python Academy — app.js
   Lesson engine + Pyodide integration + Robot bridge
   Fully self-contained: loads Pyodide dynamically
   ═══════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────
//  LESSON DATA — Week 1: Hello, Python
// ─────────────────────────────────────────
const WEEK_1_LESSONS = [
  {
    id: 1,
    title: "📡 First Transmission",
    filename: "mission_01.py",
    body: `
      <p>Every space mission starts with a simple radio check. Before NASA launches a rocket, they send a test signal to confirm <strong>everything is working</strong>.</p>
      <p>In Python, your first "radio check" is the <code>print()</code> function. It sends a message to your console — Mission Control's communication screen.</p>
      <div class="concept-card">
        <h3>🧠 New Concept: print()</h3>
        <p><code>print()</code> displays whatever you put inside the parentheses. Text goes in quotes: <code>print("Hello!")</code></p>
      </div>
      <div class="task-box">
        <h3>🎯 Your Task</h3>
        <p>Run the code below to send your first transmission. Hit the green <strong>Run</strong> button or press <strong>Ctrl+Enter</strong>.</p>
      </div>
      <p><strong>Expected output:</strong></p>
      <div class="expected-output">Hello, Mission Control!</div>
    `,
    starter: `# Your first Python transmission!\nprint("Hello, Mission Control!")`,
    validate: (output) => output.trim() === "Hello, Mission Control!",
    success: "Transmission received! You just ran real Python code. 🛰️",
    hint: `Just click the <strong>▶ Run</strong> button! The code is already written for you. This one's a freebie.`,
  },
  {
    id: 2,
    title: "🏷️ Mission Variables",
    filename: "mission_02.py",
    body: `
      <p>Every astronaut has a callsign — a short name used on the radio. <strong>Neil Armstrong</strong> was "Commander." <strong>Buzz Aldrin</strong> was "Lunar Module Pilot."</p>
      <p>In Python, we store information using <strong>variables</strong>. A variable is a name that holds a value, just like a callsign holds an identity.</p>
      <div class="concept-card">
        <h3>🧠 New Concept: Variables</h3>
        <p>Create a variable with <code>=</code> (the equals sign).<br>
        <code>callsign = "Eagle"</code> stores the text <code>"Eagle"</code> in a variable named <code>callsign</code>.</p>
      </div>
      <div class="task-box">
        <h3>🎯 Your Task</h3>
        <p>Change the <code>pilot</code> variable to <strong>your own name</strong>, then run the code.</p>
      </div>
    `,
    starter: `# Give yourself a pilot name!\npilot = "Eagle"\nprint("This is " + pilot + ", reporting for duty!")`,
    validate: (output) => {
      const trimmed = output.trim();
      return trimmed.startsWith("This is ") && trimmed.endsWith(", reporting for duty!") && trimmed !== "This is Eagle, reporting for duty!";
    },
    validateMessage: 'Almost! Change <code>"Eagle"</code> to your own name — make it personal!',
    success: "Variable set! Your callsign is locked in. 🎖️",
    hint: `Replace <code>"Eagle"</code> with your name in quotes. For example: <code>pilot = "Alex"</code>. Keep the quotes!`,
  },
  {
    id: 3,
    title: "🔢 Mission Math",
    filename: "mission_03.py",
    body: `
      <p>NASA runs calculations constantly — fuel levels, speed, distance to target. Python is a <strong>superb calculator</strong> and handles all of this effortlessly.</p>
      <p>Numbers in Python don't need quotes. You can do math with <code>+</code> <code>-</code> <code>*</code> <code>/</code> just like a calculator.</p>
      <div class="concept-card">
        <h3>🧠 New Concept: Numbers & Math</h3>
        <p><code>speed = 100</code> stores the number 100.<br>
        <code>fuel = 75.5</code> stores a decimal number.<br>
        <code>total = speed + fuel</code> does math and stores the result.</p>
      </div>
      <div class="task-box">
        <h3>🎯 Your Task</h3>
        <p>The code calculates your robot's battery life. <strong>Change the <code>battery</code> value</strong> to any number between 1 and 100, then run it to see the calculation.</p>
      </div>
    `,
    starter: `# Robot battery calculator\nbattery = 85\nhours = battery / 10\n\nprint("Battery level: " + str(battery) + "%")\nprint("Estimated runtime: " + str(hours) + " hours")`,
    validate: (output) => {
      const lines = output.trim().split('\n');
      return lines.length === 2 &&
             lines[0].startsWith("Battery level:") &&
             lines[1].startsWith("Estimated runtime:") &&
             !lines[0].includes("85%");
    },
    validateMessage: "Change the <code>battery</code> value to a different number!",
    success: "Math checks out! Python is your new mission calculator. 🧮",
    hint: `Change <code>battery = 85</code> to any other number, like <code>battery = 42</code>. The <code>str()</code> function converts a number to text so we can print it.`,
  },
  {
    id: 4,
    title: "✉️ Building Messages",
    filename: "mission_04.py",
    body: `
      <p>Real mission logs combine data from many sources into one readable message. Python has a powerful tool for this called <strong>f-strings</strong> (formatted strings).</p>
      <p>Instead of messy <code>+</code> concatenation, you put an <code>f</code> before your quotes and use <code>{curly braces}</code> to insert variables.</p>
      <div class="concept-card">
        <h3>🧠 New Concept: f-strings</h3>
        <p><code>f"Hello, {name}!"</code> inserts the value of <code>name</code> into the string. Much cleaner than <code>"Hello, " + name + "!"</code></p>
      </div>
      <div class="task-box">
        <h3>🎯 Your Task</h3>
        <p>Complete the mission log by <strong>filling in your details</strong> — change the pilot name and mission name, then run it.</p>
      </div>
      <p><strong>Your output should look like:</strong></p>
      <div class="expected-output">═══ MISSION LOG ═══<br>Pilot: [Your Name]<br>Mission: [Your Mission]<br>Status: GO for launch!<br>═══════════════════</div>
    `,
    starter: `# Build a mission log with f-strings\npilot = "YOUR_NAME"\nmission = "YOUR_MISSION"\nstatus = "GO for launch!"\n\nprint("═══ MISSION LOG ═══")\nprint(f"Pilot: {pilot}")\nprint(f"Mission: {mission}")\nprint(f"Status: {status}")\nprint("═══════════════════")`,
    validate: (output) => {
      const lines = output.trim().split('\n');
      return lines.length === 5 &&
             lines[0].includes("MISSION LOG") &&
             lines[1].startsWith("Pilot:") &&
             !lines[1].includes("YOUR_NAME") &&
             lines[2].startsWith("Mission:") &&
             !lines[2].includes("YOUR_MISSION");
    },
    validateMessage: "Replace <code>YOUR_NAME</code> and <code>YOUR_MISSION</code> with real values!",
    success: "Mission log filed! f-strings are a Python superpower. 📋",
    hint: `Replace <code>"YOUR_NAME"</code> with your name and <code>"YOUR_MISSION"</code> with something fun, like <code>"Operation Robot Dog"</code>. Keep the quotes!`,
  },
  {
    id: 5,
    title: "🤖 Robot Contact",
    filename: "mission_05.py",
    body: `
      <p>This is it — <strong>the moment your code talks to a real machine.</strong></p>
      <p>Everything you've learned — <code>print()</code>, variables, f-strings — comes together. Now instead of printing to the console, you'll send commands to your robot dog.</p>
      <div class="concept-card">
        <h3>🧠 New Concept: Importing Modules</h3>
        <p><code>from robot import Dog</code> loads the robot control module.<br>
        <code>my_dog = Dog("name")</code> creates a connection to your robot.<br>
        Think of it like tuning a radio to the right frequency.</p>
      </div>
      <div class="task-box">
        <h3>🎯 Your Task</h3>
        <p>Give your robot a name and make it speak! Change <code>"Spark"</code> to whatever you want, then run the code.</p>
      </div>
      <p>💡 <strong>No robot connected?</strong> That's OK! The code will still run in simulation mode — you'll see what the robot <em>would</em> do.</p>
    `,
    starter: `# Make your robot speak!\nfrom robot import Dog\n\nmy_dog = Dog("Spark")\nmy_dog.set_face("happy")\nmy_dog.say("Hello! My name is " + my_dog.name)`,
    validate: (output) => {
      return output.includes("[Robot]") && output.includes("say:");
    },
    success: "Your robot responded! You just bridged software and hardware. 🌉",
    hint: `Change <code>"Spark"</code> to any name you like. The robot will introduce itself with that name. If no robot is connected, you'll see simulated output in the console.`,
  },
  {
    id: 6,
    title: "🚀 Final Challenge: Custom Intro",
    filename: "challenge_01.py",
    body: `
      <p>You've learned <code>print()</code>, variables, f-strings, and robot commands. Now put it all together.</p>
      <div class="task-box" style="border-color: var(--gold); background: linear-gradient(135deg, rgba(245,200,66,0.08), rgba(167,139,250,0.05));">
        <h3 style="color: var(--gold);">🏆 Challenge</h3>
        <p>Write a program that makes your robot:</p>
        <p>1. Set a face (happy, curious, excited, sleepy, or silly)<br>
           2. Say at least <strong>two different things</strong><br>
           3. Wave hello<br>
           4. Print a mission log to the console using <strong>f-strings</strong></p>
      </div>
      <p>There's no single right answer — be creative! Use everything you've learned.</p>
      <p>💡 Available robot commands:</p>
      <div class="expected-output">my_dog.say("text")      — speak<br>my_dog.set_face("name") — change face<br>my_dog.wave()           — wave hello<br>my_dog.name             — get the name</div>
    `,
    starter: `# 🏆 Final Challenge: Build your robot's intro routine!\nfrom robot import Dog\n\n# Create your robot with a custom name\nmy_dog = Dog("YOUR_NAME_HERE")\n\n# Your code here! Make the robot:\n# 1. Set a face\n# 2. Say two things\n# 3. Wave\n# 4. Print a mission log with f-strings\n`,
    validate: (output) => {
      // Must have at least 2 robot say commands and 1 print output
      const robotSays = (output.match(/\[Robot\].*say:/g) || []).length;
      const hasPrint = output.split('\n').some(l => !l.trim().startsWith('[Robot]') && !l.trim().startsWith('[Sim]') && l.trim().length > 0);
      return robotSays >= 2 && hasPrint;
    },
    validateMessage: "Make sure your robot says at least <strong>two things</strong> and you <code>print()</code> a mission log!",
    success: "Week 1 COMPLETE! You've earned your Python Pioneer badge! 🎖️🐍",
    hint: `Here's a starting structure:<br><code>my_dog.set_face("excited")</code><br><code>my_dog.say("First thing")</code><br><code>my_dog.say("Second thing")</code><br><code>my_dog.wave()</code><br><code>print(f"Mission log: {my_dog.name} is ready!")</code>`,
    isChallenge: true,
  },
];


// ─────────────────────────────────────────
//  ROBOT BRIDGE
//  Intercepts Python robot commands → HTTP
// ─────────────────────────────────────────
const RobotBridge = {
  ip: null,
  connected: false,
  simulationMode: true,

  connect(ip) {
    this.ip = ip;
    return this._checkConnection();
  },

  async _checkConnection() {
    if (!this.ip) return false;
    try {
      const ctrl = new AbortController();
      const timeout = setTimeout(() => ctrl.abort(), 2000);
      const res = await fetch(`http://${this.ip}/status`, { signal: ctrl.signal });
      clearTimeout(timeout);
      if (res.ok) {
        this.connected = true;
        this.simulationMode = false;
        this._updateStatusUI(true);
        return true;
      }
    } catch (e) { /* Robot not reachable */ }
    this.connected = false;
    this.simulationMode = true;
    this._updateStatusUI(false);
    return false;
  },

  async sendCommand(endpoint, params = {}) {
    if (this.simulationMode) return { simulated: true };
    try {
      const url = new URL(`http://${this.ip}/${endpoint}`);
      Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
      const res = await fetch(url.toString(), { method: 'GET' });
      return await res.json().catch(() => ({ ok: true }));
    } catch (e) {
      return { error: e.message };
    }
  },

  say(text) {
    appendConsole(`[Robot] 🔊 say: "${text}"`, 'robot-msg');
    if (!this.simulationMode) {
      this.sendCommand('say', { text });
    } else {
      appendConsole(`  [Sim] Would send voice command to robot`, 'robot-msg');
    }
  },

  setFace(face) {
    appendConsole(`[Robot] 😊 set_face: "${face}"`, 'robot-msg');
    if (!this.simulationMode) {
      this.sendCommand('face', { name: face });
    } else {
      appendConsole(`  [Sim] Would change robot face to "${face}"`, 'robot-msg');
    }
  },

  wave() {
    appendConsole(`[Robot] 🐾 wave!`, 'robot-msg');
    if (!this.simulationMode) {
      this.sendCommand('wave');
    } else {
      appendConsole(`  [Sim] Would make robot wave`, 'robot-msg');
    }
  },

  _updateStatusUI(isConnected) {
    const dot = document.querySelector('.status-robot-dot');
    const text = document.querySelector('.status-robot-text');
    if (!dot || !text) return;
    if (isConnected) {
      dot.className = 'status-robot-dot connected';
      text.textContent = `Robot: ${this.ip}`;
    } else {
      dot.className = 'status-robot-dot disconnected';
      text.textContent = 'Robot: Simulation mode';
    }
  }
};


// ─────────────────────────────────────────
//  PYODIDE LOADER — Dynamic, with retries
// ─────────────────────────────────────────
const PYODIDE_CDNS = [
  "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/",
  "https://pyodide-cdn2.iodide.io/v0.25.0/full/",
];

let pyodide = null;
let pyodideReady = false;
let pyodideLoading = false;       // prevents double-init
let pendingRunResolve = null;      // queued run while loading

/** Inject the Pyodide <script> tag and wait for it to define loadPyodide */
function loadPyodideScript(baseURL) {
  return new Promise((resolve, reject) => {
    // Remove any previous attempt
    const old = document.getElementById('pyodide-script');
    if (old) old.remove();

    const script = document.createElement('script');
    script.id = 'pyodide-script';
    script.src = baseURL + 'pyodide.js';
    script.onload = () => {
      if (typeof loadPyodide === 'function') resolve(baseURL);
      else reject(new Error('pyodide.js loaded but loadPyodide not found'));
    };
    script.onerror = () => reject(new Error(`Failed to fetch ${script.src}`));
    document.head.appendChild(script);
  });
}

/** Main init: try CDNs, set up bridge, hide overlay when ready */
async function initPyodide() {
  if (pyodideLoading || pyodideReady) return;
  pyodideLoading = true;

  const bar = document.getElementById('loading-bar');
  const status = document.getElementById('loading-status');
  const overlay = document.getElementById('loading-overlay');
  const runBtn = document.getElementById('btn-run');

  // Disable Run while loading
  runBtn.classList.add('loading');
  runBtn.setAttribute('disabled', 'true');

  let usedCDN = null;

  // ── Step 1: Load the Pyodide script from a CDN ──
  for (const cdn of PYODIDE_CDNS) {
    try {
      bar.style.width = '10%';
      status.textContent = 'Downloading Python runtime…';
      console.log('[PyAcademy] Trying CDN:', cdn);
      usedCDN = await loadPyodideScript(cdn);
      console.log('[PyAcademy] Script loaded from', cdn);
      break;
    } catch (e) {
      console.warn('[PyAcademy] CDN failed:', cdn, e.message);
    }
  }

  if (!usedCDN) {
    showLoadError('Could not download the Python runtime. Check your internet connection.', bar, status, overlay);
    pyodideLoading = false;
    return;
  }

  // ── Step 2: Initialize Pyodide ──
  try {
    bar.style.width = '30%';
    status.textContent = 'Initializing Python engine…';

    pyodide = await loadPyodide({ indexURL: usedCDN });

    bar.style.width = '65%';
    status.textContent = 'Setting up robot bridge…';

    // Register JS bridge so Python can call our robot methods
    pyodide.registerJsModule("_robot_bridge", {
      say:       (text) => RobotBridge.say(text),
      set_face:  (face) => RobotBridge.setFace(face),
      wave:      ()     => RobotBridge.wave(),
      get_connected: () => RobotBridge.connected,
    });

    bar.style.width = '80%';
    status.textContent = 'Installing robot module…';

    // Write the `robot` package into Pyodide's virtual filesystem
    const robotModuleCode = [
      '"""',
      'robot.py — Your robot control module.',
      'This module lets you control your robot dog from Python.',
      '"""',
      'import _robot_bridge',
      '',
      'class Dog:',
      '    """Your robot dog! Create one with: my_dog = Dog(\\"name\\")"""',
      '    ',
      '    def __init__(self, name="Robot"):',
      '        self.name = name',
      '        print(f"[Robot] \\U0001f916 Connected to robot: {name}")',
      '    ',
      '    def say(self, text):',
      '        """Make the robot speak. Example: my_dog.say(\'Hello!\')"""',
      '        _robot_bridge.say(str(text))',
      '    ',
      '    def set_face(self, face):',
      '        """Change the robot\'s face. Options: happy, curious, sleepy, excited, silly"""',
      '        _robot_bridge.set_face(str(face))',
      '    ',
      '    def wave(self):',
      '        """Make the robot wave its paw!"""',
      '        _robot_bridge.wave()',
      '    ',
      '    def __repr__(self):',
      '        return f"Dog(name=\'{self.name}\')"',
    ].join('\n');

    pyodide.FS.writeFile("/home/pyodide/robot.py", robotModuleCode, { encoding: "utf8" });

    bar.style.width = '92%';
    status.textContent = 'Running self-check…';

    // Self-test: make sure import works
    await pyodide.runPythonAsync('import robot');

    // ── Done! ──
    bar.style.width = '100%';
    status.textContent = 'All systems go! ✓';
    pyodideReady = true;
    pyodideLoading = false;

    // Enable Run button
    runBtn.removeAttribute('disabled');
    runBtn.classList.remove('loading');

    // Update console
    appendConsole('▸ Python 3.11 (Pyodide) — Ready ✓', 'stdout');

    // Smooth hide
    setTimeout(() => overlay.classList.add('hidden'), 600);

    // If someone tried to run while we were loading, run now
    if (pendingRunResolve) {
      const fn = pendingRunResolve;
      pendingRunResolve = null;
      fn();
    }

  } catch (err) {
    console.error('[PyAcademy] Pyodide init error:', err);
    showLoadError(`Python engine error: ${err.message}`, bar, status, overlay);
    pyodideLoading = false;
  }
}

function showLoadError(message, bar, status, overlay) {
  bar.style.width = '100%';
  bar.style.background = '#f87171';
  status.textContent = message;

  // Add retry button if not already there
  if (!document.getElementById('retry-btn')) {
    const retryBtn = document.createElement('button');
    retryBtn.id = 'retry-btn';
    retryBtn.textContent = '🔄 Retry';
    retryBtn.style.cssText = 'margin-top:16px; padding:10px 24px; font-weight:600; font-size:0.9rem; border-radius:8px; background:rgba(255,255,255,0.1); color:#e8ecf4; border:1px solid rgba(255,255,255,0.15); cursor:pointer;';
    retryBtn.addEventListener('click', () => {
      retryBtn.remove();
      bar.style.background = '';
      bar.style.width = '0%';
      status.textContent = 'Retrying…';
      overlay.classList.remove('hidden');
      pyodideLoading = false;
      pyodideReady = false;
      pyodide = null;
      initPyodide();
    });
    document.querySelector('.loading-content').appendChild(retryBtn);
  }
}


// ─────────────────────────────────────────
//  PYTHON RUNNER
// ─────────────────────────────────────────
async function runPython(code) {
  // If Pyodide is still loading, wait for it (up to 30s)
  if (!pyodideReady && pyodideLoading) {
    appendConsole('⏳ Python is still loading, please wait…', 'stdout');
    await new Promise((resolve) => {
      pendingRunResolve = resolve;
      // Timeout safety net
      setTimeout(() => {
        if (pendingRunResolve === resolve) {
          pendingRunResolve = null;
          resolve();
        }
      }, 30000);
    });
  }

  if (!pyodideReady) {
    appendConsole('⚠ Python engine failed to load. Click Retry in the loading screen or refresh the page.', 'stderr');
    return '';
  }

  let output = '';

  // Capture stdout / stderr
  pyodide.setStdout({
    batched: (text) => {
      output += text + '\n';
      appendConsole(text, 'stdout');
    }
  });
  pyodide.setStderr({
    batched: (text) => {
      output += text + '\n';
      appendConsole(text, 'stderr');
    }
  });

  try {
    await pyodide.runPythonAsync(code);
  } catch (err) {
    const rawMsg = err.message || String(err);
    // Clean up the traceback to show only the Python-relevant parts
    const lines = rawMsg.split('\n');
    const cleanLines = [];
    let inTraceback = false;
    for (const line of lines) {
      if (line.startsWith('Traceback')) { inTraceback = true; cleanLines.push(line); continue; }
      if (inTraceback) {
        // Skip pyodide/wasm internal frames
        if (line.includes('/lib/python') || line.includes('pyodide') || line.includes('wasm')) continue;
        cleanLines.push(line);
      } else {
        cleanLines.push(line);
      }
    }
    const cleanMsg = cleanLines.join('\n').trim() || rawMsg;
    output += cleanMsg + '\n';
    appendConsole(cleanMsg, 'stderr');
  }

  return output;
}


// ─────────────────────────────────────────
//  CONSOLE
// ─────────────────────────────────────────
function getConsoleEl() {
  return document.getElementById('console-output');
}

function appendConsole(text, className = 'stdout') {
  const el = getConsoleEl();
  if (!el) return;
  const line = document.createElement('div');
  line.className = `console-line ${className}`;
  line.textContent = text;
  el.appendChild(line);
  el.scrollTop = el.scrollHeight;
}

function clearConsole() {
  const el = getConsoleEl();
  if (el) el.innerHTML = '';
}


// ─────────────────────────────────────────
//  CODE EDITOR (CodeMirror)
// ─────────────────────────────────────────
let editor = null;

function initEditor() {
  const container = document.getElementById('editor-container');
  if (!container) return;

  editor = CodeMirror(container, {
    value: '',
    mode: 'python',
    theme: 'material-darker',
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    matchBrackets: true,
    autoCloseBrackets: true,
    lineWrapping: true,
    styleActiveLine: true,
    viewportMargin: Infinity,
    extraKeys: {
      'Ctrl-Enter': () => handleRun(),
      'Cmd-Enter': () => handleRun(),
      'Tab': (cm) => {
        if (cm.somethingSelected()) cm.indentSelection('add');
        else cm.replaceSelection('    ', 'end');
      }
    }
  });
}


// ─────────────────────────────────────────
//  LESSON ENGINE
// ─────────────────────────────────────────
let currentExercise = 0;
let exerciseCompleted = new Array(WEEK_1_LESSONS.length).fill(false);
const STORAGE_KEY = 'pythonAcademy_week1_progress';

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.completed)) {
      exerciseCompleted = saved.completed;
      currentExercise = saved.currentExercise || 0;
      if (currentExercise >= WEEK_1_LESSONS.length) currentExercise = WEEK_1_LESSONS.length - 1;
    }
  } catch (e) { /* ignore corrupt data */ }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      completed: exerciseCompleted,
      currentExercise,
    }));
  } catch (e) { /* quota exceeded — not critical */ }
}

function renderProgressDots() {
  const container = document.getElementById('nav-progress');
  if (!container) return;
  container.innerHTML = '';
  WEEK_1_LESSONS.forEach((lesson, i) => {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    if (exerciseCompleted[i]) dot.classList.add('completed');
    if (i === currentExercise) dot.classList.add('active');
    dot.title = `Exercise ${i + 1}: ${lesson.title}`;
    dot.addEventListener('click', () => {
      if (i <= currentExercise || exerciseCompleted[i]) navigateTo(i);
    });
    container.appendChild(dot);
  });
}

function navigateTo(index) {
  currentExercise = index;
  renderExercise();
  saveProgress();
}

function renderExercise() {
  const lesson = WEEK_1_LESSONS[currentExercise];
  if (!lesson || !editor) return;

  // Header
  const numEl = document.getElementById('exercise-number');
  const titleEl = document.getElementById('exercise-title');
  if (numEl) numEl.textContent = `EXERCISE ${lesson.id} of ${WEEK_1_LESSONS.length}`;
  if (titleEl) titleEl.textContent = lesson.title;

  // Body
  const bodyEl = document.getElementById('exercise-body');
  if (bodyEl) bodyEl.innerHTML = lesson.body;

  // Editor
  editor.setValue(lesson.starter);
  const tabName = document.getElementById('editor-tab-name');
  if (tabName) tabName.textContent = lesson.filename;

  // Delay focus so CodeMirror renders properly
  requestAnimationFrame(() => {
    editor.refresh();
    editor.focus();
    editor.setCursor(editor.lineCount(), 0);
  });

  // Hint
  const hintSection = document.getElementById('hint-section');
  const hintContent = document.getElementById('hint-content');
  const hintToggle = document.getElementById('hint-toggle');
  if (lesson.hint && hintSection) {
    hintSection.style.display = 'block';
    if (hintContent) { hintContent.style.display = 'none'; hintContent.innerHTML = lesson.hint; }
    if (hintToggle) hintToggle.innerHTML = '<span class="hint-icon">💡</span> Show Hint';
  } else if (hintSection) {
    hintSection.style.display = 'none';
  }

  // Reset success
  const successEl = document.getElementById('success-message');
  if (successEl) successEl.style.display = 'none';

  // Console
  clearConsole();
  if (pyodideReady) {
    appendConsole(`▸ Exercise ${lesson.id}: ${lesson.title.replace(/^[^\s]+\s/, '')}`, 'stdout');
  } else {
    appendConsole('⏳ Python engine is loading…', 'stdout');
  }

  renderProgressDots();

  const scroll = document.getElementById('lesson-scroll');
  if (scroll) scroll.scrollTop = 0;
}


let isRunning = false;

async function handleRun() {
  if (isRunning) return; // prevent double-runs
  isRunning = true;

  const code = editor.getValue();
  const lesson = WEEK_1_LESSONS[currentExercise];
  const runBtn = document.getElementById('btn-run');

  // Visual feedback
  runBtn.classList.add('running');
  runBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2l10 6-10 6V2z" fill="currentColor"/></svg> Running…`;

  clearConsole();
  appendConsole('▸ Running…', 'stdout');

  const output = await runPython(code);

  // Reset button
  runBtn.classList.remove('running');
  runBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2l10 6-10 6V2z" fill="currentColor"/></svg> Run`;
  isRunning = false;

  // Don't validate if there was no output (engine error)
  if (!output && !pyodideReady) return;

  // Validate
  if (lesson.validate(output)) {
    exerciseCompleted[currentExercise] = true;
    saveProgress();
    renderProgressDots();

    appendConsole('', 'stdout');
    appendConsole('✅ ' + lesson.success, 'success');

    // Show success in lesson panel
    const successEl = document.getElementById('success-message');
    const successText = document.getElementById('success-text');
    if (successEl && successText) {
      successText.textContent = lesson.success;
      successEl.style.display = 'block';
    }

    // Update next button label
    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) {
      if (currentExercise < WEEK_1_LESSONS.length - 1) {
        nextBtn.innerHTML = 'Next Exercise <span class="btn-arrow">→</span>';
      } else {
        nextBtn.innerHTML = 'Complete Week 1 <span class="btn-arrow">🎖️</span>';
      }
    }

    // Scroll lesson panel to success
    const lessonScroll = document.getElementById('lesson-scroll');
    if (lessonScroll) {
      setTimeout(() => lessonScroll.scrollTo({ top: lessonScroll.scrollHeight, behavior: 'smooth' }), 150);
    }

    // Confetti on challenges
    if (lesson.isChallenge || currentExercise === WEEK_1_LESSONS.length - 1) {
      fireConfetti();
    }

  } else if (lesson.validateMessage) {
    appendConsole('', 'stdout');
    const msgEl = document.createElement('div');
    msgEl.className = 'console-line error';
    msgEl.innerHTML = '⚠ ' + lesson.validateMessage;
    getConsoleEl().appendChild(msgEl);
  }
}


function handleNext() {
  if (currentExercise < WEEK_1_LESSONS.length - 1) {
    currentExercise++;
    saveProgress();
    renderExercise();
  } else {
    showWeekComplete();
  }
}

function handleReset() {
  const lesson = WEEK_1_LESSONS[currentExercise];
  if (!lesson || !editor) return;
  editor.setValue(lesson.starter);
  editor.focus();
}


// ─────────────────────────────────────────
//  WEEK COMPLETE SCREEN
// ─────────────────────────────────────────
function showWeekComplete() {
  const completedCount = exerciseCompleted.filter(Boolean).length;
  const overlay = document.createElement('div');
  overlay.className = 'week-complete-overlay';
  overlay.innerHTML = `
    <div class="week-complete-card">
      <div class="week-complete-badge">🎖️</div>
      <h1 class="week-complete-title">Week 1 Complete!</h1>
      <p class="week-complete-text">
        You've learned <strong>print()</strong>, <strong>variables</strong>, <strong>f-strings</strong>, and how to <strong>command your robot</strong> — all in Python.
        That's real programming. NASA would be proud.
      </p>
      <div class="week-complete-stats">
        <div class="week-complete-stat">
          <div class="week-complete-stat-num">${completedCount}</div>
          <div class="week-complete-stat-label">Exercises</div>
        </div>
        <div class="week-complete-stat">
          <div class="week-complete-stat-num">4</div>
          <div class="week-complete-stat-label">Concepts</div>
        </div>
        <div class="week-complete-stat">
          <div class="week-complete-stat-num">1</div>
          <div class="week-complete-stat-label">Robot Connected</div>
        </div>
      </div>
      <p class="week-complete-text" style="font-weight:600; color:var(--gold);">
        Week 2: Logic & Loops — Coming soon!
      </p>
      <button class="btn btn-next" onclick="this.closest('.week-complete-overlay').remove()">
        Review Exercises <span class="btn-arrow">←</span>
      </button>
    </div>
  `;
  document.body.appendChild(overlay);
  fireConfetti();
}


// ─────────────────────────────────────────
//  CONFETTI 🎉
// ─────────────────────────────────────────
function fireConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#22d1c3', '#f5c842', '#a78bfa', '#4ade80', '#f87171', '#60a5fa'];

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 100,
      vx: (Math.random() - 0.5) * 8,
      vy: -(Math.random() * 18 + 8),
      size: Math.random() * 8 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 12,
      gravity: 0.25,
      opacity: 1,
    });
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of particles) {
      p.x += p.vx;
      p.vy += p.gravity;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.opacity -= 0.008;
      if (p.opacity > 0) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
        ctx.restore();
      }
    }
    frame++;
    if (alive && frame < 200) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}


// ─────────────────────────────────────────
//  RESIZE HANDLE
// ─────────────────────────────────────────
function initResize() {
  const handle = document.getElementById('resize-handle');
  const lessonPanel = document.getElementById('lesson-panel');
  if (!handle || !lessonPanel) return;
  let isDragging = false;

  handle.addEventListener('mousedown', (e) => {
    isDragging = true;
    handle.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const newWidth = e.clientX;
    const minW = 280, maxW = window.innerWidth * 0.6;
    if (newWidth >= minW && newWidth <= maxW) {
      lessonPanel.style.width = newWidth + 'px';
      if (editor) editor.refresh();
    }
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      handle.classList.remove('dragging');
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
  });
}


// ─────────────────────────────────────────
//  ROBOT CONNECTION MODAL
// ─────────────────────────────────────────
function initConnectionModal() {
  const overlay   = document.getElementById('modal-overlay');
  const ipInput   = document.getElementById('robot-ip');
  const connectBtn= document.getElementById('btn-do-connect');
  const skipBtn   = document.getElementById('btn-skip-connect');
  const closeBtn  = document.getElementById('modal-close');
  const openBtn   = document.getElementById('btn-connect-robot');
  if (!overlay || !openBtn) return;

  const closeModal = () => { overlay.style.display = 'none'; };

  openBtn.addEventListener('click', () => {
    overlay.style.display = 'flex';
    if (ipInput) { ipInput.value = RobotBridge.ip || ''; setTimeout(() => ipInput.focus(), 100); }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (skipBtn) skipBtn.addEventListener('click', () => {
    RobotBridge.simulationMode = true;
    RobotBridge._updateStatusUI(false);
    closeModal();
  });
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

  if (connectBtn && ipInput) {
    connectBtn.addEventListener('click', async () => {
      const ip = ipInput.value.trim();
      if (!ip) return;

      connectBtn.textContent = 'Connecting…';
      connectBtn.disabled = true;

      const dot = document.querySelector('.status-robot-dot');
      if (dot) dot.className = 'status-robot-dot connecting';
      const txt = document.querySelector('.status-robot-text');
      if (txt) txt.textContent = `Connecting to ${ip}…`;

      const success = await RobotBridge.connect(ip);

      connectBtn.innerHTML = '<span class="btn-icon">📡</span> Connect';
      connectBtn.disabled = false;

      if (success) {
        closeModal();
        appendConsole(`[System] ✅ Connected to robot at ${ip}`, 'success');
      } else {
        if (ipInput) { ipInput.style.borderColor = 'var(--red)'; setTimeout(() => { ipInput.style.borderColor = ''; }, 2000); }
        RobotBridge.simulationMode = true;
        RobotBridge._updateStatusUI(false);
        appendConsole(`[System] ⚠ Could not reach robot at ${ip}. Running in simulation mode.`, 'stderr');
      }
    });

    ipInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') connectBtn.click(); });
  }
}


// ─────────────────────────────────────────
//  HINT TOGGLE
// ─────────────────────────────────────────
function initHintToggle() {
  const toggle = document.getElementById('hint-toggle');
  if (!toggle) return;
  toggle.addEventListener('click', () => {
    const content = document.getElementById('hint-content');
    if (!content) return;
    if (content.style.display === 'none') {
      content.style.display = 'block';
      toggle.innerHTML = '<span class="hint-icon">💡</span> Hide Hint';
    } else {
      content.style.display = 'none';
      toggle.innerHTML = '<span class="hint-icon">💡</span> Show Hint';
    }
  });
}


// ─────────────────────────────────────────
//  INIT — everything starts here
// ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // 1. Editor first (instant, no network)
  initEditor();

  // 2. UI handlers
  initResize();
  initConnectionModal();
  initHintToggle();

  // 3. Wire buttons
  const runBtn   = document.getElementById('btn-run');
  const resetBtn = document.getElementById('btn-reset');
  const nextBtn  = document.getElementById('btn-next');
  const clearBtn = document.getElementById('btn-clear-console');

  if (runBtn)   runBtn.addEventListener('click', handleRun);
  if (resetBtn) resetBtn.addEventListener('click', handleReset);
  if (nextBtn)  nextBtn.addEventListener('click', handleNext);
  if (clearBtn) clearBtn.addEventListener('click', clearConsole);

  // 4. Load progress & render the first exercise
  loadProgress();
  renderExercise();

  // 5. Robot status
  RobotBridge._updateStatusUI(false);

  // 6. Start loading Pyodide (async — won't block the UI)
  initPyodide();
});
