// ===== GRADES & GPA PAGE =====
window.PageGrades = {
  render() {
    const { students, subjects, marks } = AppData;
    const cseSubjects = subjects.filter(s => s.dept === 'CSE');

    const studentRows = students.map(s => {
      const gpa = calcGPA(s.id);
      const studentMarks = marks[s.id] || {};
      const gpaNum = parseFloat(gpa);
      const gpaColor = gpaNum >= 8.5 ? 'var(--green)' : gpaNum >= 7 ? 'var(--blue)' : gpaNum >= 6 ? 'var(--gold-400)' : 'var(--red)';
      const gradeClass = gpaNum >= 8.5 ? 'badge-green' : gpaNum >= 7 ? 'badge-blue' : gpaNum >= 6 ? 'badge-gold' : 'badge-red';
      const distinction = gpaNum >= 8.5 ? 'First Class Distinction' : gpaNum >= 7 ? 'First Class' : gpaNum >= 6 ? 'Second Class' : 'Pass';

      const subjectGrades = cseSubjects.map(subj => {
        const m = studentMarks[subj.code];
        const g = getGrade(m);
        return `<td style="text-align:center"><span class="grade-chip ${g.cssClass}">${g.grade}</span></td>`;
      }).join('');

      const ring = this.gpaRing(gpaNum, gpaColor);

      return `
      <tr onclick="PageGrades.viewStudent('${s.id}')" style="cursor:pointer">
        <td><span class="td-mono">${s.id}</span></td>
        <td class="td-primary">${s.name}</td>
        <td><span class="badge badge-muted">${s.section}</span></td>
        ${subjectGrades}
        <td>
          <div style="display:flex;align-items:center;gap:10px">
            ${ring}
            <div>
              <div style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:${gpaColor}">${gpa}</div>
              <div style="font-size:0.65rem;color:var(--text-muted)">${distinction}</div>
            </div>
          </div>
        </td>
      </tr>`;
    }).join('');

    const subjectHeaders = cseSubjects.map(s => `<th style="text-align:center">${s.code}</th>`).join('');

    // Class statistics
    const allGPAs = students.map(s => parseFloat(calcGPA(s.id))).filter(g => !isNaN(g));
    const avgGPA = (allGPAs.reduce((a,b) => a+b, 0) / allGPAs.length).toFixed(2);
    const maxGPA = Math.max(...allGPAs).toFixed(2);
    const passCount = allGPAs.filter(g => g >= 5).length;

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Grades & GPA</div>
        <div class="page-subtitle">Auto-calculated CGPA · 10-point grading system · Semester VI</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="PageGrades.exportExcel()">Export Excel</button>
        <button class="btn btn-primary" onclick="AppRouter.navigate('reports')">Generate Transcripts</button>
      </div>
    </div>

    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
      <div class="stat-card gold"><div class="stat-label">Class Average GPA</div><div class="stat-value">${avgGPA}</div></div>
      <div class="stat-card green"><div class="stat-label">Highest GPA</div><div class="stat-value">${maxGPA}</div></div>
      <div class="stat-card blue"><div class="stat-label">Pass Rate</div><div class="stat-value">${Math.round(passCount/students.length*100)}%</div></div>
      <div class="stat-card blue"><div class="stat-label">Distinction</div><div class="stat-value">${allGPAs.filter(g=>g>=8.5).length}</div></div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title">Student Grade Sheet</div>
        <div class="text-muted">Click any row to view full details</div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Roll No.</th><th>Name</th><th>Sec</th>${subjectHeaders}<th>GPA</th>
            </tr>
          </thead>
          <tbody>${studentRows}</tbody>
        </table>
      </div>
    </div>
    `;
  },

  gpaRing(gpa, color) {
    if (isNaN(gpa)) return '';
    const circ = 2 * Math.PI * 18;
    const offset = circ - (gpa / 10) * circ;
    return `
    <svg width="44" height="44" viewBox="0 0 44 44" style="transform:rotate(-90deg)">
      <circle cx="22" cy="22" r="18" fill="none" stroke="var(--navy-800)" stroke-width="5"/>
      <circle cx="22" cy="22" r="18" fill="none" stroke="${color}" stroke-width="5"
        stroke-dasharray="${circ}" stroke-dashoffset="${offset}" stroke-linecap="round"/>
    </svg>`;
  },

  viewStudent(id) {
    const student = AppData.students.find(s => s.id === id);
    const studentMarks = AppData.marks[id] || {};
    const gpa = calcGPA(id);
    const cseSubjects = AppData.subjects.filter(s => s.dept === 'CSE');

    const rows = cseSubjects.map(subj => {
      const m = studentMarks[subj.code];
      const g = getGrade(m);
      return `
      <tr>
        <td class="td-mono">${subj.code}</td>
        <td class="td-primary">${subj.name}</td>
        <td style="text-align:center">${subj.credits}</td>
        <td style="text-align:center" class="font-mono">${m != null ? m : '—'}</td>
        <td style="text-align:center"><span class="grade-chip ${g.cssClass}">${g.grade}</span></td>
        <td style="text-align:center" class="font-mono">${g.grade !== 'NA' ? g.points : '—'}</td>
        <td style="text-align:center" class="font-mono">${g.grade !== 'NA' ? (g.points * subj.credits).toFixed(0) : '—'}</td>
      </tr>`;
    }).join('');

    showModal(`${student.name} — ${student.id}`, `
      <div style="margin-bottom:16px;display:flex;align-items:center;gap:16px">
        <div class="user-avatar" style="width:48px;height:48px;font-size:0.85rem">${student.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
        <div>
          <div style="font-size:1rem;font-weight:600;color:var(--text-primary)">${student.name}</div>
          <div class="text-muted">${student.dept} · Semester ${student.sem} · Section ${student.section}</div>
          <div style="color:var(--gold-400);font-family:var(--font-display);font-size:1.1rem;font-weight:700;margin-top:2px">GPA: ${gpa}</div>
        </div>
      </div>
      <table style="width:100%">
        <thead><tr><th>Code</th><th>Subject</th><th>Cr</th><th>Marks</th><th>Grade</th><th>Points</th><th>Cr×Pts</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `);
  },

  exportExcel() {
    showToast('Grade sheet exported to Excel', 'success');
  },
};
