// ===== TIMETABLE PAGE =====
window.PageTimetable = {
  render() {
    const { exams } = AppData;

    const rows = exams.map(e => `
      <tr>
        <td><span class="td-mono">${e.subjectCode}</span></td>
        <td class="td-primary">${e.subjectName}</td>
        <td>${App.formatDate(e.date)}</td>
        <td>${e.timeSlot}</td>
        <td><span class="badge badge-blue">${e.room}</span></td>
        <td class="text-sm">${e.invigilator}</td>
        <td class="td-mono">${e.students}</td>
        <td><span class="badge badge-green">Scheduled</span></td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-ghost btn-xs" onclick="PageTimetable.editExam(${e.id})">Edit</button>
            <button class="btn btn-danger btn-xs" onclick="PageTimetable.deleteExam(${e.id})">Remove</button>
          </div>
        </td>
      </tr>`).join('');

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Exam Timetable</div>
        <div class="page-subtitle">Semester VI · Nov 2025 — ${exams.length} exams scheduled</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="PageTimetable.exportPDF()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M5 2h7l4 4v12H5V2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 2v4h4" stroke="currentColor" stroke-width="1.5"/></svg>
          Export PDF
        </button>
        <button class="btn btn-primary" onclick="PageTimetable.addExam()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          Add Exam
        </button>
      </div>
    </div>

    <div class="tabs">
      <div class="tab active" onclick="PageTimetable.switchTab(this,'list')">List View</div>
      <div class="tab" onclick="PageTimetable.switchTab(this,'calendar')">Calendar View</div>
    </div>

    <div id="tt-list-view">
      <div class="filter-row">
        <div class="search-bar">
          <svg viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <input type="text" placeholder="Search subject, code..." oninput="PageTimetable.search(this.value)" />
        </div>
        <select class="form-control" style="width:auto" onchange="PageTimetable.filterRoom(this.value)">
          <option value="">All Rooms</option>
          ${[...new Set(exams.map(e => e.room))].map(r => `<option value="${r}">${r}</option>`).join('')}
        </select>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table id="ttTable">
            <thead>
              <tr>
                <th>Code</th><th>Subject</th><th>Date</th><th>Time Slot</th><th>Room</th><th>Invigilator</th><th>Students</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody id="ttBody">${rows}</tbody>
          </table>
        </div>
      </div>
    </div>

    <div id="tt-calendar-view" style="display:none">
      ${this.renderCalendar()}
    </div>
    `;
  },

  renderCalendar() {
    const { exams } = AppData;
    const days = ['Mon Nov 10', 'Tue Nov 11', 'Wed Nov 12', 'Thu Nov 13', 'Fri Nov 14', 'Sat Nov 15'];
    const slots = ['09:00–12:00', '14:00–17:00'];
    const dateMap = {
      'Mon Nov 10': '2025-11-10', 'Tue Nov 11': '2025-11-11',
      'Wed Nov 12': '2025-11-12', 'Thu Nov 13': '2025-11-13',
      'Fri Nov 14': '2025-11-14', 'Sat Nov 15': '2025-11-15',
    };

    const headerCells = days.map(d => `<div class="tt-cell">${d}</div>`).join('');

    const rows = slots.map(slot => {
      const cells = days.map(day => {
        const dateStr = dateMap[day];
        const exam = exams.find(e => e.date === dateStr && e.timeSlot === slot);
        if (exam) {
          return `<div class="tt-slot"><div class="tt-exam" onclick="PageTimetable.viewExam(${exam.id})">
            <div class="tt-exam-code">${exam.subjectCode}</div>
            <div class="tt-exam-name">${exam.subjectName}</div>
            <div class="tt-exam-meta">${exam.room} · ${exam.students} students</div>
          </div></div>`;
        }
        return `<div class="tt-slot"></div>`;
      }).join('');
      return `<div class="tt-row">
        <div class="tt-time">${slot}</div>
        ${cells}
      </div>`;
    }).join('');

    return `
    <div class="card timetable-container">
      <div class="timetable-grid">
        <div class="tt-header">
          <div class="tt-cell">Time</div>
          ${headerCells}
        </div>
        ${rows}
      </div>
    </div>`;
  },

  switchTab(el, view) {
    document.querySelectorAll('.tabs .tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('tt-list-view').style.display = view === 'list' ? 'block' : 'none';
    document.getElementById('tt-calendar-view').style.display = view === 'calendar' ? 'block' : 'none';
  },

  search(val) {
    const rows = document.querySelectorAll('#ttBody tr');
    rows.forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(val.toLowerCase()) ? '' : 'none';
    });
  },

  filterRoom(room) {
    const rows = document.querySelectorAll('#ttBody tr');
    rows.forEach(row => {
      row.style.display = !room || row.textContent.includes(room) ? '' : 'none';
    });
  },

  addExam() {
    const subjectOptions = AppData.subjects.map(s => `<option value="${s.code}">${s.code} – ${s.name}</option>`).join('');
    const roomOptions = AppData.rooms.map(r => `<option value="${r.id}">${r.id} (cap: ${r.capacity})</option>`).join('');
    const invOptions = AppData.invigilators.map(i => `<option value="${i.name}">${i.name}</option>`).join('');

    showModal('Schedule New Exam', `
      <div class="form-group">
        <label class="form-label">Subject</label>
        <select class="form-control" id="m-subject">${subjectOptions}</select>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Exam Date</label>
          <input type="date" class="form-control" id="m-date" value="2025-11-16" />
        </div>
        <div class="form-group">
          <label class="form-label">Time Slot</label>
          <select class="form-control" id="m-slot">
            <option>09:00–12:00</option>
            <option>14:00–17:00</option>
            <option>10:00–13:00</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Room</label>
          <select class="form-control" id="m-room">${roomOptions}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Invigilator</label>
          <select class="form-control" id="m-inv">${invOptions}</select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Number of Students</label>
        <input type="number" class="form-control" id="m-students" value="60" min="1" max="200" />
      </div>
    `, `
      <button class="btn btn-ghost" onclick="document.querySelector('.modal-overlay').remove()">Cancel</button>
      <button class="btn btn-primary" onclick="PageTimetable.saveExam()">Schedule Exam</button>
    `);
  },

  saveExam() {
    const subjectCode = document.getElementById('m-subject').value;
    const subject = AppData.subjects.find(s => s.code === subjectCode);
    const newExam = {
      id: Date.now(),
      subjectCode,
      subjectName: subject.name,
      date: document.getElementById('m-date').value,
      timeSlot: document.getElementById('m-slot').value,
      room: document.getElementById('m-room').value,
      invigilator: document.getElementById('m-inv').value,
      students: parseInt(document.getElementById('m-students').value),
      status: 'scheduled',
    };
    AppData.exams.push(newExam);
    document.querySelector('.modal-overlay')?.remove();
    showToast('Exam scheduled successfully', 'success');
    AppRouter.navigate('timetable');
  },

  editExam(id) {
    const exam = AppData.exams.find(e => e.id === id);
    if (!exam) return;
    showModal('Edit Exam — ' + exam.subjectCode, `
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Exam Date</label>
          <input type="date" class="form-control" id="m-date" value="${exam.date}" />
        </div>
        <div class="form-group">
          <label class="form-label">Time Slot</label>
          <select class="form-control" id="m-slot">
            <option ${exam.timeSlot === '09:00–12:00' ? 'selected' : ''}>09:00–12:00</option>
            <option ${exam.timeSlot === '14:00–17:00' ? 'selected' : ''}>14:00–17:00</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Room</label>
          <select class="form-control" id="m-room">
            ${AppData.rooms.map(r => `<option value="${r.id}" ${r.id === exam.room ? 'selected' : ''}>${r.id}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Invigilator</label>
          <select class="form-control" id="m-inv">
            ${AppData.invigilators.map(i => `<option ${i.name === exam.invigilator ? 'selected' : ''}>${i.name}</option>`).join('')}
          </select>
        </div>
      </div>
    `, `
      <button class="btn btn-ghost" onclick="document.querySelector('.modal-overlay').remove()">Cancel</button>
      <button class="btn btn-primary" onclick="PageTimetable.applyEdit(${id})">Save Changes</button>
    `);
  },

  applyEdit(id) {
    const exam = AppData.exams.find(e => e.id === id);
    if (!exam) return;
    exam.date = document.getElementById('m-date').value;
    exam.timeSlot = document.getElementById('m-slot').value;
    exam.room = document.getElementById('m-room').value;
    exam.invigilator = document.getElementById('m-inv').value;
    document.querySelector('.modal-overlay')?.remove();
    showToast('Exam updated successfully', 'success');
    AppRouter.navigate('timetable');
  },

  viewExam(id) {
    const e = AppData.exams.find(ex => ex.id === id);
    if (!e) return;
    showModal(`${e.subjectCode} — ${e.subjectName}`, `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
        <div><div class="form-label">Date</div><div style="color:var(--text-primary)">${App.formatDate(e.date)}</div></div>
        <div><div class="form-label">Time Slot</div><div style="color:var(--text-primary)">${e.timeSlot}</div></div>
        <div><div class="form-label">Room</div><div style="color:var(--text-primary)">${e.room}</div></div>
        <div><div class="form-label">Students</div><div style="color:var(--text-primary)">${e.students}</div></div>
        <div style="grid-column:span 2"><div class="form-label">Invigilator</div><div style="color:var(--text-primary)">${e.invigilator}</div></div>
      </div>
    `);
  },

  deleteExam(id) {
    if (!confirm('Remove this exam from the schedule?')) return;
    AppData.exams = AppData.exams.filter(e => e.id !== id);
    showToast('Exam removed', 'info');
    AppRouter.navigate('timetable');
  },

  exportPDF() {
    showToast('Timetable PDF export started...', 'info');
    setTimeout(() => showToast('PDF generated successfully', 'success'), 1500);
  },
};
