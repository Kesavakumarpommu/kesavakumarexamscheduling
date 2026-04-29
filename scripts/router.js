// ===== ROUTER =====
window.AppRouter = {
  currentPage: 'dashboard',

  pages: {
    dashboard: { render: () => window.PageDashboard.render(), title: 'Dashboard' },
    timetable: { render: () => window.PageTimetable.render(), title: 'Exam Timetable' },
    rooms: { render: () => window.PageRooms.render(), title: 'Room Allocation' },
    invigilators: { render: () => window.PageInvigilators.render(), title: 'Invigilators' },
    conflicts: { render: () => window.PageConflicts.render(), title: 'Conflict Detection' },
    markentry: { render: () => window.PageMarkEntry.render(), title: 'Mark Entry' },
    grades: { render: () => window.PageGrades.render(), title: 'Grades & GPA' },
    reports: { render: () => window.PageReports.render(), title: 'Reports & Transcripts' },
    notifications: { render: () => window.PageNotifications.render(), title: 'Notifications' },
  },

  navigate(page) {
    if (!this.pages[page]) return;
    this.currentPage = page;

    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const activeLink = document.querySelector(`.nav-item[data-page="${page}"]`);
    if (activeLink) activeLink.classList.add('active');

    // Update breadcrumb
    document.getElementById('pageBreadcrumb').textContent = this.pages[page].title;

    // Render page
    const container = document.getElementById('pageContainer');
    container.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.innerHTML = this.pages[page].render();
    container.appendChild(wrapper);

    // Re-run page init if needed
    if (this.pages[page].init) this.pages[page].init();

    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('open');

    // Scroll to top
    container.parentElement.scrollTop = 0;
  },
};

// Bind nav items
document.querySelectorAll('.nav-item[data-page]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    AppRouter.navigate(link.dataset.page);
  });
});

// Initial render
AppRouter.navigate('dashboard');
