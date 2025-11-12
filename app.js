// app.js
// ----- Data / seed -----
// 30 websites as requested (seed list)
const defaultCategories = [
  'All', 'Video', 'Image / Visual', 'UGC & Social', 'Web & Dev', 'Agents & Workflow', 'VR / 3D', 'Audio / Music', 'Tools & Hubs'
];

const seedSites = [
  { title: "Kling AI - Video Generation", url: "https://klingai.com/global/", desc: "Kling’s advanced AI video generation platform", category: "Video" },
  { title: "HailuoAI - Text-to-Video", url: "https://hailuoai.video/create", desc: "Text-to-video creator with customizable scenes", category: "Video" },
  { title: "CapCut Dreamina", url: "https://dreamina.capcut.com/", desc: "CapCut’s AI video animation tool", category: "Video" },
  { title: "SkyReels - Video Generator", url: "https://skyreels.ai/home/tools/to-video?refer=navbar", desc: "SkyReels’ multimedia video generator", category: "Video" },
  { title: "HeyGen - AI Avatars", url: "https://app.heygen.com/", desc: "HeyGen for realistic talking AI avatars", category: "Video" },
  { title: "VividHubs Text-to-Video", url: "https://vividhubs.ai/text-to-video", desc: "VividHubs tool for converting text into video", category: "Video" },
  { title: "Fal.ai - Models Hub", url: "https://fal.ai/models", desc: "Model hub for video/image/audio AI tools", category: "Tools & Hubs" },
  { title: "Candy.ai - Talking Avatars", url: "https://candy.ai/", desc: "Create personalized talking AI avatars", category: "UGC & Social" },
  { title: "Lummi - Script to Cinematic", url: "https://www.lummi.ai/", desc: "Turn scripts into cinematic videos with AI actors", category: "Video" },
  { title: "AutoAE - Motion Graphics", url: "https://autoae.online/", desc: "AI motion-graphic designer for viral animations", category: "Video" },

  { title: "Dream Machine Board (LumaLabs)", url: "https://dream-machine.lumalabs.ai/board/5c88061f-3023-442c-bb20-652c01f33284", desc: "Dream Machine visual storytelling board", category: "Image / Visual" },
  { title: "Krea.ai - Visual Assets", url: "https://www.krea.ai/", desc: "AI visual asset discovery and generation", category: "Image / Visual" },
  { title: "Rendora - Design Previews", url: "https://www.rendora.ai/home/recently", desc: "AI-generated visual design previews", category: "Image / Visual" },
  { title: "Dora.run - Code-to-site Previews", url: "https://www.dora.run/recents", desc: "AI web design + code-to-site generation previews", category: "Web & Dev" },
  { title: "Creati.ai Tools", url: "https://creati.ai/ai-tools/categories/", desc: "Curated AI tools directory by Creati.ai", category: "Tools & Hubs" },
  { title: "The AISurfer - Resources", url: "https://theaisurfer.com/resources?mcp_token=…", desc: "AI Surfer's resource library", category: "Tools & Hubs" },
  { title: "Flowstep Copilot", url: "https://flowstep.ai/copilot", desc: "Automate and streamline tasks with Flowstep", category: "Agents & Workflow" },
  { title: "Fluig - Collaborative Workflows", url: "https://app.fluig.cc/editor/_SVQQPP6vMBW", desc: "Fluig's collaborative AI workflow builder", category: "Agents & Workflow" },
  { title: "Emergent - AI Agents", url: "https://app.emergent.sh/", desc: "Build and deploy AI agents via node-based visual logic", category: "Agents & Workflow" },
  { title: "Manus - Personal Assistant", url: "https://manus.im/app", desc: "Chat with your own personalized AI knowledge assistant", category: "Agents & Workflow" },

  { title: "VSET3D - ImmerseGen (VR)", url: "https://www.vset3d.com/immersegen-revolutionizing-vr-world-creation-with-lightweight-ai/", desc: "ImmerseGen for rapid VR world creation", category: "VR / 3D" },
  { title: "SongBloom - AI Music Demo", url: "https://cypress-yang.github.io/SongBloom_demo/", desc: "SongBloom: AI-generated music demo", category: "Audio / Music" },
  { title: "Enhancor - Image Enhancement", url: "https://www.enhancor.ai/", desc: "Enhance AI-generated images into photorealistic outputs", category: "Image / Visual" },
  { title: "Image Describer", url: "https://image-describer.com/#start", desc: "Automatically generate image captions/descriptions", category: "Image / Visual" },
  { title: "BFL Playground - Image Edit", url: "https://playground.bfl.ai/image/edit", desc: "AI image editing and inpainting", category: "Image / Visual" },
  { title: "ImagePrompt - Image to Prompt", url: "https://imageprompt.org/image-to-prompt?utm_source=creati.ai", desc: "Convert images into detailed AI prompts", category: "Image / Visual" },

  { title: "Synthetic UGC Gallery", url: "https://www.syntheticugc.com/ai-gallery", desc: "Synthetic UGC for marketing visuals", category: "UGC & Social" },
  { title: "SMMBin - Social Manager", url: "https://www.smmbin.com/", desc: "AI-powered social media management and scheduling", category: "UGC & Social" },
  { title: "DeepWisdom - Multi-agent", url: "https://www.deepwisdom.ai/", desc: "AI-native company building multi-agent platforms", category: "Agents & Workflow" },
  { title: "Kluster.ai - Real-time Code Review", url: "https://platform.kluster.ai/?ssoProvider=google&ssoAction=registration", desc: "Real-time AI code review and validation", category: "Web & Dev" },
  { title: "Fal.ai Models (relisted for completeness)", url: "https://fal.ai/models", desc: "Model hub for AI tools (duplicate-safe)", category: "Tools & Hubs" },
  { title: "AutoAE (relisted)", url: "https://autoae.online/", desc: "Motion-graphic designer for viral animations (duplicate-safe)", category: "Video" },

  { title: "Lumalabs Dream Machine (home)", url: "https://dream-machine.lumalabs.ai/", desc: "Visual storytelling and boards (root)", category: "Image / Visual" },
  { title: "CapCut (homepage)", url: "https://www.capcut.com/", desc: "CapCut main site and creative tools", category: "Video" },
  { title: "HeyGen (app root)", url: "https://heygen.com/", desc: "HeyGen marketing & docs", category: "Video" },
  { title: "Krea (examples)", url: "https://krea.ai/examples", desc: "More AI visual assets/examples", category: "Image / Visual" }
];

// ----- Utils -----
function domainFromUrl(u) {
  try {
    const url = new URL(u);
    return url.hostname.replace('www.', '');
  } catch (e) {
    return '';
  }
}
function faviconFor(url, size = 128) {
  try {
    const d = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?sz=${size}&domain_url=${d}`;
  } catch (e) {
    return '';
  }
}
function uid() {
  return Math.random().toString(36).slice(2, 9);
}

// ----- Storage keys -----
const KEY_SITES = 'ai_tools_sites_v3';
const KEY_CATS = 'ai_tools_cats_v3';
const KEY_ACTIVE = 'ai_tools_active_cat_v2';

// ----- State -----
let categories = [];
let sites = [];
let activeCategory = 'All';

// ----- Elements -----
const categoriesEl = document.getElementById('categories');
const grid = document.getElementById('grid');
const empty = document.getElementById('empty');
const searchInput = document.getElementById('searchInput');
const addNewTop = document.getElementById('addNewTop');
const addCategoryBtn = document.getElementById('addCategoryBtn');
const formModal = document.getElementById('formModal');
const formTitle = document.getElementById('formTitle');
const siteTitle = document.getElementById('siteTitle');
const siteUrl = document.getElementById('siteUrl');
const siteDesc = document.getElementById('siteDesc');
const siteCategory = document.getElementById('siteCategory');
const siteDomain = document.getElementById('siteDomain');
const cancelForm = document.getElementById('cancelForm');
const saveForm = document.getElementById('saveForm');
const newCategoryInput = document.getElementById('newCategoryInput');
const createCatBtn = document.getElementById('createCatBtn');
const selectedCount = document.getElementById('countNum');
const resetData = document.getElementById('resetData');
const indicator = document.getElementById('indicator');
const sidebar = document.getElementById('sidebar');

// ----- Load / Save -----
function load() {
  const sc = localStorage.getItem(KEY_CATS);
  const ss = localStorage.getItem(KEY_SITES);
  const ac = localStorage.getItem(KEY_ACTIVE);
  categories = sc ? JSON.parse(sc) : defaultCategories.slice();
  sites = ss ? JSON.parse(ss) : seedSites.map(s => ({ id: uid(), ...s }));
  activeCategory = ac ? ac : 'All';
  if (!sc) localStorage.setItem(KEY_CATS, JSON.stringify(categories));
  if (!ss) localStorage.setItem(KEY_SITES, JSON.stringify(sites));
  localStorage.setItem(KEY_ACTIVE, activeCategory);
}
function save() {
  localStorage.setItem(KEY_CATS, JSON.stringify(categories));
  localStorage.setItem(KEY_SITES, JSON.stringify(sites));
  localStorage.setItem(KEY_ACTIVE, activeCategory);
}

// ----- Categories UI -----
function countFor(cat) {
  return cat === 'All' ? sites.length : sites.filter(s => s.category === cat).length;
}
function renderCategories() {
  categoriesEl.innerHTML = '';
  categories.forEach(cat => {
    const el = document.createElement('div');
    el.className = 'category' + (cat === activeCategory ? ' active' : '');
    el.setAttribute('data-cat', cat);
    el.innerHTML = `<span class="label">${cat}</span><span class="count">${countFor(cat)}</span>`;
    el.addEventListener('click', () => {
      activeCategory = cat;
      save();
      renderCategories();
      renderGrid();
      requestAnimationFrame(() => moveIndicatorTo(el));
    });
    categoriesEl.appendChild(el);
    if (cat === activeCategory) {
      setTimeout(() => moveIndicatorTo(el, false), 40);
    }
  });
}
function moveIndicatorTo(el, animate = true) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const container = sidebar.getBoundingClientRect();
  const top = rect.top - container.top + 8;
  const height = Math.max(36, rect.height - 4);
  indicator.style.transition = animate ? 'transform 280ms cubic-bezier(.2,.9,.2,1), top 280ms, height 280ms' : 'none';
  indicator.style.top = top + 'px';
  indicator.style.height = height + 'px';
}

// ----- Grid -----
function renderGrid() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = sites.filter(s => {
    const inCat = activeCategory === 'All' || s.category === activeCategory;
    const inQuery = (s.title + ' ' + s.url + ' ' + s.desc + ' ' + s.category).toLowerCase().includes(q);
    return inCat && inQuery;
  });
  selectedCount.textContent = filtered.length;
  grid.innerHTML = '';
  if (filtered.length === 0) {
    empty.style.display = 'block';
    grid.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  grid.style.display = 'grid';

  filtered.forEach(site => {
    const card = document.createElement('div');
    card.className = 'card';

    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    const screenshot = document.createElement('div');
    screenshot.className = 'screenshot';
    const fav = faviconFor(site.url, 256);
    screenshot.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0.25), rgba(2,6,23,0.35)), url(${fav})`;
    screenshot.style.backgroundRepeat = 'no-repeat';
    screenshot.style.backgroundPosition = 'center';
    screenshot.style.backgroundSize = '64px';
    const openLbl = document.createElement('div');
    openLbl.className = 'open-label';
    openLbl.textContent = 'Open';
    thumb.appendChild(screenshot);
    thumb.appendChild(openLbl);

    const meta = document.createElement('div');
    meta.className = 'meta';
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = (domainFromUrl(site.url) || site.title).slice(0, 2).toUpperCase();
    const info = document.createElement('div');
    info.className = 'info';
    const title = document.createElement('h3');
    title.className = 'title';
    title.textContent = site.title;
    const sub = document.createElement('p');
    sub.className = 'sub';
    sub.textContent = domainFromUrl(site.url) + ' • ' + site.desc + ' • ' + site.category;
    info.appendChild(title);
    info.appendChild(sub);
    meta.appendChild(avatar);
    meta.appendChild(info);

    const actions = document.createElement('div');
    actions.style.padding = '0 12px 12px 12px';
    actions.className = 'actions';
    const openBtn = document.createElement('button');
    openBtn.className = 'btn';
    openBtn.textContent = 'Open';
    openBtn.addEventListener('click', e => {
      e.stopPropagation();
      window.open(site.url, '_blank');
    });
    const editBtn = document.createElement('button');
    editBtn.className = 'btn';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', e => {
      e.stopPropagation();
      openForm('edit', site.id);
    });
    const delBtn = document.createElement('button');
    delBtn.className = 'btn';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (confirm('Delete this entry?')) {
        sites = sites.filter(s => s.id !== site.id);
        save();
        renderGrid();
        renderCategories();
      }
    });
    const copyBtn = document.createElement('button');
    copyBtn.className = 'btn';
    copyBtn.textContent = 'Copy URL';
    copyBtn.addEventListener('click', e => {
      e.stopPropagation();
      navigator.clipboard.writeText(site.url).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = 'Copy URL'), 1200);
      });
    });

    actions.appendChild(openBtn);
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    actions.appendChild(copyBtn);

    card.appendChild(thumb);
    card.appendChild(meta);
    card.appendChild(actions);
    card.addEventListener('click', () => window.open(site.url, '_blank'));
    grid.appendChild(card);
  });
}

// ----- Form Modal -----
let editingId = null;
function openForm(mode = 'add', id = null) {
  formModal.style.display = 'flex';
  formModal.setAttribute('aria-hidden', 'false');
  if (mode === 'add') {
    formTitle.textContent = 'Add Website';
    siteTitle.value = '';
    siteUrl.value = '';
    siteDesc.value = '';
    siteDomain.value = '';
    newCategoryInput.value = '';
    editingId = null;
  }
  if (mode === 'edit') {
    formTitle.textContent = 'Edit Website';
    const s = sites.find(x => x.id === id);
    if (!s) return;
    siteTitle.value = s.title;
    siteUrl.value = s.url;
    siteDesc.value = s.desc;
    siteDomain.value = domainFromUrl(s.url);
    newCategoryInput.value = '';
    editingId = id;
  }
  populateCategorySelect();
  siteCategory.value = editingId ? sites.find(x => x.id === editingId).category : (activeCategory !== 'All' ? activeCategory : (categories[1] || 'Video'));
  setTimeout(() => siteTitle.focus(), 50);
}
function closeForm() {
  formModal.style.display = 'none';
  formModal.setAttribute('aria-hidden', 'true');
  editingId = null;
}
function populateCategorySelect() {
  siteCategory.innerHTML = '';
  categories.filter(c => c !== 'All').forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    siteCategory.appendChild(opt);
  });
}

// ----- Events -----
addNewTop.addEventListener('click', () => openForm('add'));
addCategoryBtn.addEventListener('click', () => {
  const name = prompt('New category name');
  if (!name) return;
  const clean = name.trim();
  if (!clean) return alert('Invalid name');
  if (categories.includes(clean)) return alert('Category already exists');
  categories.push(clean);
  save();
  renderCategories();
  populateCategorySelect();
  alert('Category added');
});
createCatBtn.addEventListener('click', () => {
  const name = newCategoryInput.value.trim();
  if (!name) return alert('Type a category name');
  if (categories.includes(name)) return alert('Category exists');
  categories.push(name);
  save();
  renderCategories();
  populateCategorySelect();
  siteCategory.value = name;
  newCategoryInput.value = '';
  alert('Category created and selected');
});
cancelForm.addEventListener('click', () => closeForm());
saveForm.addEventListener('click', () => {
  const t = siteTitle.value.trim();
  const u = siteUrl.value.trim();
  const d = siteDesc.value.trim();
  const c = siteCategory.value;
  if (!t || !u) {
    alert('Please add a title and valid URL');
    return;
  }
  try {
    new URL(u);
  } catch (e) {
    alert('Please enter a valid URL (include https://)');
    return;
  }
  if (editingId) {
    const idx = sites.findIndex(s => s.id === editingId);
    sites[idx] = { ...sites[idx], title: t, url: u, desc: d, category: c };
  } else {
    sites.unshift({ id: uid(), title: t, url: u, desc: d, category: c });
  }
  save();
  renderGrid();
  renderCategories();
  closeForm();
});
// modal close by click outside or Esc
formModal.addEventListener('click', e => {
  if (e.target === formModal) closeForm();
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (getComputedStyle(formModal).display === 'flex') closeForm();
  }
});
searchInput.addEventListener('input', () => renderGrid());
siteUrl.addEventListener('input', () => {
  siteDomain.value = domainFromUrl(siteUrl.value);
});
resetData.addEventListener('click', () => {
  if (confirm('Reset to initial seed data? This will overwrite your saved changes.')) {
    localStorage.removeItem(KEY_SITES);
    localStorage.removeItem(KEY_CATS);
    localStorage.removeItem(KEY_ACTIVE);
    load();
    renderCategories();
    renderGrid();
    alert('Reset complete');
  }
});

// ----- Init -----
load();
renderCategories();
renderGrid();
requestAnimationFrame(() => {
  const activeEl = document.querySelector('.category.active');
  if (activeEl) moveIndicatorTo(activeEl, false);
});
window.addEventListener('resize', () => {
  const activeEl = document.querySelector('.category.active');
  if (activeEl) moveIndicatorTo(activeEl);
});

// Optional debug
window.__AI_TOOLS = {
  getState: () => ({ sites, categories, activeCategory }),
  save,
  renderGrid
};
