// ===== NOTIFICATIONS PAGE =====
window.PageNotifications = {
  render() {
    const { notifications } = AppData;
    const unreadCount = notifications.filter(n => !n.read).length;

    const iconMap = {
      schedule: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><rect x="2" y="4" width="16" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M6 2v4M14 2v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
      result: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M3 15l4-5 3 3 4-6 3 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      alert: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 3L2 17h16L10 3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 9v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="14.5" r="0.75" fill="currentColor"/></svg>`,
      info: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M10 9v5M10 7v.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    };

    const notifItems = notifications.map(n => `
    <div class="notif-item ${!n.read ? 'unread' : ''}" id="notif-${n.id}">
      <div class="notif-icon ${n.type}">
        ${iconMap[n.type] || iconMap.info}
      </div>
      <div class="notif-body">
        <div class="notif-title">${n.title}</div>
        <div class="notif-desc">${n.desc}</div>
        <div style="display:flex;align-items:center;gap:10px;margin-top:5px">
          <div class="notif-time">${n.time}</div>
          <span class="badge badge-muted" style="font-size:0.62rem">${n.audience}</span>
        </div>
      </div>
      ${!n.read ? `<button class="btn btn-ghost btn-xs" onclick="PageNotifications.markRead(${n.id})">Mark Read</button>` : ''}
    </div>`).join('');

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Notifications</div>
        <div class="page-subtitle">${unreadCount} unread · Automated alerts for schedules, results, and conflicts</div>
      </div>
      <div class="page-actions">
        ${unreadCount > 0 ? `<button class="btn btn-ghost" onclick="PageNotifications.markAllRead()">Mark All Read</button>` : ''}
        <button class="btn btn-primary" onclick="PageNotifications.compose()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M14 2l4 4-9 9H5v-4L14 2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
          Send Notification
        </button>
      </div>
    </div>

    <div class="grid-2-1">
      <div>
        <div class="card">
          <div class="card-header">
            <div class="card-title">All Notifications</div>
            <div style="display:flex;gap:6px">
              <button class="btn btn-ghost btn-xs tab-filter active" onclick="PageNotifications.filter('all',this)">All</button>
              <button class="btn btn-ghost btn-xs tab-filter" onclick="PageNotifications.filter('schedule',this)">Schedule</button>
              <button class="btn btn-ghost btn-xs tab-filter" onclick="PageNotifications.filter('result',this)">Results</button>
              <button class="btn btn-ghost btn-xs tab-filter" onclick="PageNotifications.filter('alert',this)">Alerts</button>
            </div>
          </div>
          <div class="card-body">
            <div class="notif-list" id="notifList">${notifItems}</div>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:20px">
        <div class="card">
          <div class="card-header"><div class="card-title">Send Bulk Alert</div></div>
          <div class="card-body">
            <div class="form-group">
              <label class="form-label">Audience</label>
              <select class="form-control" id="bulk-audience">
                <option value="all">All (Students + Faculty + Parents)</option>
                <option value="student">Students Only</option>
                <option value="faculty">Faculty Only</option>
                <option value="parent">Parents Only</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Type</label>
              <select class="form-control" id="bulk-type">
                <option value="schedule">Schedule Update</option>
                <option value="result">Result Published</option>
                <option value="alert">Urgent Alert</option>
                <option value="info">General Info</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Title</label>
              <input type="text" class="form-control" id="bulk-title" placeholder="Notification title" />
            </div>
            <div class="form-group">
              <label class="form-label">Message</label>
              <textarea class="form-control" id="bulk-msg" rows="3" placeholder="Enter notification message..."></textarea>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
              <label style="display:flex;align-items:center;gap:5px;font-size:0.78rem;color:var(--text-secondary);cursor:pointer"><input type="checkbox" checked style="accent-color:var(--gold-500)" /> Email</label>
              <label style="display:flex;align-items:center;gap:5px;font-size:0.78rem;color:var(--text-secondary);cursor:pointer"><input type="checkbox" checked style="accent-color:var(--gold-500)" /> SMS</label>
              <label style="display:flex;align-items:center;gap:5px;font-size:0.78rem;color:var(--text-secondary);cursor:pointer"><input type="checkbox" style="accent-color:var(--gold-500)" /> Push</label>
            </div>
            <button class="btn btn-primary" style="width:100%" onclick="PageNotifications.sendBulk()">Send Notification</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">Notification Stats</div></div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
            ${[
              { label: 'Total Sent', value: '2,847', change: 'This semester', color: 'var(--gold-400)' },
              { label: 'Email Delivered', value: '97.3%', change: '↑ Delivery rate', color: 'var(--green)' },
              { label: 'SMS Delivered', value: '99.1%', change: '↑ Delivery rate', color: 'var(--green)' },
              { label: 'Unread Alerts', value: unreadCount.toString(), change: 'Action needed', color: unreadCount > 0 ? 'var(--amber)' : 'var(--green)' },
            ].map(s => `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div>
                <div style="font-size:0.82rem;color:var(--text-secondary)">${s.label}</div>
                <div style="font-size:0.72rem;color:var(--text-muted)">${s.change}</div>
              </div>
              <div style="font-family:var(--font-display);font-size:1.3rem;font-weight:700;color:${s.color}">${s.value}</div>
            </div>`).join('<div class="divider" style="margin:6px 0"></div>')}
          </div>
        </div>
      </div>
    </div>
    `;
  },

  markRead(id) {
    const n = AppData.notifications.find(n => n.id === id);
    if (n) n.read = true;
    const item = document.getElementById(`notif-${id}`);
    if (item) {
      item.classList.remove('unread');
      item.querySelector('.btn')?.remove();
    }
    // Update badge
    const unread = AppData.notifications.filter(n => !n.read).length;
    document.querySelectorAll('.topbar-badge, .nav-badge').forEach(b => {
      if (unread === 0) b.style.display = 'none';
      else b.textContent = unread;
    });
    showToast('Marked as read', 'info');
  },

  markAllRead() {
    AppData.notifications.forEach(n => n.read = true);
    document.querySelectorAll('.topbar-badge, .nav-badge').forEach(b => b.style.display = 'none');
    showToast('All notifications marked as read', 'success');
    AppRouter.navigate('notifications');
  },

  filter(type, btn) {
    document.querySelectorAll('.tab-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#notifList .notif-item').forEach(item => {
      if (type === 'all') { item.style.display = ''; return; }
      item.style.display = item.querySelector(`.notif-icon.${type}`) ? '' : 'none';
    });
  },

  compose() {
    document.getElementById('bulk-title')?.focus();
    showToast('Use the Send Bulk Alert form on the right', 'info');
  },

  sendBulk() {
    const title = document.getElementById('bulk-title')?.value.trim();
    const msg = document.getElementById('bulk-msg')?.value.trim();
    if (!title || !msg) { showToast('Please fill title and message', 'error'); return; }
    const audience = document.getElementById('bulk-audience').value;
    const type = document.getElementById('bulk-type').value;

    AppData.notifications.unshift({
      id: Date.now(),
      type,
      title,
      desc: msg,
      time: 'Just now',
      read: false,
      audience,
    });

    document.getElementById('bulk-title').value = '';
    document.getElementById('bulk-msg').value = '';
    showToast(`Notification sent to ${audience} successfully`, 'success');
    AppRouter.navigate('notifications');
  },
};
