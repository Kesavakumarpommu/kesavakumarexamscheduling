// ===== CONFLICTS PAGE =====
window.PageConflicts = {
  render() {
    const { conflicts } = AppData;

    const conflictItems = conflicts.map(c => {
      const severityLabel = c.severity === 'high' ? 'Critical' : c.severity === 'medium' ? 'Warning' : 'Minor';
      const badgeClass = c.severity === 'high' ? 'badge-red' : c.severity === 'medium' ? 'badge-amber' : 'badge-green';
      return `
      <div class="conflict-item">
        <div class="conflict-severity ${c.severity}"></div>
        <div style="flex:1">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            <span style="font-weight:600;color:var(--text-primary)">${c.type}</span>
            <span class="badge ${badgeClass}">${severityLabel}</span>
          </div>
          <div style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:8px;line-height:1.5">${c.description}</div>
          <div style="background:var(--navy-800);border-radius:7px;padding:10px 13px;margin-bottom:10px">
            <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:3px">Suggested Resolution</div>
            <div style="font-size:0.83rem;color:var(--text-secondary)">${c.resolution}</div>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-primary btn-sm" onclick="PageConflicts.resolve(${c.id})">Apply Resolution</button>
            <button class="btn btn-ghost btn-sm" onclick="PageConflicts.dismiss(${c.id})">Dismiss</button>
          </div>
        </div>
      </div>`;
    }).join('');

    const noConflicts = `
    <div class="empty-state">
      <div class="empty-icon">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" stroke="currentColor" stroke-width="2"/><path d="M9 14l3 3 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="empty-title">No conflicts detected</div>
      <div class="empty-desc">All scheduled exams, rooms, and invigilator assignments are conflict-free.</div>
    </div>`;

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Conflict Detection</div>
        <div class="page-subtitle">Automated detection of scheduling conflicts, room clashes, and invigilator issues</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="PageConflicts.runScan()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M4 10a6 6 0 1112 0 6 6 0 01-12 0z" stroke="currentColor" stroke-width="1.5"/><path d="M10 7v3l2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          Run Full Scan
        </button>
      </div>
    </div>

    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:24px">
      <div class="stat-card red">
        <div class="stat-label">Critical</div>
        <div class="stat-value">${conflicts.filter(c=>c.severity==='high').length}</div>
        <div class="stat-change">Needs immediate action</div>
      </div>
      <div class="stat-card gold">
        <div class="stat-label">Warnings</div>
        <div class="stat-value">${conflicts.filter(c=>c.severity==='medium').length}</div>
        <div class="stat-change">Review required</div>
      </div>
      <div class="stat-card blue">
        <div class="stat-label">Minor</div>
        <div class="stat-value">${conflicts.filter(c=>c.severity==='low').length}</div>
        <div class="stat-change">Advisory only</div>
      </div>
      <div class="stat-card green">
        <div class="stat-label">Last Scan</div>
        <div class="stat-value" style="font-size:1.2rem">2h ago</div>
        <div class="stat-change">Automated</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title">Active Conflicts</div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-danger btn-sm" onclick="PageConflicts.resolveAll()" ${conflicts.length === 0 ? 'disabled' : ''}>Resolve All</button>
        </div>
      </div>
      <div class="card-body">
        ${conflicts.length > 0
          ? `<div style="display:flex;flex-direction:column;gap:14px">${conflictItems}</div>`
          : noConflicts}
      </div>
    </div>

    <div class="card" style="margin-top:20px">
      <div class="card-header"><div class="card-title">Conflict Detection Rules</div></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Rule</th><th>Type</th><th>Severity</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td class="td-primary">Same room, same time slot</td><td>Room Booking</td><td><span class="badge badge-red">Critical</span></td><td><span class="badge badge-green">Active</span></td></tr>
            <tr><td class="td-primary">Student enrolled in two simultaneous exams</td><td>Student Clash</td><td><span class="badge badge-amber">Warning</span></td><td><span class="badge badge-green">Active</span></td></tr>
            <tr><td class="td-primary">Invigilator assigned to two exams at same time</td><td>Invigilator</td><td><span class="badge badge-red">Critical</span></td><td><span class="badge badge-green">Active</span></td></tr>
            <tr><td class="td-primary">Room capacity exceeded by registered students</td><td>Capacity</td><td><span class="badge badge-amber">Warning</span></td><td><span class="badge badge-green">Active</span></td></tr>
            <tr><td class="td-primary">Invigilator reported on leave during duty</td><td>Availability</td><td><span class="badge badge-amber">Warning</span></td><td><span class="badge badge-green">Active</span></td></tr>
            <tr><td class="td-primary">Less than 2 days gap between consecutive exams</td><td>Gap Policy</td><td><span class="badge badge-muted">Minor</span></td><td><span class="badge badge-green">Active</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
    `;
  },

  resolve(id) {
    const conf = AppData.conflicts.find(c => c.id === id);
    if (!conf) return;
    AppData.conflicts = AppData.conflicts.filter(c => c.id !== id);
    showToast(`Conflict resolved: ${conf.type}`, 'success');
    AppRouter.navigate('conflicts');
  },

  dismiss(id) {
    AppData.conflicts = AppData.conflicts.filter(c => c.id !== id);
    showToast('Conflict dismissed', 'info');
    AppRouter.navigate('conflicts');
  },

  resolveAll() {
    AppData.conflicts = [];
    showToast('All conflicts resolved', 'success');
    AppRouter.navigate('conflicts');
  },

  runScan() {
    showToast('Running full conflict scan...', 'info');
    setTimeout(() => {
      // Simulate detecting a new conflict
      if (AppData.conflicts.length === 0) {
        showToast('Scan complete — no conflicts detected', 'success');
      } else {
        showToast(`Scan complete — ${AppData.conflicts.length} conflicts found`, 'error');
      }
    }, 1800);
  },
};
