/* ============================================================
   KCHORST.COM — Main JS
   ============================================================ */

// ============================================================
// GITHUB REPOSITORIES
// ============================================================

// Category definitions with descriptions
const categories = {
  'interactive-demos': {
    name: 'Interactive AI & Privacy Demos',
    description: 'Try browser-based tools for practical AI decisions, privacy, costs, and workflow design.',
    icon: '💡'
  },
  'travel-tools': {
    name: 'Travel Tools',
    description: 'Tools for checking entry requirements, researching destinations, and planning trips offline.',
    icon: '🌍'
  },
  'browser-extensions': {
    name: 'Browser Extensions',
    description: 'Chrome and browser extensions that enhance productivity, manage AI conversations, and provide creative tools. Built with Manifest V3, service workers, and modern browser APIs.',
    icon: '🌐'
  },
  'standalone-apps': {
    name: 'Standalone Apps',
    description: 'React Native and Expo applications for language learning, education, and utilities. Deployed as mobile apps and PWAs serving users across multiple platforms.',
    icon: '📱'
  },
  'llm-related': {
    name: 'LLM Related',
    description: 'Tools for working with local Large Language Models including parameter exploration, benchmarking, testing, and optimization. Privacy-focused solutions that keep AI capabilities local.',
    icon: '🤖'
  },
  'audio-video': {
    name: 'Audio/Video Related',
    description: 'Python toolkits for audio processing, video automation, and content creation pipelines. Practical solutions for musicians, content creators, and media professionals.',
    icon: '🎵'
  },
  'other-projects': {
    name: 'Other Public Projects',
    description: 'Additional public repositories and work in development.',
    icon: '📁'
  },
  'midi-related': {
    name: 'MIDI Related',
    description: 'Specialized tools for MIDI file processing, score alignment, and musical performance enhancement. Bridge the gap between digital notation and expressive performance.',
    icon: '🎹'
  }
};

// Repository category mapping (repos can appear in multiple categories)
const repoCategories = {
  'AI-or-You': ['interactive-demos'],
  'Four-Guesses': ['interactive-demos'],
  'Online-ID-Check': ['interactive-demos'],
  'Local-vs-Cloud-AI': ['interactive-demos'],
  'AI-Agent-Script-Builder': ['interactive-demos'],
  'labs': ['interactive-demos'],
  'imagescan': ['standalone-apps'],
  'wordplay': ['other-projects'],
  'VisaBrowser': ['travel-tools'],
  'Travel-Prep': ['travel-tools'],
  'TravelAgent': ['travel-tools'],
  'Ai-Chat-Navigator': ['browser-extensions', 'llm-related'],
  'LLM-Tester': ['browser-extensions', 'llm-related'],
  'LLM-Radar': ['llm-related'],
  'Sentinel-Plus': ['browser-extensions'],
  'Textify': ['browser-extensions'],
  'tps-meter': ['browser-extensions', 'llm-related'],
  'Web-Time-Machine': ['browser-extensions'],
  'alphabets': ['standalone-apps'],
  'kanji': ['standalone-apps'],
  'kanji-web': ['standalone-apps'],
  'mylangapp': ['standalone-apps'],
  'mylangapp-web': ['standalone-apps'],
  'SLPR-The-Sleep-App': ['standalone-apps'],
  'SportsLinks': ['standalone-apps'],
  'LLM-Parametizer': ['llm-related'],
  'audio-prep-suite': ['audio-video'],
  'YouTubeMovieToolkit': ['audio-video'],
  'MIDI-Performer': ['midi-related'],
  'MIDI-Remixer': ['midi-related'],
  'MIDI-Library-Manager': ['midi-related']
};

// Repository images from kchorst repository assets
const repoImages = {
  'AI-or-You': 'media/ai-or-you-preview.jpg',
  'Four-Guesses': 'media/four-guesses.jpg',
  'Online-ID-Check': 'media/online-id-check.jpg',
  'Local-vs-Cloud-AI': 'media/inference-preview.jpg',
  'AI-Agent-Script-Builder': 'media/sop-preview.jpg',
  'VisaBrowser': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/VisaBrowser.jpg',
  'Travel-Prep': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/Travel-Prep.jpg',
  'TravelAgent': 'media/travelagent-maui-preview.png',
  'alphabets': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/Alphabets%201.png',
  'kanji': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/kanji1.png',
  'kanji-web': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/kanji1.png',
  'mylangapp': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/Mylangapp1.png',
  'mylangapp-web': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/Mylangapp1.png',
  'audio-prep-suite': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/Audio%20Prep%20Suite%201.jpg',
  'LLM-Radar': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/LLM%20Radar%201.jpg',
  'LLM-Tester': 'media/llm-tester-popup.png',
  'tps-meter': 'media/tps-meter-popup.png',
  'MIDI-Library-Manager': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/MIDI%20Library%20Manager%201.jpg',
  'MIDI-Remixer': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/MIDI%20Remixer%201.jpg',
  'SLPR-The-Sleep-App': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/SLPR%201.png',
  'YouTubeMovieToolkit': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/youtube-movie-creator-toolkit%201.jpg',

  'Textify': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/textify_latest.gif',
  'Web-Time-Machine': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/web-time-machine.png',
  'LLM-Parametizer': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/LLM-Parametizer.png',
  'Sentinel-Plus': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/Sentinel-Plus.png',
  'MIDI-Performer': 'https://raw.githubusercontent.com/kchorst/kchorst/main/assets/MIDI-Performer.png',
  'Ai-Chat-Navigator': 'media/ai-chat-navigator-v15.png',
  'SportsLinks': 'media/sports-links-preview.png'
};

const repoDemos = {
  'wordplay': '/wordplay/',
  'AI-or-You': '/ai-or-you/',
  'Four-Guesses': 'https://labs.kchorst.com/',
  'Online-ID-Check': 'https://labs.kchorst.com/self-check/',
  'Local-vs-Cloud-AI': '/inference-accelerator.html',
  'AI-Agent-Script-Builder': '/sop-wizard.html',
  'labs': 'https://labs.kchorst.com/',
  'VisaBrowser': 'https://kchorst.github.io/VisaBrowser/',
  'Travel-Prep': 'https://kchorst.github.io/Travel-Prep/',
  'SportsLinks': 'https://kchorst.github.io/SportsLinks/'
};

// Repositories to exclude (portfolio/meta)
const excludedRepos = ['kchorst', 'kchorst.github.io'];

// Fetch GitHub repositories
async function fetchGitHubRepos() {
  var username = 'kchorst';
  
  try {
    var response = await fetch('https://api.github.com/users/' + username + '/repos?per_page=100', {
      headers: {
        'Accept': 'application/vnd.github.v3+json'
      }
    });
    
    if (!response.ok) throw new Error('Failed to fetch repositories');
    
    var repos = await response.json();
    if (!Array.isArray(repos)) throw new Error('Invalid repository list');
    // Follow additional pages so new public projects are never silently dropped.
    var nextPage = 2;
    while (repos.length === (nextPage - 1) * 100) {
      var page = await fetch('https://api.github.com/users/' + username + '/repos?per_page=100&page=' + nextPage);
      if (!page.ok) throw new Error('Failed to fetch repository page');
      var result = await page.json();
      if (!Array.isArray(result)) throw new Error('Invalid repository page');
      repos = repos.concat(result);
      nextPage++;
      if (result.length < 100) break;
    }
    
    // Filter out excluded repos and sort by updated date
    var filteredRepos = repos
      .filter(function(repo) { return !excludedRepos.includes(repo.name) && !repo.private && !repo.archived; })
      .sort(function(a, b) { return new Date(b.updated_at) - new Date(a.updated_at); });
    
    return filteredRepos;
  } catch (error) {
    console.error('Error fetching repos:', error);
    return Object.keys(repoCategories).map(function(name) {
      return {name: name, html_url: 'https://github.com/kchorst/' + name,
        description: repoDescriptions[name], snapshot: true};
    });
  }
}

// Group repositories by category
function groupReposByCategory(repos) {
  var grouped = {};
  
  // Initialize all categories
  Object.keys(categories).forEach(function(key) {
    grouped[key] = [];
  });
  
  // Assign repos to categories
  repos.forEach(function(repo) {
    var assignedCategories = Object.hasOwn(repoCategories, repo.name) ? repoCategories[repo.name] : ['other-projects'];
    assignedCategories.forEach(function(category) {
      if (grouped[category]) {
        grouped[category].push(repo);
      }
    });
  });
  
  // Keep the companion tools together even when GitHub's repo list is stale.
  var companionTools = ['audio-prep-suite', 'YouTubeMovieToolkit'];
  grouped['audio-video'] = companionTools.map(function(name) {
    return grouped['audio-video'].find(function(repo) { return repo.name === name; });
  }).filter(Boolean).concat(grouped['audio-video'].filter(function(repo) {
    return !companionTools.includes(repo.name);
  }));

  return grouped;
}

const repoDescriptions = {
  'AI-or-You': 'Workplace decision game: choose when to delegate to AI, check its work, or do the task yourself.',
  'Four-Guesses': 'A short deduction game exploring how people and AI infer details from ordinary clues.',
  'Online-ID-Check': 'Prepare suggested searches for an old username, name, or email; review results yourself.',
  'Local-vs-Cloud-AI': 'Compare monthly AI costs and see what can go to the cloud under a privacy rule.',
  'AI-Agent-Script-Builder': 'Turn a written procedure into an interactive decision script and export it as JSON.',
  'labs': 'Hosts the live Four Guesses and Online ID Check demos.',
  'imagescan': 'Windows offline photo-similarity search for local and USB drives; refine and export matching photos. Source photos stay unchanged.',
  'wordplay': 'Free daily puns and wordplay by email. A subscription page is available; scheduled delivery is still in development.',
  "LLM-Radar": "A phone-first local AI proofing tool that instantly connects mobile devices and workstations to a shared local LLM server via QR code scan for private local testing.",
  "LLM-Parametizer": "Comprehensive local LLM management suite for selecting, downloading, chatting, RAG setup, autotuning, benchmarking, and reporting.",
  "LLM-Tester": "Browser extension designed to discover locally running LLM endpoints and test chat functionality.",
  "Ai-Chat-Navigator": "Browser extension to view, search, and distill all your AI chat histories.",
  "tps-meter": "Stable browser extension for benchmarking Ollama, LM Studio, and llama.cpp with backend-reported token counts, document context, and model comparisons.",
  "Textify": "Browser extension for experimenting with creative filters and transformations on webpage images.",
  "Web-Time-Machine": "Edge/Chromium browser extension providing a quick look at early eras of website design (CERN, AOL/Prodigy, Web 2.0).",
  "Sentinel-Plus": "Productivity and web utility extension.",
  "alphabets": "React Native / Expo application for exploring world writing systems.",
  "kanji": "React Native app and PWA for learning Japanese Kanji.",
  "kanji-web": "React Native app and PWA for learning Japanese Kanji.",
  "mylangapp": "React Native app and PWA for learning everyday vocabulary across multiple languages.",
  "mylangapp-web": "React Native app and PWA for learning everyday vocabulary across multiple languages.",
  "SLPR-The-Sleep-App": "Interval-based auditory word visualization application designed for sleep aid.",
  "MIDI-Remixer": "Public MIDI mashup and arrangement workstation with Guided Mash, Version Fusion, and assisted workflows.",
  "MIDI-Library-Manager": "Windows MIDI library manager for scanning, analyzing, organizing, reviewing, playing, and maintaining large MIDI collections.",
  "MIDI-Performer": "Helps musicians turn rigid MIDI files into expressive performances using instrument libraries, musical interpretation, and score guidance.",
  "audio-prep-suite": "Modular Python toolkit for BPM detection, key finding, silence trimming, normalization, and audio conversion.",
  "YouTubeMovieToolkit": "Windows desktop toolkit for batch rendering videos from photos and clips, reviewing metadata, and uploading selected movies to YouTube."
,
  'VisaBrowser': 'Mobile-friendly visa and entry-requirements browser with passport-specific destination guidance and offline access.',
  'Travel-Prep': 'Offline-capable travel reference covering 275 destinations, including 196 full profiles and 79 with limited coverage. Check current rules with official sources.',
  'SportsLinks': 'Recent game highlights from official YouTube channels on one page, rebuilt on a schedule with GitHub Actions. Source available for noncommercial use.',
  'TravelAgent': 'Offline trip planner for Windows with a local language model, offline Wikipedia and Wikivoyage route checks, and printable maps. Source available for noncommercial use.'
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function(character) {
    return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character];
  });
}

// Render a single repository card
function renderRepoCard(repo) {
  var displayNames = {'YouTubeMovieToolkit': 'YouTube Movie Toolkit', 'AI-or-You': 'AI or You', 'Four-Guesses': 'Four Guesses', 'Online-ID-Check': 'Online ID Check', 'Local-vs-Cloud-AI': 'Local vs. Cloud AI', 'AI-Agent-Script-Builder': 'AI Agent Script Builder', 'SportsLinks': 'Sports Links', 'imagescan': 'Imagescan', 'wordplay': 'WordPlay', 'labs': 'Labs'};
  var displayName = Object.hasOwn(displayNames, repo.name) ? displayNames[repo.name] : repo.name;
  var demo = Object.hasOwn(repoDemos, repo.name) ? repoDemos[repo.name] : null;
  var projectUrl = 'https://github.com/kchorst/' + encodeURIComponent(repo.name);
  var mainUrl = demo || projectUrl;
  var description = escapeHtml((Object.hasOwn(repoDescriptions, repo.name) ? repoDescriptions[repo.name] : null) || repo.description || 'No description available.');
  var language = escapeHtml(repo.language || 'Various');
  var stars = repo.stargazers_count;
  var forks = repo.forks_count;
  var updated = new Date(repo.updated_at).toLocaleDateString();
  var imageUrl = Object.hasOwn(repoImages, repo.name) ? repoImages[repo.name] : null;
  
  var imageHtml = '';
  if (imageUrl) {
    var stillImage = repo.name === 'Textify'
      ? '<source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/kchorst/kchorst/main/assets/textify.png">'
      : '';
    var imageAlt = repo.name === 'TravelAgent' ? 'TravelAgent showing a local-model draft for a Maui trip and no close Wikivoyage match' :
      repo.name === 'LLM-Tester' ? 'LLM Tester popup showing no local LLM found' :
      repo.name === 'SportsLinks' ? 'Sports Links settings panel showing sports as checkboxes with the number of recent games next to each one' :
      repo.name === 'tps-meter' ? 'TPS Meter benchmark popup with illustrative example values' : displayName + ' preview';
    imageHtml = '<div class="repo-image"><picture>' + stillImage + '<img src="' + imageUrl + '" alt="' + escapeHtml(imageAlt) + '" loading="lazy" /></picture></div>';
  }
  
  var cardHtml = '<article class="repo-card">' +
    '<div class="repo-header">' +
    '<h3 class="repo-name"><a href="' + escapeHtml(mainUrl) +
    '" target="_blank" rel="noopener" aria-label="View ' + escapeHtml(displayName) +
    (repo.name === 'wordplay' ? ' subscription page' : demo ? ' live demo' : ' on GitHub') + '">' + escapeHtml(displayName) + '</a></h3>' +
    '<span class="repo-arrow" aria-hidden="true">→</span></div>' + imageHtml +
    '<p class="repo-description">' + description + '</p>' +
    (repo.snapshot ? '' : '<div class="repo-meta">' +
    '<span class="repo-language">' + language + '</span>' +
    '<span class="repo-stats">★ ' + stars + '</span>' +
    '<span class="repo-stats">🍴 ' + forks + '</span>' +
    '<span class="repo-updated">Updated ' + updated + '</span></div>') +
    (demo ? '<a class="repo-demo" href="' + escapeHtml(projectUrl) +
      '" target="_blank" rel="noopener">Source on GitHub →</a>' : '<span class="repo-meta">Project source / setup</span>') + '</article>';
  
  return cardHtml;
}

// Render all categories and their repositories
function renderCategorizedRepos(groupedRepos) {
  const container = document.getElementById('github-repos-container');
  if (!container) return;
  
  if (Object.keys(groupedRepos).every(key => groupedRepos[key].length === 0)) {
    container.innerHTML = '<p>No repositories found.</p>';
    return;
  }
  
  var html = '';
  
  Object.keys(categories).forEach(function(categoryKey) {
    var category = categories[categoryKey];
    var repos = groupedRepos[categoryKey];
    
    if (repos.length > 0) {
      var reposHtml = repos.map(renderRepoCard).join('');
      html += '<div class="repo-category">' +
        '<div class="category-header">' +
        '<span class="category-icon">' + category.icon + '</span>' +
        '<h2 class="category-title">' + category.name + '</h2></div>' +
        '<p class="category-description">' + category.description + '</p>' +
        '<div class="repo-grid">' + reposHtml + '</div></div>';
    }
  });
  
  var count = new Set(Object.values(groupedRepos).flat().map(repo => repo.name)).size;
  container.innerHTML = '<p class="category-description">' + count + ' public projects · Live demos open directly where available.</p>' + html;
}

// Initialize GitHub repositories section
async function initGitHubRepos() {
  var container = document.getElementById('github-repos-container');
  if (!container) return;
  
  container.innerHTML = '<p class="loading-text">Loading repositories...</p>';
  
  var repos = await fetchGitHubRepos();
  var groupedRepos = groupReposByCategory(repos);
  renderCategorizedRepos(groupedRepos);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initGitHubRepos();
});
