// ===== INVIGILATORS PAGE =====
window.PageInvigilators = {
  render() {
    const { invigilators, exams } = AppData;
    const rows = invigilators.map(inv => {
      const assignments = exams.filter(e => e.invigilator === inv.name);
      const load = assignments.length;
      const loadPct = Math.round((load / inv.maxLoad) * 100);
      const loadColor = loadPct >= 100 ? 'var(--red)' : loadPct >= 66 ? 'var(--amber)' : 'var(--green)';
      return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="user-avatar" style="width:30px;height:30px;font-size:0.63rem">${inv.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
            <div class="td-primary">${inv.name}</div>
          </div>
        </td>
        <td><span class="badge badge-muted">${inv.dept}</span></td>
        <td class="td-mono" style="font-size:0.78rem">${inv.email}</td>
        <td>
          <div style="display:flex;align-items:center;gap:8px">
            <div style="flex:1;height:5px;background:var(--navy-800);border-radius:3px;min-width:60px">
              <div style="height:100%;border-radius:3px;background:${loadColor};width:${loadPct}%;transition:width 0.5s"></div>
            </div>
            <span class="font-mono text-sm" style="color:${loadColor}">${load}/${inv.maxLoad}</span>
          </div>
        </td>
        <td>${assignments.length > 0 ? assignments.map(a => `<span class="badge badge-blue" style="margin:1px">${a.subjectCode}</span>`).join('') : '<span class="text-muted">—</span>'}</td>
        <td>
          <button class="btn btn-secondary btn-xs" onclick="PageInvigilators.assign(${inv.id})">Assign</button>
          <button class="btn btn-ghost btn-xs" onclick="PageInvigilators.viewDuties(${inv.id})">Duties</button>
        </td>
      </tr>`;
    }).join('');

    const totalAssigned = invigilators.filter(i => AppData.exams.some(e => e.invigilator === i.name)).length;

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Invigilator Management</div>
        <div class="page-subtitle">${totalAssigned} of ${invigilators.length} faculty assigned · Balanced duty allocation</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="PageInvigilators.autoAssign()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Auto-Assign
        </button>
        <button class="btn btn-primary" onclick="PageInvigilators.addFaculty()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          Add Faculty
        </button>
      </div>
    </div>

    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
      <div class="stat-card gold"><div class="stat-label">Total Faculty</div><div class="stat-value">${invigilators.length}</div></div>
      <div class="stat-card blue"><div class="stat-label">Assigned</div><div class="stat-value">${totalAssigned}</div></div>
      <div class="stat-card green"><div class="stat-label">Available</div><div class="stat-value">${invigilators.length - totalAssigned}</div></div>
      <div class="stat-card red"><div class="stat-label">Overloaded</div><div class="stat-value">0</div></div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title">Faculty Duty Roster</div>
        <div class="search-bar" style="max-width:220px">
          <svg viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <input type="text" placeholder="Search faculty..." oninput="PageInvigilators.search(this.value)" />
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Faculty</th><th>Department</th><th>Email</th><th>Load</th><th>Assigned Exams</th><th>Actions</th>
            </tr>
          </thead>
          <tbody id="invBody">${rows}</tbody>
        </table>
      </div>
    </div>
    `;
  },

  search(val) {
    const rows = document.querySelectorAll('#invBody tr');
    rows.forEach(r => { r.style.display = r.textContent.toLowerCase().includes(val.toLowerCase()) ? '' : 'none'; });
  },

  assign(id) {
    const inv = AppData.invigilators.find(i => i.id === id);
    const unassigned = AppData.exams.filter(e => !AppData.invigilators.find(i => i.name === e.invigilator && i.id === id));
    showModal(`Assign Duties — ${inv.name}`, `
      <p class="text-muted" style="margin-bottom:14px">Select exams to assign as invigilator duty.</p>
      ${AppData.exams.map(e => `
        <label style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);cursor:pointer">
          <input type="checkbox" ${e.invigilator === inv.name ? 'checked' : ''} onchange="PageInvigilators.toggleAssign('${e.id}','${inv.name}',this.checked)" />
          <span style="color:var(--text-primary)">${e.subjectCode}</span>
          <span class="text-muted">${e.subjectName}</span>
          <span class="badge badge-muted" style="margin-left:auto">${App.formatDate(e.date)}</span>
        </label>`).join('')}
    `, `<button class="btn btn-primary" onclick="document.querySelector('.modal-overlay').remove()">Done</button>`);
  },

  toggleAssign(examId, name, checked) {
    const exam = AppData.exams.find(e => String(e.id) === String(examId));
    if (!exam) return;
    exam.invigilator = checked ? name : '—';
    showToast(checked ? `Assigned ${name}` : 'Assignment removed', 'success');
  },

  viewDuties(id) {
    const inv = AppData.invigilators.find(i => i.id === id);
    const duties = AppData.exams.filter(e => e.invigilator === inv.name);
    const rows = duties.length > 0
      ? duties.map(e => `<tr><td class="td-mono">${e.subjectCode}</td><td>${e.subjectName}</td><td>${App.formatDate(e.date)}</td><td>${e.timeSlot}</td><td>${e.room}</td></tr>`).join('')
      : `<tr><td colspan="5" class="text-muted" style="text-align:center;padding:20px">No duties assigned</td></tr>`;
    showModal(`Duty Sheet — ${inv.name}`, `
      <table style="width:100%">
        <thead><tr><th>Code</th><th>Subject</th><th>Date</th><th>Time</th><th>Room</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `);
  },

  autoAssign() {
    let changes = 0;
    AppData.exams.forEach(exam => {
      if (!exam.invigilator || exam.invigilator === '—') {
        const available = AppData.invigilators.find(i => {
          const load = AppData.exams.filter(e => e.invigilator === i.name).length;
          return load < i.maxLoad;
        });
        if (available) { exam.invigilator = available.name; changes++; }
      }
    });
    showToast(`Auto-assigned ${changes} exam slots`, 'success');
    AppRouter.navigate('invigilators');
  },

  addFaculty() {
    showModal('Add Faculty Member', `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Full Name</label><input type="text" class="form-control" id="m-fname" placeholder="Dr. Name Surname" /></div>
        <div class="form-group"><label class="form-label">Department</label>
          <select class="form-control" id="m-fdept"><option>CSE</option><option>ECE</option><option>MATH</option><option>MECH</option></select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-control" id="m-femail" placeholder="faculty@university.edu" /></div>
        <div class="form-group"><label class="form-label">Max Exam Load</label><input type="number" class="form-control" id="m-fload" value="3" min="1" max="6" /></div>
      </div>
    `, `
      <button class="btn btn-ghost" onclick="document.querySelector('.modal-overlay').remove()">Cancel</button>
      <button class="btn btn-primary" onclick="PageInvigilators.saveFaculty()">Add Faculty</button>
    `);
  },

  saveFaculty() {
    const name = document.getElementById('m-fname').value.trim();
    if (!name) { showToast('Name is required', 'error'); return; }
    AppData.invigilators.push({
      id: Date.now(),
      name,
      dept: document.getElementById('m-fdept').value,
      email: document.getElementById('m-femail').value,
      phone: '',
      assigned: 0,
      maxLoad: parseInt(document.getElementById('m-fload').value) || 3,
    });
    document.querySelector('.modal-overlay')?.remove();
    showToast('Faculty added', 'success');
    AppRouter.navigate('invigilators');
  },
};
