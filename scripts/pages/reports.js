// ===== REPORTS & TRANSCRIPTS PAGE =====
window.PageReports = {
  render() {
    const { students } = AppData;

    const studentList = students.map(s => {
      const gpa = calcGPA(s.id);
      return `
      <tr>
        <td class="td-mono">${s.id}</td>
        <td class="td-primary">${s.name}</td>
        <td>${s.dept}</td>
        <td>VI</td>
        <td style="font-family:var(--font-mono);color:var(--gold-400)">${gpa}</td>
        <td>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn btn-secondary btn-xs" onclick="PageReports.generateTranscript('${s.id}')">Transcript</button>
            <button class="btn btn-ghost btn-xs" onclick="PageReports.generateResultSheet('${s.id}')">Result Sheet</button>
            <button class="btn btn-ghost btn-xs" onclick="PageReports.generateCertificate('${s.id}')">Certificate</button>
          </div>
        </td>
      </tr>`;
    }).join('');

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Reports & Transcripts</div>
        <div class="page-subtitle">Generate official result sheets, transcripts, and certificates</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="PageReports.bulkExport()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M5 2h7l4 4v12H5V2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 2v4h4" stroke="currentColor" stroke-width="1.5"/></svg>
          Bulk Export All
        </button>
        <button class="btn btn-primary" onclick="PageReports.publishResults()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M10 3v14M10 3l-4 4M10 3l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Publish Results
        </button>
      </div>
    </div>

    <div class="grid-2 section-gap">
      <div class="card">
        <div class="card-header"><div class="card-title">Document Templates</div></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:10px">
          ${[
            { icon: '📄', name: 'Academic Transcript', desc: 'Official record of all grades and GPA', type: 'transcript' },
            { icon: '📋', name: 'Result Sheet', desc: 'Subject-wise marks and grades', type: 'result' },
            { icon: '🎓', name: 'Degree Certificate', desc: 'Official degree completion certificate', type: 'certificate' },
            { icon: '🏅', name: 'Merit Certificate', desc: 'For students with distinction / first class', type: 'merit' },
            { icon: '📊', name: 'Class Result Report', desc: 'Consolidated class performance report', type: 'classreport' },
          ].map(doc => `
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--border);border-radius:8px;cursor:pointer;transition:all 0.12s" onmouseenter="this.style.borderColor='var(--border-gold)'" onmouseleave="this.style.borderColor='var(--border)'">
            <div style="width:38px;height:38px;background:var(--navy-800);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.1rem">${doc.icon}</div>
            <div style="flex:1">
              <div style="font-weight:500;color:var(--text-primary);font-size:0.875rem">${doc.name}</div>
              <div style="font-size:0.73rem;color:var(--text-muted)">${doc.desc}</div>
            </div>
            <button class="btn btn-ghost btn-xs" onclick="PageReports.generateDoc('${doc.type}')">Generate</button>
          </div>`).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">Result Publishing Status</div>
        </div>
        <div class="card-body">
          ${AppData.subjects.filter(s => s.dept === 'CSE').map(subj => {
            const enteredCount = AppData.students.filter(s => AppData.marks[s.id] && AppData.marks[s.id][subj.code] != null).length;
            const total = AppData.students.length;
            const pct = Math.round((enteredCount / total) * 100);
            const status = pct === 100 ? 'Ready' : pct > 0 ? 'In Progress' : 'Pending';
            const statusClass = pct === 100 ? 'badge-green' : pct > 0 ? 'badge-amber' : 'badge-red';
            return `
            <div style="margin-bottom:14px">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px">
                <span style="font-size:0.82rem;color:var(--text-primary)">${subj.code} — ${subj.name}</span>
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="font-mono text-sm" style="color:var(--text-muted)">${enteredCount}/${total}</span>
                  <span class="badge ${statusClass}">${status}</span>
                </div>
              </div>
              <div style="height:5px;background:var(--navy-800);border-radius:3px;overflow:hidden">
                <div style="height:100%;border-radius:3px;background:${pct===100?'var(--green)':pct>0?'var(--amber)':'var(--red-dim)'};width:${pct}%;transition:width 0.6s ease"></div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title">Student Documents</div>
        <div class="search-bar" style="max-width:220px">
          <svg viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <input type="text" placeholder="Search student..." oninput="PageReports.search(this.value)" />
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Roll No.</th><th>Name</th><th>Dept</th><th>Semester</th><th>GPA</th><th>Documents</th></tr>
          </thead>
          <tbody id="reportsBody">${studentList}</tbody>
        </table>
      </div>
    </div>
    `;
  },

  search(val) {
    document.querySelectorAll('#reportsBody tr').forEach(r => {
      r.style.display = r.textContent.toLowerCase().includes(val.toLowerCase()) ? '' : 'none';
    });
  },

  generateTranscript(studentId) {
    const s = AppData.students.find(st => st.id === studentId);
    const gpa = calcGPA(studentId);
    const cseSubjects = AppData.subjects.filter(sub => sub.dept === 'CSE');
    const studentMarks = AppData.marks[studentId] || {};

    const rows = cseSubjects.map(subj => {
      const m = studentMarks[subj.code];
      const g = getGrade(m);
      return `
      <tr style="border-bottom:1px solid #ddd">
        <td style="padding:7px 10px;font-family:monospace;font-size:12px">${subj.code}</td>
        <td style="padding:7px 10px;font-size:13px">${subj.name}</td>
        <td style="padding:7px 10px;text-align:center">${subj.credits}</td>
        <td style="padding:7px 10px;text-align:center">${m != null ? m : '—'}</td>
        <td style="padding:7px 10px;text-align:center;font-weight:700">${g.grade}</td>
        <td style="padding:7px 10px;text-align:center">${g.grade !== 'NA' ? g.points : '—'}</td>
      </tr>`;
    }).join('');

    showModal(`Transcript — ${s.name}`, `
      <div style="font-family:Georgia,serif;color:#111;background:#fff;padding:16px;border-radius:8px">
        <div style="text-align:center;border-bottom:2px solid #c9a84c;padding-bottom:12px;margin-bottom:14px">
          <div style="font-size:18px;font-weight:700;letter-spacing:1px">NATIONAL INSTITUTE OF TECHNOLOGY</div>
          <div style="font-size:12px;letter-spacing:2px;color:#666;margin-top:3px">OFFICIAL ACADEMIC TRANSCRIPT</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;font-size:13px">
          <div><strong>Student Name:</strong> ${s.name}</div>
          <div><strong>Roll Number:</strong> ${s.id}</div>
          <div><strong>Department:</strong> ${s.dept}</div>
          <div><strong>Semester:</strong> VI (2025–26)</div>
          <div><strong>CGPA:</strong> <span style="color:#c9a84c;font-weight:700">${gpa} / 10.0</span></div>
          <div><strong>Date Issued:</strong> ${new Date().toLocaleDateString('en-IN', {day:'2-digit',month:'long',year:'numeric'})}</div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead><tr style="background:#0a1628;color:#fff"><th style="padding:8px 10px;text-align:left">Code</th><th style="padding:8px 10px;text-align:left">Subject</th><th style="padding:8px 10px;text-align:center">Cr</th><th style="padding:8px 10px;text-align:center">Marks</th><th style="padding:8px 10px;text-align:center">Grade</th><th style="padding:8px 10px;text-align:center">Points</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <div style="margin-top:14px;text-align:right;font-size:12px;color:#666">Controller of Examinations · Digital Verified</div>
      </div>
    `, `
      <button class="btn btn-ghost" onclick="document.querySelector('.modal-overlay').remove()">Close</button>
      <button class="btn btn-primary" onclick="window.print();showToast('Transcript sent to printer','success')">Print / Download</button>
    `);
  },

  generateResultSheet(studentId) {
    showToast('Result sheet generated successfully', 'success');
    this.generateTranscript(studentId);
  },

  generateCertificate(studentId) {
    const s = AppData.students.find(st => st.id === studentId);
    const gpa = calcGPA(studentId);
    const gpaNum = parseFloat(gpa);
    const distinction = gpaNum >= 8.5 ? 'First Class with Distinction' : gpaNum >= 7 ? 'First Class' : 'Second Class';

    showModal(`Certificate — ${s.name}`, `
      <div style="font-family:Georgia,serif;color:#111;background:#fffdf5;padding:24px;border:4px double #c9a84c;border-radius:8px;text-align:center">
        <div style="font-size:10px;letter-spacing:3px;color:#888;margin-bottom:6px">NATIONAL INSTITUTE OF TECHNOLOGY</div>
        <div style="font-size:22px;font-weight:700;color:#0a1628;margin-bottom:3px">Certificate of Achievement</div>
        <div style="color:#888;font-size:12px;margin-bottom:20px">Academic Year 2025–26 · Semester VI</div>
        <div style="font-size:14px;line-height:1.8;color:#333">
          This is to certify that <strong>${s.name}</strong> (Roll No. ${s.id})<br/>
          of Department of <strong>${s.dept}</strong> has successfully completed<br/>
          Semester VI Examinations with a GPA of<br/>
          <span style="font-size:2rem;font-weight:700;color:#c9a84c;display:block;margin:8px 0">${gpa} / 10.0</span>
          and is awarded the distinction of<br/>
          <strong style="font-size:1.1rem">${distinction}</strong>
        </div>
        <div style="margin-top:20px;display:flex;justify-content:space-around;font-size:11px;color:#888">
          <div>_____________<br/>Exam Controller</div>
          <div>_____________<br/>HoD, ${s.dept}</div>
          <div>_____________<br/>Registrar</div>
        </div>
      </div>
    `, `<button class="btn btn-primary" onclick="window.print()">Print Certificate</button>`);
  },

  generateDoc(type) {
    const labels = { transcript: 'Transcripts', result: 'Result Sheets', certificate: 'Certificates', merit: 'Merit Certificates', classreport: 'Class Report' };
    showToast(`Generating ${labels[type] || type} for all students...`, 'info');
    setTimeout(() => showToast(`${labels[type] || type} ready for download`, 'success'), 2000);
  },

  bulkExport() {
    showToast('Preparing bulk export package...', 'info');
    setTimeout(() => showToast('Bulk export ready (8 students, 5 subjects)', 'success'), 2500);
  },

  publishResults() {
    showModal('Publish Results', `
      <p style="color:var(--text-secondary);margin-bottom:16px">Publishing results will notify all students, faculty, and parents via email and SMS.</p>
      <div style="background:var(--navy-800);border-radius:8px;padding:14px;margin-bottom:14px">
        <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px">Notification will be sent to:</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${['Students (${AppData.students.length} registered)', 'Parents / Guardians', 'Faculty Members', 'Academic Office'].map(r => `
          <label style="display:flex;align-items:center;gap:8px;font-size:0.84rem;color:var(--text-primary);cursor:pointer">
            <input type="checkbox" checked style="accent-color:var(--gold-500)" /> ${r}
          </label>`).join('')}
        </div>
      </div>
      <div style="background:rgba(46,204,143,0.07);border:1px solid rgba(46,204,143,0.2);border-radius:8px;padding:10px 13px;font-size:0.82rem;color:var(--green)">
        All marks have been validated. Results are ready to publish.
      </div>
    `, `
      <button class="btn btn-ghost" onclick="document.querySelector('.modal-overlay').remove()">Cancel</button>
      <button class="btn btn-primary" onclick="PageReports.confirmPublish()">Publish Now</button>
    `);
  },

  confirmPublish() {
    document.querySelector('.modal-overlay')?.remove();
    showToast('Results published successfully. Notifications sent to all stakeholders.', 'success');
    AppRouter.navigate('notifications');
  },
};
