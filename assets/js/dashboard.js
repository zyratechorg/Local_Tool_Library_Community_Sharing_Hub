/* ==========================================================================
   COMMON TOOL LIBRARY - Dashboard Dynamic Router & Logic
   Handles hash navigation, views rendering, notifications, search & state
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  checkAuthStatus();
  initDashboardRouter();
  initDashboardSidebar();
  initNotifications();
  initGlobalDashboardSearch();
});

function checkAuthStatus() {
  const userStr = localStorage.getItem('ctl_user');
  if (!userStr && window.location.pathname.includes('dashboard.html')) {
    // If not logged in, set demo user by default so user can preview dashboard seamlessly
    const demoUser = {
      name: 'Alex Morgan',
      email: 'member@example.com',
      plan: 'Builder Member',
      memberSince: 'January 2026'
    };
    localStorage.setItem('ctl_user', JSON.stringify(demoUser));
  }
}

// --- Hash Navigation Router ---
const VALID_HASHES = ['overview', 'browse', 'reservations', 'borrowed', 'history', 'membership', 'profile', 'help'];

function initDashboardRouter() {
  window.addEventListener('hashchange', handleHashChange);
  handleHashChange(); // Handle initial load
}

function handleHashChange() {
  let hash = window.location.hash.replace('#', '');
  if (!VALID_HASHES.includes(hash)) {
    hash = 'overview';
    window.location.hash = '#overview';
  }

  // Update Active Sidebar Link
  document.querySelectorAll('.sidebar-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === `#${hash}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Hide all view panels and show target panel
  document.querySelectorAll('.dash-view').forEach(view => {
    view.classList.remove('active');
  });

  const targetView = document.getElementById(`view-${hash}`);
  if (targetView) {
    targetView.classList.add('active');
  }

  // Update Topbar Title
  const titleMap = {
    overview: 'Member Overview',
    browse: 'Browse Tool Collection',
    reservations: 'My Tool Reservations',
    borrowed: 'Current Borrowings',
    history: 'Borrowing History',
    membership: 'Membership Status & Plan',
    profile: 'Profile & Settings',
    help: 'Help & Community Support'
  };

  const topbarTitle = document.getElementById('topbar-page-title');
  if (topbarTitle) {
    topbarTitle.textContent = titleMap[hash] || 'Dashboard';
  }

  // Render content for specific views dynamically
  renderViewContent(hash);

  // Scroll main workspace to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initDashboardSidebar() {
  const toggleBtn = document.getElementById('dash-mobile-hamburger');
  const sidebar = document.querySelector('.sidebar');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Close sidebar on link click in mobile
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024 && sidebar) {
        sidebar.classList.remove('open');
      }
    });
  });
}

// --- Dynamic Content Rendering per View ---
function renderViewContent(hash) {
  if (hash === 'overview') {
    renderOverview();
  } else if (hash === 'browse') {
    renderBrowseView();
  } else if (hash === 'reservations') {
    renderReservationsView();
  } else if (hash === 'borrowed') {
    renderBorrowedView();
  } else if (hash === 'history') {
    renderHistoryView();
  } else if (hash === 'membership') {
    renderMembershipView();
  } else if (hash === 'profile') {
    renderProfileView();
  } else if (hash === 'help') {
    renderHelpView();
  }
}

// 1. Overview View
function renderOverview() {
  const reservations = getStoredReservations();
  const kpiReservations = document.getElementById('kpi-res-count');
  if (kpiReservations) {
    kpiReservations.textContent = reservations.length;
  }
}

// 2. Browse View (Dashboard Catalog)
function renderBrowseView() {
  const container = document.getElementById('dash-browse-grid');
  if (!container) return;

  const tools = getStoredTools();
  container.innerHTML = tools.map(tool => `
    <div class="tool-card">
      <div class="tool-card-thumb">
        <img src="${tool.image}" alt="${tool.name}">
      </div>
      <div class="tool-card-body">
        <div class="tool-meta">
          <span class="tool-category">${tool.category}</span>
          <span class="badge ${tool.availability === 'Available' ? 'badge-available' : 'badge-reserved'}">
            ${tool.availability}
          </span>
        </div>
        <h3 style="font-size: 1.1rem;">${tool.name}</h3>
        <p style="font-size: 0.85rem; line-clamp: 2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
          ${tool.description}
        </p>
        <div class="tool-actions">
          <button class="btn btn-secondary btn-sm" onclick="openToolDetailModal('${tool.id}')">Details</button>
          <button class="btn btn-primary btn-sm" onclick="openReserveModal('${tool.id}')">Reserve</button>
        </div>
      </div>
    </div>
  `).join('');
}

// 3. My Reservations View
function renderReservationsView() {
  const container = document.getElementById('reservations-list-container');
  if (!container) return;

  const reservations = getStoredReservations();

  if (reservations.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; color: var(--text-muted);">
        <i class="bi bi-calendar-x" style="font-size: 2.5rem; display: block; margin-bottom: 12px; color: var(--brand-clay);"></i>
        <h3>No upcoming reservations</h3>
        <p>Browse the tool collection to reserve equipment for your next DIY project.</p>
        <a href="#browse" class="btn btn-primary btn-sm" style="margin-top: 16px;">Browse Catalog</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="dash-table-wrapper">
      <table class="dash-table">
        <thead>
          <tr>
            <th>Tool Name</th>
            <th>Pickup Date</th>
            <th>Return Date</th>
            <th>Location</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${reservations.map(res => `
            <tr>
              <td><strong>${res.toolName}</strong></td>
              <td>${res.pickupDate}</td>
              <td>${res.returnDate}</td>
              <td>${res.location}</td>
              <td><span class="badge badge-reserved">${res.status}</span></td>
              <td>
                <button class="btn btn-secondary btn-sm" onclick="cancelReservation('${res.id}')">Cancel</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function cancelReservation(resId) {
  if (!confirm('Are you sure you want to cancel this reservation?')) return;
  let reservations = getStoredReservations();
  reservations = reservations.filter(r => r.id !== resId);
  saveStoredReservations(reservations);
  renderReservationsView();
  showSuccessToast('Reservation successfully cancelled.');
}

// 4. Current Borrowings View
function renderBorrowedView() {
  const container = document.getElementById('borrowed-cards-container');
  if (!container) return;

  const borrowedTools = [
    {
      name: "Cordless Drill Kit 18V",
      category: "Power Tools",
      borrowedDate: "Sep 25, 2026",
      dueDate: "Sep 28, 2026",
      daysLeft: 2,
      location: "Northside Tool Library",
      image: "assets/images/power-tools.webp",
      alert: true
    },
    {
      name: "Random Orbital Sander",
      category: "Power Tools",
      borrowedDate: "Sep 22, 2026",
      dueDate: "Oct 02, 2026",
      daysLeft: 6,
      location: "Eastside Branch",
      image: "assets/images/woodworking.webp",
      alert: false
    },
    {
      name: "Garden Rototiller / Cultivator",
      category: "Gardening",
      borrowedDate: "Sep 24, 2026",
      dueDate: "Oct 05, 2026",
      daysLeft: 9,
      location: "West End Hub",
      image: "assets/images/gardening-tools.webp",
      alert: false
    }
  ];

  container.innerHTML = borrowedTools.map(item => `
    <div class="borrow-card">
      <div style="display: flex; gap: 14px; align-items: center;">
        <img src="${item.image}" alt="${item.name}" style="width: 70px; height: 70px; object-fit: cover; border-radius: var(--radius-md);">
        <div>
          <span class="tool-category">${item.category}</span>
          <h4 style="margin-block: 2px 4px;">${item.name}</h4>
          <span class="badge ${item.alert ? 'badge-reserved' : 'badge-available'}">
            <i class="bi bi-clock"></i> ${item.daysLeft} Days Remaining
          </span>
        </div>
      </div>
      <div style="font-size: 0.85rem; color: var(--text-muted); background: var(--bg-surface-elevated); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 4px;">
        <div><strong>Borrowed:</strong> ${item.borrowedDate}</div>
        <div><strong>Due Date:</strong> ${item.dueDate}</div>
        <div><strong>Branch:</strong> ${item.location}</div>
      </div>
      <div style="display: flex; gap: 8px;">
        <button class="btn btn-secondary btn-sm" style="flex: 1;" onclick="openReturnModal('${item.name}', '${item.dueDate}', '${item.location}')">Return Info</button>
      </div>
    </div>
  `).join('');
}

function openReturnModal(name, dueDate, location) {
  alert(`Return Instructions for ${name}:\n\nPlease bring the clean tool along with all included accessories to ${location} before 6:00 PM on ${dueDate}. Safe returns keep our community library strong!`);
}

// 5. Borrowing History View
function renderHistoryView() {
  const container = document.getElementById('history-table-container');
  if (!container) return;

  const historyData = [
    { name: "Variable Speed Jigsaw", category: "Woodworking", dateOut: "Aug 14, 2026", dateIn: "Aug 16, 2026", branch: "Northside Branch", status: "Returned On Time" },
    { name: "Electric Pressure Washer 2000 PSI", category: "Outdoor", dateOut: "Jul 03, 2026", dateIn: "Jul 05, 2026", branch: "Eastside Branch", status: "Returned On Time" },
    { name: "Lawn Core Aerator", category: "Gardening", dateOut: "Jun 12, 2026", dateIn: "Jun 14, 2026", branch: "Northside Branch", status: "Returned On Time" },
    { name: "Dual-Temp Heat Gun Kit", category: "Electrical", dateOut: "May 20, 2026", dateIn: "May 22, 2026", branch: "West End Hub", status: "Returned On Time" },
    { name: "Telescoping Extension Ladder", category: "Hand Tools", dateOut: "Apr 08, 2026", dateIn: "Apr 11, 2026", branch: "Northside Branch", status: "Returned On Time" }
  ];

  container.innerHTML = `
    <div class="dash-table-wrapper">
      <table class="dash-table">
        <thead>
          <tr>
            <th>Tool Name</th>
            <th>Category</th>
            <th>Borrowed Date</th>
            <th>Returned Date</th>
            <th>Branch</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${historyData.map(row => `
            <tr>
              <td><strong>${row.name}</strong></td>
              <td>${row.category}</td>
              <td>${row.dateOut}</td>
              <td>${row.dateIn}</td>
              <td>${row.branch}</td>
              <td><span class="badge badge-available">${row.status}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// 6. Membership View
function renderMembershipView() {
  // Static plan visualization is pre-rendered in HTML, but we can hook interactive actions
}

// 7. Profile View
function renderProfileView() {
  const form = document.getElementById('profile-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showSuccessToast('Profile and notification preferences updated successfully.');
    });
  }
}

// 8. Help & FAQ View
function renderHelpView() {
  const contactForm = document.getElementById('support-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showSuccessToast('Message sent to the Tool Library team! We will reply within 24 hours.');
      contactForm.reset();
    });
  }
}

// Notifications Dropdown Toggle
function initNotifications() {
  const notifBtn = document.getElementById('notif-btn');
  const dropdown = document.getElementById('notif-dropdown');
  const markReadBtn = document.getElementById('mark-notif-read');

  if (notifBtn && dropdown) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('show');
    });

    document.addEventListener('click', () => {
      dropdown.classList.remove('show');
    });

    dropdown.addEventListener('click', (e) => e.stopPropagation());
  }

  if (markReadBtn) {
    markReadBtn.addEventListener('click', () => {
      document.querySelectorAll('.notif-item').forEach(item => item.classList.remove('unread'));
      const badge = document.querySelector('.notif-badge');
      if (badge) badge.style.display = 'none';
      showSuccessToast('All notifications marked as read.');
    });
  }
}

// Global Dashboard Search
function initGlobalDashboardSearch() {
  const searchInput = document.getElementById('dash-global-search');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (!q) return;

    // Switch to browse view if searching tools
    if (window.location.hash !== '#browse') {
      window.location.hash = '#browse';
    }

    const container = document.getElementById('dash-browse-grid');
    if (!container) return;

    const tools = getStoredTools();
    const matches = tools.filter(t => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));

    if (matches.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
          <h4>No tools found for "${q}"</h4>
          <p>Try searching for "drill", "saw", "lawn", or "sander".</p>
        </div>
      `;
    } else {
      container.innerHTML = matches.map(tool => `
        <div class="tool-card">
          <div class="tool-card-thumb"><img src="${tool.image}"></div>
          <div class="tool-card-body">
            <span class="tool-category">${tool.category}</span>
            <h4>${tool.name}</h4>
            <div class="tool-actions">
              <button class="btn btn-secondary btn-sm" onclick="openToolDetailModal('${tool.id}')">Details</button>
              <button class="btn btn-primary btn-sm" onclick="openReserveModal('${tool.id}')">Reserve</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  });
}

// Sign Out Handler
function confirmSignOut() {
  if (confirm('Sign out of your member account?')) {
    localStorage.removeItem('ctl_user');
    window.location.href = 'index.html';
  }
}
