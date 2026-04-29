// ===== ROOMS PAGE =====
window.PageRooms = {
  render() {
    const { rooms, exams } = AppData;
    const usedRooms = new Set(exams.map(e => e.room));

    const roomCards = rooms.map(room => {
      const occupied = usedRooms.has(room.id);
      const examCount = exams.filter(e => e.room === room.id).length;
      const capacityPct = occupied ? Math.min(Math.round((examCount * 60 / room.capacity) * 100), 100) : 0;
      const fillColor = capacityPct > 80 ? 'var(--red)' : capacityPct > 50 ? 'var(--amber)' : 'var(--green)';
      const facilities = room.facilities.slice(0, 3).map(f => `<span class="badge badge-muted" style="font-size:0.63rem">${f}</span>`).join('');

      return `
      <div class="room-card ${occupied ? 'occupied' : ''}">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:6px">
          <div class="room-number">${room.id}</div>
          ${occupied ? '<span class="badge badge-gold">In Use</span>' : '<span class="badge badge-green">Available</span>'}
        </div>
        <div class="room-name">${room.name} · ${room.building}</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">${facilities}</div>
        <div class="room-meta">
          <div class="room-capacity">
            <svg width="13" height="13" viewBox="0 0 20 20" fill="none"><circle cx="7" cy="7" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M1 18c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="14" cy="7" r="2" stroke="currentColor" stroke-width="1.2"/><path d="M17 18c0-2.21-1.343-4-3-4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
            Capacity: ${room.capacity}
          </div>
          <span class="text-muted text-sm">${examCount} exam${examCount !== 1 ? 's' : ''}</span>
        </div>
        <div class="capacity-bar">
          <div class="capacity-fill" style="width:${capacityPct}%;background:${fillColor}"></div>
        </div>
        <div style="display:flex;gap:6px;margin-top:12px">
          <button class="btn btn-ghost btn-xs" onclick="PageRooms.viewRoom('${room.id}')">Details</button>
          <button class="btn btn-secondary btn-xs" onclick="PageRooms.allocate('${room.id}')">Allocate</button>
        </div>
      </div>`;
    }).join('');

    const totalCapacity = rooms.reduce((a, r) => a + r.capacity, 0);
    const totalStudents = exams.reduce((a, e) => a + e.students, 0);

    return `
    <div class="page-header">
      <div>
        <div class="page-title">Room Allocation</div>
        <div class="page-subtitle">${usedRooms.size} of ${rooms.length} rooms in use · ${totalStudents} students across all exams</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="PageRooms.addRoom()">
          <svg viewBox="0 0 20 20" fill="none"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          Add Room
        </button>
      </div>
    </div>

    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
      <div class="stat-card gold"><div class="stat-label">Total Rooms</div><div class="stat-value">${rooms.length}</div></div>
      <div class="stat-card blue"><div class="stat-label">In Use</div><div class="stat-value">${usedRooms.size}</div></div>
      <div class="stat-card green"><div class="stat-label">Total Capacity</div><div class="stat-value">${totalCapacity}</div></div>
      <div class="stat-card blue"><div class="stat-label">Students Allocated</div><div class="stat-value">${totalStudents}</div></div>
    </div>

    <div class="rooms-grid">${roomCards}</div>
    `;
  },

  viewRoom(roomId) {
    const room = AppData.rooms.find(r => r.id === roomId);
    const exams = AppData.exams.filter(e => e.room === roomId);
    const examRows = exams.length > 0
      ? exams.map(e => `<tr><td class="td-mono">${e.subjectCode}</td><td>${App.formatDate(e.date)}</td><td>${e.timeSlot}</td><td>${e.students}</td></tr>`).join('')
      : `<tr><td colspan="4" class="text-muted" style="text-align:center;padding:20px">No exams scheduled</td></tr>`;

    showModal(`${room.id} — ${room.name}`, `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px">
        <div><div class="form-label">Building</div><div style="color:var(--text-primary)">${room.building}</div></div>
        <div><div class="form-label">Type</div><div style="color:var(--text-primary)">${room.type}</div></div>
        <div><div class="form-label">Capacity</div><div style="color:var(--text-primary)">${room.capacity} seats</div></div>
        <div><div class="form-label">Facilities</div><div style="display:flex;gap:5px;flex-wrap:wrap">${room.facilities.map(f => `<span class="badge badge-muted" style="font-size:0.63rem">${f}</span>`).join('')}</div></div>
      </div>
      <div class="form-label" style="margin-bottom:8px">Scheduled Exams</div>
      <table style="width:100%">
        <thead><tr><th>Code</th><th>Date</th><th>Time</th><th>Students</th></tr></thead>
        <tbody>${examRows}</tbody>
      </table>
    `);
  },

  allocate(roomId) {
    showToast(`Room ${roomId} allocation dialog — connect to timetable`, 'info');
  },

  addRoom() {
    showModal('Add New Room', `
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Room ID</label>
          <input type="text" class="form-control" id="m-rid" placeholder="e.g. H501" />
        </div>
        <div class="form-group">
          <label class="form-label">Room Name</label>
          <input type="text" class="form-control" id="m-rname" placeholder="e.g. Seminar Hall H" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Building</label>
          <input type="text" class="form-control" id="m-rbuilding" placeholder="Block H" />
        </div>
        <div class="form-group">
          <label class="form-label">Capacity</label>
          <input type="number" class="form-control" id="m-rcap" placeholder="60" min="1" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Type</label>
        <select class="form-control" id="m-rtype">
          <option>Lecture Hall</option><option>Seminar Hall</option><option>Lab</option><option>Auditorium</option><option>Conference</option>
        </select>
      </div>
    `, `
      <button class="btn btn-ghost" onclick="document.querySelector('.modal-overlay').remove()">Cancel</button>
      <button class="btn btn-primary" onclick="PageRooms.saveRoom()">Add Room</button>
    `);
  },

  saveRoom() {
    const id = document.getElementById('m-rid').value.trim();
    const name = document.getElementById('m-rname').value.trim();
    if (!id || !name) { showToast('Room ID and name are required', 'error'); return; }
    AppData.rooms.push({
      id,
      name,
      building: document.getElementById('m-rbuilding').value || 'Unknown',
      capacity: parseInt(document.getElementById('m-rcap').value) || 60,
      type: document.getElementById('m-rtype').value,
      facilities: ['AC'],
    });
    document.querySelector('.modal-overlay')?.remove();
    showToast('Room added successfully', 'success');
    AppRouter.navigate('rooms');
  },
};
