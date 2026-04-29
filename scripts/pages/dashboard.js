// ===== DASHBOARD PAGE =====
window.PageDashboard = {
  render() {
    const { exams, students, rooms, conflicts, marks } = AppData;
    const pendingConflicts = conflicts.filter(c => c.severity === 'high').length;
    const totalStudents = students.length;
    const scheduledExams = exams.length;
    const roomsUsed = new Set(exams.map(e => e.room)).size;

    // GPA distribution
    const gpas = students.map(s => parseFloat(calcGPA(s.id))).filter(g => !isNaN(g));
    const avgGPA = (gpas.reduce((a,b) => a+b, 0) / gpas.length).toFixed(2);

    // Grade distribution for bar chart
    const gradeCounts = { O: 0, 'A+': 0, A: 0, 'B+': 0, B: 0, C: 0, F: 0 };
    for (const sid in marks) {
      for (const subj in marks[sid]) {
        const g = getGrade(marks[sid][subj]);
        if (gradeCounts[g.grade] !== undefined) gradeCounts[g.grade]++;
      }
    }
    const maxCount = Math.max(...Object.values(gradeCounts), 1);

    const gradeColors = {
      O: 'var(--green)', 'A+': 'var(--blue)', A: '#7bb8ff',
      'B+': 'var(--gold-400)', B: 'var(--gold-300)',
      C: 'var(--amber)', F: 'var(--red)'
    };

    const barChartHTML = Object.entries(gradeCounts).map(([grade, count]) => {
      const pct = Math.round((count / maxCount) * 90);
      return `
        <div class="bar-item">
          <div class="bar" style="height:${pct}px;background:${gradeColors[grade]};opacity:0.8" data-val="${count}"></div>
          <div class="bar-label">${grade}</div>
        </div>`;
    }).join('');

    // Recent exams
    const recentExams = exams.slice(0, 5).map(e => `
      <tr>
        <td><span class="td-mono">${e.subjectCode}</span></td>
        <td class="td-primary">${e.subjectName}</td>
        <td>${App.formatDate(e.date)}</td>
        <td><span class="badge badge-muted">${e.timeSlot}</span></td>
        <td><span class="badge badge-blue">${e.room}</span></td>
        <td><span class="badge badge-green">Scheduled</span></td>
      </tr>`).join('');

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Academic Dashboard</div>
        <div class="page-subtitle">Welcome, Kesavakumar Pommu · Semester VI · Nov 2025 Examinations Overview</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="AppRouter.navigate('timetable')">
          <svg viewBox="0 0 20 20" fill="none"><rect x="2" y="4" width="16" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M6 2v4M14 2v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          View Timetable
        </button>
        <button class="btn btn-primary" onclick="AppRouter.navigate('markentry')">
          <svg viewBox="0 0 20 20" fill="none"><path d="M14 2l4 4-9 9H5v-4L14 2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
          Enter Marks
        </button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card gold">
        <div class="stat-label">Scheduled Exams</div>
        <div class="stat-value">${scheduledExams}</div>
        <div class="stat-change">Semester VI · 2025</div>
      </div>
      <div class="stat-card blue">
        <div class="stat-label">Registered Students</div>
        <div class="stat-value">${totalStudents * 8}</div>
        <div class="stat-change up">+7.3% from last sem</div>
      </div>
      <div class="stat-card green">
        <div class="stat-label">Average GPA</div>
        <div class="stat-value">${avgGPA}</div>
        <div class="stat-change up">0.18 higher than sem V</div>
      </div>
      <div class="stat-card red">
        <div class="stat-label">Active Conflicts</div>
        <div class="stat-value">${conflicts.length}</div>
        <div class="stat-change">${pendingConflicts} critical</div>
      </div>
    </div>

    <div class="grid-2-1 section-gap">
      <div class="card">
        <div class="card-header">
          <div class="card-title">Upcoming Examinations</div>
          <button class="btn btn-ghost btn-sm" onclick="AppRouter.navigate('timetable')">View All</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Code</th><th>Subject</th><th>Date</th><th>Time</th><th>Room</th><th>Status</th>
              </tr>
            </thead>
            <tbody>${recentExams}</tbody>
          </table>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="card">
          <div class="card-header">
            <div class="card-title">Grade Distribution</div>
            <span class="text-muted">All subjects</span>
          </div>
          <div class="card-body">
            <div class="bar-chart">${barChartHTML}</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">Quick Actions</div>
          </div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
            <button class="btn btn-secondary" style="justify-content:flex-start" onclick="AppRouter.navigate('conflicts')">
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M10 3L2 17h16L10 3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 9v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              Resolve ${conflicts.length} Conflicts
              <span class="badge badge-red" style="margin-left:auto">${pendingConflicts} critical</span>
            </button>
            <button class="btn btn-secondary" style="justify-content:flex-start" onclick="AppRouter.navigate('rooms')">
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M3 18V7l7-5 7 5v11" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              Room Allocation
              <span class="badge badge-blue" style="margin-left:auto">${roomsUsed} booked</span>
            </button>
            <button class="btn btn-secondary" style="justify-content:flex-start" onclick="AppRouter.navigate('reports')">
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M5 2h7l4 4v12H5V2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              Generate Transcripts
            </button>
            <button class="btn btn-secondary" style="justify-content:flex-start" onclick="AppRouter.navigate('notifications')">
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M10 2a6 6 0 016 6v3l1.5 2.5H2.5L4 11V8a6 6 0 016-6z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              Send Notifications
              <span class="badge badge-amber" style="margin-left:auto">3 pending</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    `;
  }
};
