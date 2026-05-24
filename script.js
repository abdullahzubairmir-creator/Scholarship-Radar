// ======================== MOCK DATA ========================
const scholarships = [
    {
        title: "Global Excellence Scholarship",
        country: "UK",
        deadline: "Oct 15, 2026",
        description: "Full tuition fee waiver for outstanding international students pursuing a Master's degree."
    },
    {
        title: "Fulbright Foreign Student Program",
        country: "USA",
        deadline: "Varies",
        description: "Enables graduate students, young professionals, and artists to study and conduct research."
    },
    {
        title: "Eiffel Excellence Scholarship",
        country: "France",
        deadline: "Jan 10, 2027",
        description: "Developed by the Ministry for Europe and Foreign Affairs to attract top foreign students."
    },
    {
        title: "DAAD Scholarships",
        country: "Germany",
        deadline: "Nov 1, 2026",
        description: "Supports over 100,000 German and international students and researchers around the globe."
    },
    {
        title: "Australia Awards Scholarships",
        country: "Australia",
        deadline: "Apr 30, 2027",
        description: "Long-term development awards administered by the Department of Foreign Affairs and Trade."
    },
    {
        title: "Swiss Government Excellence",
        country: "Switzerland",
        deadline: "Dec 5, 2026",
        description: "Aimed at young researchers from abroad who have completed a master's degree or PhD."
    }
];

// ======================== LOAD SCHOLARSHIPS ========================
function loadScholarships() {
    const feed = document.getElementById('scholarships-feed');
    feed.innerHTML = '';

    scholarships.forEach(scholarship => {
        const card = document.createElement('div');
        card.className = 'scholarship-card glass-panel';

        card.innerHTML = `
            <div class="tag">${scholarship.country}</div>
            <h3>${scholarship.title}</h3>
            <p>${scholarship.description}</p>
            <div class="card-footer">
                <span style="font-size: 0.85rem; color: var(--text-muted);">
                    <i class="fa-regular fa-clock"></i> Deadline: ${scholarship.deadline}
                </span>
                <button class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">Apply</button>
            </div>
        `;
        feed.appendChild(card);
    });
}

// ======================== DESKTOP NOTIFICATIONS ========================
document.getElementById('notification-bell').addEventListener('click', function(e) {
    e.stopPropagation();
    const dropdown = document.getElementById('notification-dropdown');
    dropdown.classList.toggle('show');
    if (dropdown.classList.contains('show')) {
        document.getElementById('notification-count').style.display = 'none';
    }
});

document.addEventListener('click', function() {
    const dropdown = document.getElementById('notification-dropdown');
    if (dropdown && dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
    }
});

// ======================== MOBILE HAMBURGER MENU ========================
const hamburgerBtn  = document.getElementById('hamburger-btn');
const mobileMenu    = document.getElementById('mobile-menu');
const menuOverlay   = document.getElementById('mobile-menu-overlay');
const menuCloseBtn  = document.getElementById('mobile-menu-close');

function openMobileMenu() {
    mobileMenu.classList.add('open');
    menuOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    menuOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

if (hamburgerBtn)  hamburgerBtn.addEventListener('click', openMobileMenu);
if (menuCloseBtn)  menuCloseBtn.addEventListener('click', closeMobileMenu);
if (menuOverlay)   menuOverlay.addEventListener('click', closeMobileMenu);

// Mobile bottom nav active state
document.querySelectorAll('.mob-nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.mob-nav-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// ======================== MODAL LOGIC ========================
function openModal(modalId) {
    document.getElementById(modalId).classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

function switchModal(closeId, openId) {
    closeModal(closeId);
    openModal(openId);
}

// Close modals on backdrop click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) closeModal(this.id);
    });
});

// ======================== AUTH LOGIC (MOCK) ========================
let currentUser = null;

document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name  = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const referralInput = document.getElementById('referral-code-input').value;

    const refCode = name.substring(0, 3).toUpperCase() + Math.floor(Math.random() * 10000);

    currentUser = {
        name: name,
        email: email,
        referralCode: refCode,
        referralsCount: referralInput ? 1 : 0
    };

    loginUser(currentUser);
    closeModal('signup-modal');
    addNotification(`Welcome ${name}! Check out your referral program.`);
});

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    currentUser = {
        name: "Demo User",
        email: "demo@example.com",
        referralCode: "DEMO123",
        referralsCount: 2
    };
    loginUser(currentUser);
    closeModal('login-modal');
});

function loginUser(user) {
    // Desktop
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('user-profile').style.display = 'flex';
    document.getElementById('user-greeting').innerHTML = `Hello, <a href="#" onclick="openModal('referral-modal')">${user.name}</a>`;

    // Mobile menu
    const mobileAuthBtns    = document.getElementById('mobile-auth-buttons');
    const mobileUserProfile = document.getElementById('mobile-user-profile');
    const mobileGreeting    = document.getElementById('mobile-user-greeting');
    if (mobileAuthBtns)    mobileAuthBtns.style.display    = 'none';
    if (mobileUserProfile) mobileUserProfile.style.display = 'flex';
    if (mobileGreeting)    mobileGreeting.textContent      = `Hello, ${user.name}`;

    // Referral
    document.getElementById('user-referral-code').value = user.referralCode;
    document.getElementById('referral-stats').innerHTML = `You have referred <strong>${user.referralsCount}</strong> friends.`;
}

function logout() {
    currentUser = null;
    // Desktop
    document.getElementById('auth-section').style.display = 'flex';
    document.getElementById('user-profile').style.display = 'none';

    // Mobile menu
    const mobileAuthBtns    = document.getElementById('mobile-auth-buttons');
    const mobileUserProfile = document.getElementById('mobile-user-profile');
    if (mobileAuthBtns)    mobileAuthBtns.style.display    = 'flex';
    if (mobileUserProfile) mobileUserProfile.style.display = 'none';

    closeMobileMenu();
}

// ======================== NOTIFICATIONS ========================
function addNotification(message) {
    const list  = document.getElementById('notification-list');
    const li    = document.createElement('li');
    li.textContent = message;
    list.prepend(li);

    // Desktop badge
    const badge = document.getElementById('notification-count');
    if (badge) {
        badge.style.display = 'inline-block';
        badge.textContent   = parseInt(badge.textContent || 0) + 1;
    }
    // Mobile badge
    const mobileBadge = document.getElementById('mobile-notification-count');
    if (mobileBadge) {
        mobileBadge.style.display = 'inline-block';
        mobileBadge.textContent   = parseInt(mobileBadge.textContent || 0) + 1;
    }
}

// ======================== REFERRAL ========================
function copyReferralCode() {
    const codeInput = document.getElementById('user-referral-code');
    codeInput.select();
    document.execCommand("copy");
    alert("Referral code copied: " + codeInput.value);
}

// ======================== INIT ========================
window.onload = function() {
    loadScholarships();
};
