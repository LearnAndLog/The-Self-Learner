/* ============================================================
   The Self Learner - Frontend JavaScript (app.js)
   Edit pdfData and roadmapData below to update your study material.
   ============================================================ */

// 1. YOUR PDF DATA (Replace with your Notion / Google Drive links!)
const pdfData = [
    {
        id: 1,
        title: "TSL-Classesnotes-Lesson-9-The-Amazing-World-of-Solutes-Solvents-and-Solutions",
        subject: "Science",
        size: "443 kB",
        pages: "3 Pages",
        downloads: "34",
        tag: "Most Popular",
        url: "https://plant-pisces-e5f.notion.site/TSL-Classesnotes-Lesson-9-The-Amazing-World-of-Solutes-Solvents-and-Solutions-42a38527e9d080caa846f288a31040a2?pvs=74"
    },
    {
        id: 2,
        title: "Organic Chemistry Reaction Mechanisms",
        subject: "Chemistry",
        size: "6.8 MB",
        pages: "52 Pages",
        downloads: "2.9k",
        tag: "Handwritten",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
        id: 3,
        title: "Calculus Formula Sheet & Shortcuts",
        subject: "Mathematics",
        size: "2.1 MB",
        pages: "14 Pages",
        downloads: "5.1k",
        tag: "Quick Revision",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
        id: 4,
        title: "Full Syllabus Mock Test #01 (With Solutions)",
        subject: "Mock Tests",
        size: "3.5 MB",
        pages: "24 Pages",
        downloads: "4.2k",
        tag: "New 2026",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
        id: 5,
        title: "Last 10 Years Solved Question Papers (PYQ)",
        subject: "Previous Papers",
        size: "12.4 MB",
        pages: "110 Pages",
        downloads: "8.7k",
        tag: "Essential",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
        id: 6,
        title: "Modern Physics & Semiconductors DPP",
        subject: "Physics",
        size: "1.9 MB",
        pages: "16 Pages",
        downloads: "1.8k",
        tag: "Practice Set",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    }
];

// Global App State
let activeCategory = 'All';
let adsVisible = true;
let selectedPdf = null;
let countdownTimer = null;
let activeTrack = 'Class 12';
let authMode = 'login';

// 2. CHRONOLOGICAL STUDY ROADMAP DATA (By Class & Exam)
const roadmapData = {
    "Class 12": {
        title: "Class 12 Boards",
        subtitle: "Complete year-long chronological study plan",
        modules: [
            { week: "Week 1 - 3", subject: "Physics", title: "Electrostatics & Capacitance", desc: "NCERT notes, derivations & 40+ board questions.", pdfId: 1 },
            { week: "Week 4 - 6", subject: "Chemistry", title: "Organic Chemistry Basics & Mechanisms", desc: "Named reactions sheet & conversion practice.", pdfId: 2 },
            { week: "Week 7 - 9", subject: "Mathematics", title: "Calculus: Limits, Continuity & Derivatives", desc: "Step-by-step formula sheet & solved examples.", pdfId: 3 },
            { week: "Final Phase", subject: "Mock Tests", title: "Full Syllabus Board Mock Test #01", desc: "3-hour OMR/subjective test with marking scheme.", pdfId: 4 }
        ]
    },
    "Class 11": {
        title: "Class 11 Foundation",
        subtitle: "Build strong concepts for Class 12 & competitive exams",
        modules: [
            { week: "Month 1", subject: "Physics", title: "Units, Dimensions & Kinematics", desc: "Vector algebra, graphs & projectile motion.", pdfId: 6 },
            { week: "Month 2", subject: "Mathematics", title: "Trigonometry & Quadratic Equations", desc: "Identity cheat sheet & practice DPP.", pdfId: 3 },
            { week: "Month 3", subject: "Chemistry", title: "Atomic Structure & Chemical Bonding", desc: "VSEPR theory notes & hybridization tricks.", pdfId: 2 }
        ]
    },
    "JEE Main": {
        title: "JEE Main & Advanced",
        subtitle: "High-weightage chronological crash & revision sequence",
        modules: [
            { week: "Step 1", subject: "Physics", title: "Electrostatics & Modern Physics DPP", desc: "High-scoring chapters with previous year trends.", pdfId: 1 },
            { week: "Step 2", subject: "Mathematics", title: "Calculus Shortcuts & Definite Integration", desc: "Speed tricks for solving MCQs under 60 seconds.", pdfId: 3 },
            { week: "Step 3", subject: "Previous Papers", title: "Last 10 Years Solved JEE Papers", desc: "Chapter-wise & shift-wise PYQ archive.", pdfId: 5 },
            { week: "Step 4", subject: "Mock Tests", title: "All-India CBT Full Mock Test #01", desc: "NTA pattern 90-question test with solutions.", pdfId: 4 }
        ]
    },
    "NEET": {
        title: "NEET UG",
        subtitle: "NCERT-focused chronological revision tracker",
        modules: [
            { week: "Phase 1", subject: "Chemistry", title: "Organic Reaction Mechanisms", desc: "Must-know reactions directly from NCERT.", pdfId: 2 },
            { week: "Phase 2", subject: "Physics", title: "Semiconductors & Modern Physics", desc: "Quick revision notes & formula bank.", pdfId: 6 },
            { week: "Phase 3", subject: "Previous Papers", title: "10 Years Solved NEET Papers", desc: "Analyze repeating question patterns.", pdfId: 5 }
        ]
    },
    "Class 10": {
        title: "Class 10 Boards",
        subtitle: "Structured chapter sequence for top board scores",
        modules: [
            { week: "Term 1", subject: "Physics", title: "Light: Reflection, Refraction & Electricity", desc: "Ray diagrams, numericals & NCERT solutions.", pdfId: 1 },
            { week: "Term 2", subject: "Mathematics", title: "Trigonometry & Quadratic Formulas", desc: "Step-by-step board marking guide.", pdfId: 3 },
            { week: "Revision", subject: "Mock Tests", title: "Full Syllabus Sample Paper #01", desc: "Latest pattern board sample paper.", pdfId: 4 }
        ]
    }
};

// Initialize icons, PDFs, roadmap & auth check on page load
window.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderPDFs(pdfData);
    renderRoadmap();
    checkAuthStatus();
});

// Render Chronological Roadmap Sidebar & Timeline
function renderRoadmap() {
    const sidebar = document.getElementById('roadmapSidebar');
    const timeline = document.getElementById('roadmapTimeline');
    const titleEl = document.getElementById('roadmapTitle');
    const subtitleEl = document.getElementById('roadmapSubtitle');
    const badgeEl = document.getElementById('roadmapBadge');

    if (!sidebar || !timeline) return;

    // Sidebar track buttons
    sidebar.innerHTML = '';
    Object.keys(roadmapData).forEach(trackKey => {
        const isActive = trackKey === activeTrack;
        const btn = document.createElement('button');
        btn.onclick = () => {
            activeTrack = trackKey;
            renderRoadmap();
        };
        btn.className = `whitespace-nowrap md:w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-between gap-2 ${
            isActive
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700/60'
        }`;
        btn.innerHTML = `
            <span>${trackKey}</span>
            <span class="hidden md:inline text-[10px] px-1.5 py-0.5 rounded-md ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}">${roadmapData[trackKey].modules.length}</span>
        `;
        sidebar.appendChild(btn);
    });

    // Timeline modules for selected track
    const current = roadmapData[activeTrack];
    titleEl.textContent = current.title;
    subtitleEl.textContent = current.subtitle;
    badgeEl.textContent = `${current.modules.length} Modules`;

    timeline.innerHTML = '';
    current.modules.forEach((mod, idx) => {
        const item = document.createElement('div');
        item.className = "relative";
        item.innerHTML = `
            <span class="absolute -left-6 top-1.5 w-5 h-5 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center ring-4 ring-white dark:ring-slate-900">
                ${idx + 1}
            </span>
            <div class="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 hover:border-brand-400 transition-all">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">${mod.week}</span>
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">${mod.subject}</span>
                </div>
                <h5 class="font-bold text-sm sm:text-base">${mod.title}</h5>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${mod.desc}</p>
                <button onclick="openDownloadModal(${mod.pdfId})" class="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline">
                    <i data-lucide="download-cloud" class="w-3.5 h-3.5"></i>
                    Download PDF Note
                </button>
            </div>
        `;
        timeline.appendChild(item);
    });

    lucide.createIcons();
}

// Render PDF cards + inject an In-Feed Ad after the 2nd card
function renderPDFs(list) {
    const grid = document.getElementById('pdfGrid');
    const emptyState = document.getElementById('emptyState');
    const pdfCount = document.getElementById('pdfCount');

    pdfCount.textContent = list.length;
    grid.innerHTML = '';

    if (list.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    list.forEach((pdf, index) => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-brand-400 hover:shadow-md transition-all group";
        card.innerHTML = `
            <div>
                <div class="flex items-start justify-between gap-2 mb-3">
                    <span class="px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 text-[11px] font-bold">
                        ${pdf.subject}
                    </span>
                    <span class="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                        <i data-lucide="download" class="w-3 h-3"></i> ${pdf.downloads}
                    </span>
                </div>
                <h4 class="font-bold text-base leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    ${pdf.title}
                </h4>
                <div class="flex items-center gap-3 mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                    <span class="flex items-center gap-1"><i data-lucide="file" class="w-3.5 h-3.5"></i> ${pdf.pages}</span>
                    <span>•</span>
                    <span>${pdf.size}</span>
                </div>
            </div>
            <button onclick="openDownloadModal(${pdf.id})" class="mt-5 w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm">
                <i data-lucide="download-cloud" class="w-4 h-4"></i>
                Download Free PDF
            </button>
        `;
        grid.appendChild(card);

        // Inject In-Feed Native Ad after every 2nd card
        if (index === 1 && list.length > 2) {
            const adCard = document.createElement('div');
            adCard.className = `ad-container sm:col-span-2 ${adsVisible ? '' : 'hidden'}`;
            adCard.innerHTML = `
                <div class="ad-slot-pattern border-2 border-dashed border-amber-300 dark:border-amber-700/60 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                    <div>
                        <span class="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">In-Feed Native Ad</span>
                        <p class="text-sm font-bold text-slate-800 dark:text-slate-200">Google AdSense In-Feed Unit</p>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Blends naturally between PDF downloads for high click-through rates.</p>
                    </div>
                    <button onclick="openSetupGuide()" class="shrink-0 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors">
                        Configure Ad
                    </button>
                </div>
            `;
            grid.appendChild(adCard);
        }
    });

    lucide.createIcons();
}

// Category Filter Logic
function setCategory(category) {
    activeCategory = category;
    document.querySelectorAll('.category-btn').forEach(btn => {
        if (btn.textContent.includes(category) || (category === 'All' && btn.textContent.includes('All'))) {
            btn.className = "category-btn active whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition-all";
        } else {
            btn.className = "category-btn whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-400 transition-all";
        }
    });
    filterPDFs();
}

// Search & Filter
function filterPDFs() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const filtered = pdfData.filter(pdf => {
        const matchesCat = activeCategory === 'All' || pdf.subject === activeCategory;
        const matchesQuery = pdf.title.toLowerCase().includes(query) || pdf.subject.toLowerCase().includes(query);
        return matchesCat && matchesQuery;
    });
    renderPDFs(filtered);
}

// Ad-Supported Download Modal with 5-second countdown
function openDownloadModal(id) {
    selectedPdf = pdfData.find(p => p.id === id);
    if (!selectedPdf) return;

    document.getElementById('modalPdfTitle').textContent = selectedPdf.title;
    document.getElementById('modalPdfMeta').textContent = `${selectedPdf.subject} • ${selectedPdf.pages} • ${selectedPdf.size}`;

    const modal = document.getElementById('downloadModal');
    const btn = document.getElementById('finalDownloadBtn');
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    let timeLeft = 5;
    btn.disabled = true;
    btn.className = "w-full py-3.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-500 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-not-allowed";
    btn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Preparing PDF... (<span id="countdownNum">${timeLeft}</span>s)</span>`;
    lucide.createIcons();

    clearInterval(countdownTimer);
    countdownTimer = setInterval(() => {
        timeLeft--;
        const numEl = document.getElementById('countdownNum');
        if (numEl) numEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(countdownTimer);
            btn.disabled = false;
            btn.className = "w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer";
            btn.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4"></i><span>Click Here to Download PDF</span>`;
            lucide.createIcons();
        }
    }, 1000);
}

function closeDownloadModal() {
    clearInterval(countdownTimer);
    const modal = document.getElementById('downloadModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function triggerActualDownload() {
    if (!selectedPdf) return;
    window.open(selectedPdf.url, '_blank');
    showToast(`Opening "${selectedPdf.title}"!`);
    closeDownloadModal();
}

// Toggle Ad Placeholder Visibility
function toggleAdMode() {
    adsVisible = !adsVisible;
    document.querySelectorAll('.ad-container').forEach(el => {
        el.classList.toggle('hidden', !adsVisible);
    });
    document.getElementById('toggle-ads-text').textContent = adsVisible ? 'Ad Slots: Visible' : 'Ad Slots: Hidden';
}

// Setup Guide Modal
function openSetupGuide() {
    const modal = document.getElementById('setupGuideModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeSetupGuide() {
    const modal = document.getElementById('setupGuideModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
}

// 3. FLASK BACKEND AUTHENTICATION (Login / Register / Logout)
function openAuthModal(mode = 'login') {
    const modal = document.getElementById('authModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    switchAuthTab(mode);
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.getElementById('authError').classList.add('hidden');
}

function switchAuthTab(mode) {
    authMode = mode;
    const isLogin = mode === 'login';
    document.getElementById('nameField').classList.toggle('hidden', isLogin);
    document.getElementById('authName').required = !isLogin;
    document.getElementById('authTitle').textContent = isLogin ? 'Student Login' : 'Create Account';
    document.getElementById('authSubtitle').textContent = isLogin ? 'Sign in to The Self Learner portal' : 'Join for free PDFs & study updates';
    document.getElementById('authSubmitBtn').textContent = isLogin ? 'Login to Portal' : 'Create Free Account';
    document.getElementById('authError').classList.add('hidden');

    document.getElementById('tabLogin').className = isLogin
        ? 'py-2 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm transition-all'
        : 'py-2 rounded-lg text-xs font-bold text-slate-500 dark:text-slate-400 transition-all';
    document.getElementById('tabRegister').className = !isLogin
        ? 'py-2 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm transition-all'
        : 'py-2 rounded-lg text-xs font-bold text-slate-500 dark:text-slate-400 transition-all';
}

async function submitAuthForm(e) {
    e.preventDefault();
    const errEl = document.getElementById('authError');
    errEl.classList.add('hidden');

    const endpoint = authMode === 'login' ? '/api/login' : '/api/register';
    const payload = {
        email: document.getElementById('authEmail').value.trim(),
        password: document.getElementById('authPassword').value
    };
    if (authMode === 'register') {
        payload.name = document.getElementById('authName').value.trim();
    }

    try {
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();

        if (!res.ok) {
            errEl.textContent = data.error || 'Authentication failed.';
            errEl.classList.remove('hidden');
            return;
        }

        if (authMode === 'register') {
            showToast('Account created! Please log in.');
            switchAuthTab('login');
        } else {
            showToast(`Welcome back, ${data.user.name}!`);
            closeAuthModal();
            updateAuthUI(data.user);
        }
    } catch (err) {
        errEl.textContent = 'Backend not reachable. Run "python app.py" to enable login.';
        errEl.classList.remove('hidden');
    }
}

async function checkAuthStatus() {
    try {
        const res = await fetch('/api/me');
        if (!res.ok) return;
        const data = await res.json();
        if (data.authenticated && data.user) {
            updateAuthUI(data.user);
        }
    } catch (err) {
        // Static preview mode (no Flask running)
    }
}

async function logoutUser() {
    try {
        await fetch('/api/logout', { method: 'POST' });
        updateAuthUI(null);
        showToast('Logged out successfully.');
    } catch (err) {
        showToast('Could not log out.');
    }
}

function updateAuthUI(user) {
    const area = document.getElementById('authArea');
    if (!area) return;

    if (user) {
        area.innerHTML = `
            <span class="hidden sm:inline text-xs font-semibold text-slate-700 dark:text-slate-200 px-2">Hi, ${user.name}</span>
            <button onclick="logoutUser()" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Logout
            </button>
        `;
    } else {
        area.innerHTML = `
            <button onclick="openAuthModal('login')" class="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 shadow-sm">
                <i data-lucide="user" class="w-4 h-4"></i>
                <span>Login</span>
            </button>
        `;
    }
    lucide.createIcons();
}

// Toast Notification Helper
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 3500);
}
