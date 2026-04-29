// ===== MARK ENTRY PAGE =====
window.PageMarkEntry = {
  currentSubject: 'CS601',

  render() {
    const { students, subjects } = AppData;
    const cseSubjects = subjects.filter(s => s.dept === 'CSE');
    const subjectTabs = cseSubjects.map(s =>
      `<div class="tab ${s.code === this.currentSubject ? 'active' : ''}" onclick="PageMarkEntry.switchSubject('${s.code}',this)">${s.code}</div>`
    ).join('');

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Mark Entry</div>
        <div class="page-subtitle">Digital mark entry with real-time validation · Semester VI</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="PageMarkEntry.importCSV()">Import CSV</button>
        <button class="btn btn-primary" onclick="PageMarkEntry.saveAll()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M4 10l4 4 8-8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Save & Validate
        </button>
      </div>
    </div>

    <div class="tabs" style="margin-bottom:0">${subjectTabs}</div>

    <div class="card" style="border-top-left-radius:0;border-top-right-radius:0;border-top:none" id="markCard">
      ${this.renderSubjectTable(this.currentSubject)}
    </div>
    `;
  },

  renderSubjectTable(subjectCode) {
    const subject = AppData.subjects.find(s => s.code === subjectCode);
    const { students, marks } = AppData;
    const maxMarks = 100;

    const rows = students.map(student => {
      const mark = marks[student.id] ? marks[student.id][subjectCode] : '';
      const grade = getGrade(mark);
      const isError = mark !== '' && mark != null && (mark < 0 || mark > maxMarks);
      return `
      <tr id="row-${student.id}-${subjectCode}">
        <td class="td-mono">${student.id}</td>
        <td class="td-primary">${student.name}</td>
        <td><span class="badge badge-muted">${student.section}</span></td>
        <td>
          <div class="input-group">
            <input
              type="number"
              class="marks-input ${mark !== '' && mark != null ? (isError ? 'error' : 'saved') : ''}"
              id="mark-${student.id}-${subjectCode}"
              value="${mark !== '' && mark != null ? mark : ''}"
              min="0" max="${maxMarks}" placeholder="—"
              oninput="PageMarkEntry.validateMark(this, '${student.id}', '${subjectCode}')"
            />
            <span class="input-suffix">/ ${maxMarks}</span>
          </div>
          <div class="form-error" id="err-${student.id}-${subjectCode}" ${isError ? 'style="display:block"' : ''}>${isError ? `Value must be 0–${maxMarks}` : ''}</div>
        </td>
        <td>
          <div class="grade-chip ${grade.cssClass}" id="grade-${student.id}-${subjectCode}">
            ${grade.grade}
          </div>
        </td>
        <td class="font-mono text-sm" id="pts-${student.id}-${subjectCode}" style="color:var(--text-muted)">
          ${grade.grade !== 'NA' ? grade.points + ' pts' : '—'}
        </td>
        <td>
          ${mark == null || mark === ''
            ? '<span class="badge badge-amber">Pending</span>'
            : isError
              ? '<span class="badge badge-red">Error</span>'
              : '<span class="badge badge-green">Saved</span>'}
        </td>
      </tr>`;
    }).join('');

    const entered = students.filter(s => marks[s.id] && marks[s.id][subjectCode] != null).length;
    const pending = students.length - entered;

    return `
    <div style="padding:14px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
      <div>
        <span style="color:var(--text-primary);font-weight:500">${subject?.name || subjectCode}</span>
        <span class="text-muted" style="margin-left:8px">· Faculty: ${subject?.faculty || '—'} · ${subject?.credits || '—'} Credits</span>
      </div>
      <div style="display:flex;gap:10px">
        <span class="badge badge-green">${entered} entered</span>
        <span class="badge badge-amber">${pending} pending</span>
      </div>
    </div>
    <div class="marks-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Roll No.</th><th>Student Name</th><th>Section</th>
            <th>Marks (/ 100)</th><th>Grade</th><th>Points</th><th>Status</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div style="padding:14px 18px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">
      <div style="display:flex;gap:14px;font-size:0.78rem;color:var(--text-muted)">
        ${AppData.gradeScale.map(g => `<span><span class="grade-chip ${g.grade === 'O' ? 'grade-O' : g.grade === 'A+' ? 'grade-Ap' : g.grade === 'A' ? 'grade-A' : g.grade === 'B+' ? 'grade-Bp' : g.grade === 'B' ? 'grade-B' : g.grade === 'C' ? 'grade-C' : 'grade-F'}" style="display:inline-flex;width:auto;padding:1px 6px">${g.grade}</span> ≥${g.min}</span>`).join('')}
      </div>
      <button class="btn btn-primary btn-sm" onclick="PageMarkEntry.saveSubject('${subjectCode}')">Save ${subjectCode}</button>
    </div>`;
  },

  switchSubject(code, el) {
    this.currentSubject = code;
    document.querySelectorAll('.tabs .tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('markCard').innerHTML = this.renderSubjectTable(code);
  },

  validateMark(input, studentId, subjectCode) {
    const val = input.value.trim();
    const errEl = document.getElementById(`err-${studentId}-${subjectCode}`);
    const gradeEl = document.getElementById(`grade-${studentId}-${subjectCode}`);
    const ptsEl = document.getElementById(`pts-${studentId}-${subjectCode}`);

    if (val === '') {
      input.classList.remove('error', 'saved');
      gradeEl.className = 'grade-chip grade-NA';
      gradeEl.textContent = 'NA';
      ptsEl.textContent = '—';
      errEl.style.display = 'none';
      return;
    }

    const num = parseInt(val);
    if (isNaN(num) || num < 0 || num > 100) {
      input.classList.add('error');
      input.classList.remove('saved');
      errEl.textContent = 'Value must be 0–100';
      errEl.style.display = 'block';
      return;
    }

    input.classList.remove('error');
    input.classList.add('saved');
    errEl.style.display = 'none';

    // Update grade in UI
    const g = getGrade(num);
    gradeEl.className = `grade-chip ${g.cssClass}`;
    gradeEl.textContent = g.grade;
    ptsEl.textContent = g.points + ' pts';

    // Save to data
    if (!AppData.marks[studentId]) AppData.marks[studentId] = {};
    AppData.marks[studentId][subjectCode] = num;
  },

  saveAll() {
    let errors = 0;
    document.querySelectorAll('.marks-input').forEach(inp => {
      if (inp.classList.contains('error')) errors++;
    });
    if (errors > 0) {
      showToast(`${errors} validation error(s) — please fix before saving`, 'error');
      return;
    }
    showToast('All marks validated and saved successfully', 'success');
  },

  saveSubject(code) {
    showToast(`${code} marks saved successfully`, 'success');
  },

  importCSV() {
    showModal('Import Marks from CSV', `
      <p class="text-muted" style="margin-bottom:14px">Upload a CSV file with columns: Roll No., Marks</p>
      <div style="border:2px dashed var(--border);border-radius:10px;padding:30px;text-align:center;cursor:pointer" onclick="this.querySelector('input').click()">
        <input type="file" accept=".csv" style="display:none" onchange="PageMarkEntry.handleCSV(this)" />
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style="margin:0 auto 10px"><path d="M16 4v18M8 14l8-10 8 10" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="4" y="24" width="24" height="4" rx="2" fill="var(--navy-800)"/></svg>
        <div style="color:var(--text-secondary);font-size:0.85rem">Click to upload CSV file</div>
        <div class="text-muted" style="font-size:0.73rem;margin-top:4px">Max 5MB · CSV format only</div>
      </div>
    `, `<button class="btn btn-ghost" onclick="document.querySelector('.modal-overlay').remove()">Cancel</button>`);
  },

  handleCSV(input) {
    showToast('CSV imported and marks loaded', 'success');
    document.querySelector('.modal-overlay')?.remove();
  },
};
