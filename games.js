<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>StudyChase - Social Studies, Math, Science, Language Arts, Spanish, French, More</title>
  <link id="favicon" rel="icon" href="">
  <link rel="preconnect" href="https://googleapis.com">
  <link rel="preconnect" href="https://gstatic.com" crossorigin>
  <link href="https://googleapis.com" rel="stylesheet">
  <style>
    :root {
      --bg: #0b0f19;
      --surface: #131a2a;
      --surface-hover: #1a2338;
      --border: #232d42;
      --accent: #6366f1;
      --accent-hover: #4f46e5;
      --text: #f8fafc;
      --muted: #94a3b8;
      --shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
    }
    body.theme-light {
      --bg: #f8fafc;
      --surface: #ffffff;
      --surface-hover: #f1f5f9;
      --border: #e2e8f0;
      --accent: #4f46e5;
      --accent-hover: #4338ca;
      --text: #0f172a;
      --muted: #64748b;
      --shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06);
    }
    body.theme-hacker {
      --bg: #050505;
      --surface: #0d1117;
      --surface-hover: #161b22;
      --border: #1f6feb;
      --accent: #2ea043;
      --accent-hover: #238636;
      --text: #58a6ff;
      --muted: #8b949e;
      --shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.7);
    }
    * { box-sizing: border-box; }
    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      margin: 0;
      padding: 1.5rem;
      transition: background-color 0.25s ease, color 0.25s ease;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      max-width: 1180px;
      margin: 0 auto 2rem auto;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border);
    }
    .brand h1 {
      font-family: 'Pacifico', cursive;
      font-weight: 400;
      font-size: 2.1rem;
      margin: 0;
      background: linear-gradient(135deg, #818cf8, #c084fc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      line-height: 1.2;
      padding-right: 6px;
      cursor: pointer;
    }
    .nav-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      background: var(--surface);
      padding: 0.35rem;
      border-radius: 14px;
      border: 1px solid var(--border);
    }
    .nav-btn {
      background: transparent;
      border: none;
      color: var(--muted);
      padding: 0.5rem 0.95rem;
      border-radius: 10px;
      font-weight: 600;
      font-size: 0.85rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .nav-btn:hover { color: var(--text); }
    .nav-btn.active {
      background: var(--accent);
      color: #ffffff;
    }
    .quick-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
    }
    button.action-btn {
      font-family: inherit;
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 0.55rem 0.9rem;
      border-radius: 10px;
      font-weight: 600;
      font-size: 0.85rem;
      cursor: pointer;
    }
    button.action-btn:hover {
      border-color: var(--accent);
      background: var(--surface-hover);
    }
    button.primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }
    button.primary:hover { background: var(--accent-hover); }
    button.danger {
      border-color: #ef4444;
      color: #ef4444;
    }
    button.danger:hover {
      background: #ef4444;
      color: #ffffff;
    }
    .container {
      max-width: 1180px;
      margin: 0 auto;
    }
    .search-row {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 1.75rem;
    }
    input, select, textarea {
      font-family: inherit;
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 0.8rem 1rem;
      border-radius: 12px;
      font-size: 0.92rem;
    }
    .search-row input {
      width: 100%;
      box-shadow: var(--shadow);
    }
    input:focus, select:focus, textarea:focus {
      border-color: var(--accent);
      outline: none;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(245px, 1fr));
      gap: 1.25rem;
    }
    .card {
      background: var(--surface);
      padding: 1.4rem;
      border-radius: 16px;
      text-decoration: none;
      color: inherit;
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      cursor: pointer;
    }
    .card:hover {
      transform: translateY(-4px);
      border-color: var(--accent);
      background: var(--surface-hover);
    }
    .card h3 {
      margin: 0 0 0.4rem 0;
      font-size: 1.05rem;
      font-weight: 600;
    }
    .card p {
      margin: 0 0 1.1rem 0;
      font-size: 0.84rem;
      color: var(--muted);
      line-height: 1.4;
    }
    .tag {
      align-self: flex-start;
      font-size: 0.72rem;
      font-weight: 600;
      background: var(--bg);
      color: var(--muted);
      padding: 0.25rem 0.7rem;
      border-radius: 999px;
      border: 1px solid var(--border);
      text-transform: uppercase;
    }
    .delete-custom {
      position: absolute;
      top: 12px;
      right: 12px;
      background: transparent;
      border: none;
      color: var(--muted);
      font-size: 0.85rem;
      padding: 4px 8px;
      border-radius: 6px;
      cursor: pointer;
    }
    .delete-custom:hover { color: #ef4444; background: rgba(239, 68, 68, 0.1); }
    #settings-view {
      display: none;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .settings-box {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }
    .settings-box h3 { margin: 0; font-size: 1.1rem; }
    .settings-box p { margin: 0; font-size: 0.85rem; color: var(--muted); }
    #player-container {
      display: none;
    }
    iframe {
      width: 100%;
      height: 78vh;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: #000;
      box-shadow: var(--shadow);
    }
  </style>
</head>
<body>

  <header>
    <div class="brand">
      <h1 onclick="switchSection('all', document.querySelector('.nav-btn'))">MediaHub</h1>
    </div>

    <nav class="nav-tabs" id="main-nav">
      <button class="nav-btn active" onclick="switchSection('all', this)">Home</button>
      <button class="nav-btn" onclick="switchSection('games', this)">Games</button>
      <button class="nav-btn" onclick="switchSection('movies', this)">Movies & TV</button>
      <button class="nav-btn" onclick="switchSection('music', this)">Music</button>
      <button class="nav-btn" onclick="switchSection('chat', this)">Chat</button>
      <button class="nav-btn" onclick="switchSection('apps', this)">Apps</button>
      <button class="nav-btn" onclick="switchSection('settings', this)">Settings</button>
    </nav>

    <div class="quick-actions">
      <button id="resume-btn" class="action-btn primary" style="display:none;" onclick="resumeApp()">Resume Active</button>
      <button class="action-btn" onclick="openAboutBlank()">about:blank</button>
      <button id="fs-btn" class="action-btn primary" style="display:none;" onclick="goFullscreen()">Fullscreen</button>
      <button id="back-btn" class="action-btn" style="display:none;" onclick="minimizeFrame()">Minimize</button>
      <button id="close-btn" class="action-btn danger" style="display:none;" onclick="stopApp()">Close App</button>
    </div>
  </header>

  <div class="container">
    <div class="search-row" id="search-bar">
      <input type="text" id="search-input" onkeyup="filterCards()" placeholder="Search games, movies, music, chat, or apps...">
      <button class="action-btn primary" style="white-space: nowrap; border-radius: 12px;" onclick="addCustomCard()">+ Add Link</button>
    </div>

    <div class="grid" id="hub-grid"></div>

    <div id="settings-view">
      <div class="settings-box">
        <h3>Bulk Import Games</h3>
        <p>Paste multiple games at once using <strong>Name | URL</strong> (one per line):</p>
        <textarea id="bulk-input" rows="4" placeholder="Slope | https://example.com Bowl | https://example.com"></textarea>
        <button class="action-btn primary" onclick="bulkImportGames()">Import All Games</button>
      </div>

      <div class="settings-box">
        <h3>Tab Cloak</h3>
        <p>Disguise your browser tab icon and title as a school site.</p>
        <select id="cloak-select" onchange="applyCloak(this.value)">
          <option value="studychase">StudyChase (Default)</option>
          <option value="newtab">New Tab</option>
          <option value="drive">Google Drive</option>
          <option value="google">Google Search</option>
          <option value="clever">Clever | Portal</option>
          <option value="flocabulary">Flocabulary</option>
          <option value="mcgrawhill">McGraw Hill</option>
          <option value="wikipedia">Wikipedia</option>
          <option value="canvas">Canvas</option>
          <option value="kahoot">Kahoot!</option>
        </select>
        <button class="action-btn primary" onclick="openAboutBlank()">Launch in about:blank</button>
      </div>

      <div class="settings-box">
        <h3>Appearance & Panic Key</h3>

{ name: "Midas Crutch", desc: "Turn obstacles into gold", url: "https://itch.io", section: "games" },
