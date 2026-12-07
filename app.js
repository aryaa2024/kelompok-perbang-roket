// IT Helpdesk Arunika (ITHD) — Prototype Simulasi
// Kelompok Penerbang Roket — MPSI Praktikum 10

const STORAGE_KEY = "arunika_ithd_prototype_v1";

// ============================================================================
// VITAL 1: KONFIGURASI TEMA (LIGHT / DARK) & DAFTAR LAGU RILEKS
// Anda bisa menambah file lagu .mp3/.wav/.ogg ke folder assets/ lalu
// daftarkan di array MUSIC_PLAYLIST di bawah ini.
// ============================================================================
const THEME_STORAGE_KEY = "arunika_ithd_theme_v1";
const MUSIC_STORAGE_KEY = "arunika_ithd_music_v1";

const MUSIC_PLAYLIST = [
  {
    id: "default-bg",
    title: "Lofi Work Ambience (Default)",
    artist: "Arunika Helpdesk Audio",
    type: "file",
    src: "assets/bg-music.mp3"
  },
  {
    id: "custom-music-1",
    title: "The Jeblogs & Lealona - Sekian, Terima Kasih",
    artist: "The Jeblogs & Lealona", 
    type: "file",
    src: "assets/The Jeblogs & Lealona - Sekian, Terima Kasih [Official Lyric Video].mp3"
  },
  {
    id: "ambient-soft-rain",
    title: "Hujan Rintik & Fokus (Rileks)",
    artist: "Synth Bawaan • Tanpa File Eksternal",
    type: "ambient",
    preset: "soft-rain"
  }
  // Contoh menambah lagu MP3 sendiri dari folder assets/:
  // ,{
  //   id: "chill-jazz",
  //   title: "Chill Coffee Jazz",
  //   artist: "Koleksi Pribadi",
  //   type: "file",
  //   src: "assets/chill-jazz.mp3"
  // }
];

const CATEGORY_MAP = {
  "Perangkat Keras": {
    routing: "Tim Hardware & Peripherals (Dina Kusuma)",
    subcategories: [
      "Laptop / PC Tidak Menyala",
      "Printer / Scanner Bermasalah",
      "Monitor / Keyboard / Mouse Rusak"
    ]
  },
  "Jaringan": {
    routing: "Tim Network & Infrastructure (Raka Pratama)",
    subcategories: [
      "Wi-Fi / LAN Terputus Massal",
      "Akses VPN Lambat / Gagal",
      "Koneksi Server Internal Terputus"
    ]
  },
  "Akun Pengguna": {
    routing: "Tim Access & Identity Support (Budi Santoso)",
    subcategories: [
      "Lupa Kata Sandi / Akun Terkunci",
      "Email Perusahaan Bermasalah",
      "Permintaan Aktivasi Akun Baru"
    ]
  },
  "Aplikasi": {
    routing: "Tim Application Support (Fajar Nugroho)",
    subcategories: [
      "Aplikasi ERP / Keuangan Error",
      "Portal Absensi / HR Tidak Bisa Dibuka",
      "Software Kerja Mengalami Crash"
    ]
  }
};

const IT_STAFF_LIST = [
  { name: "Belum Ditugaskan", specialty: "-" },
  { name: "Raka Pratama", specialty: "Network & Infrastructure" },
  { name: "Dina Kusuma", specialty: "Hardware & Peripherals" },
  { name: "Budi Santoso", specialty: "Access & Account Support" },
  { name: "Fajar Nugroho", specialty: "Application Support" }
];

const PRIORITY_WEIGHT = {
  "Highest": 4,
  "High": 3,
  "Medium": 2,
  "Low": 1
};

const ROLE_DESCRIPTIONS = {
  "Karyawan": "Akses pelapor: dapat membuat tiket baru, melampirkan bukti, dan memantau status tiket secara real-time (tidak dapat mengubah prioritas/assignee).",
  "Staf IT Support": "Akses pelaksana: dapat melihat seluruh antrean tiket, memfilter urgensi, dan memperbarui status pengerjaan (To Do → In Progress → Done).",
  "IT Manager": "Akses penuh: dapat membuat tiket, menetapkan skala prioritas (Highest–Low), menugaskan Staf IT Support, dan memperbarui status tiket."
};

const PAGE_HEADERS = {
  "dashboard": {
    title: "Dashboard Overview",
    subtitle: "Ringkasan operasional pelaporan dan penanganan gangguan IT Arunika Group"
  },
  "create-ticket": {
    title: "Buat Tiket Baru",
    subtitle: "Formulir pelaporan gangguan IT terpusat dengan klasifikasi kategori wajib (US-01 & US-02)"
  },
  "ticket-queue": {
    title: "Antrean & Detail Tiket",
    subtitle: "Penetapan skala prioritas, penugasan Staf IT Support, dan pembaruan status pengerjaan (US-04, US-05, US-06)"
  },
  "tracking": {
    title: "Pelacakan Status Karyawan",
    subtitle: "Pemantauan progres dan penanggung jawab tiket secara real-time bagi pelapor (US-07)"
  },
  "manual-book": {
    title: "Manual Book Pelapor",
    subtitle: "Panduan lengkap pengguna / karyawan untuk membuat laporan gangguan IT dan memantau status tiket"
  }
};

// Simulasi contoh gambar screenshot (SVG data URL) untuk demo upload cepat
const SAMPLE_SCREENSHOT_DATAURL =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="260" viewBox="0 0 480 260">
      <rect width="480" height="260" fill="#1e293b"/>
      <rect x="20" y="20" width="440" height="32" rx="6" fill="#334155"/>
      <circle cx="38" cy="36" r="5" fill="#ef4444"/>
      <circle cx="54" cy="36" r="5" fill="#f59e0b"/>
      <circle cx="70" cy="36" r="5" fill="#22c55e"/>
      <rect x="20" y="70" width="440" height="170" rx="8" fill="#0f172a" stroke="#ef4444" stroke-width="2"/>
      <text x="240" y="135" fill="#f87171" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">ERR_CONNECTION_TIMED_OUT</text>
      <text x="240" y="165" fill="#cbd5e1" font-family="sans-serif" font-size="13" text-anchor="middle">Bukti Simulasi Gangguan Jaringan / Aplikasi Arunika Group</text>
    </svg>`
  );

function getInitialTickets() {
  return [
    {
      id: "ITHD-101",
      title: "Gangguan Koneksi Wi-Fi & LAN Massal di Lantai 2",
      description: "Seluruh perangkat di divisi Keuangan dan Operasional lantai 2 tidak mendapat akses internet serta tidak bisa terhubung ke server internal sejak pukul 08.45 WIB.",
      category: "Jaringan",
      subcategory: "Wi-Fi / LAN Terputus Massal",
      reporter: "Dimas Pratama",
      division: "Operasional",
      priority: "Highest",
      assignee: "Raka Pratama",
      status: "In Progress",
      attachmentName: "error-lan-lantai2.png",
      attachmentUrl: SAMPLE_SCREENSHOT_DATAURL,
      createdAt: "2026-12-05 08:50 WIB",
      updatedAt: "2026-12-05 09:05 WIB",
      history: [
        { time: "2026-12-05 09:05 WIB", actor: "Raka Pratama (Staf IT)", action: "Status diubah menjadi In Progress — pengecekan switch utama lantai 2." },
        { time: "2026-12-05 08:55 WIB", actor: "IT Manager", action: "Prioritas ditetapkan Highest & ditugaskan ke Raka Pratama." },
        { time: "2026-12-05 08:50 WIB", actor: "Dimas Pratama", action: "Tiket dibuat dengan kategori Jaringan (Status: To Do)." }
      ]
    },
    {
      id: "ITHD-102",
      title: "Aplikasi ERP Keuangan Gagal Posting Jurnal Akhir Bulan",
      description: "Saat menekan tombol Simpan & Posting pada modul jurnal umum, muncul pesan timeout 504 dan transaksi tidak tercatat.",
      category: "Aplikasi",
      subcategory: "Aplikasi ERP / Keuangan Error",
      reporter: "Nadia Kartika",
      division: "Keuangan & Akuntansi",
      priority: "High",
      assignee: "Fajar Nugroho",
      status: "To Do",
      attachmentName: "",
      attachmentUrl: "",
      createdAt: "2026-12-05 09:20 WIB",
      updatedAt: "2026-12-05 09:25 WIB",
      history: [
        { time: "2026-12-05 09:25 WIB", actor: "IT Manager", action: "Prioritas ditetapkan High & ditugaskan ke Fajar Nugroho." },
        { time: "2026-12-05 09:20 WIB", actor: "Nadia Kartika", action: "Tiket dibuat dengan kategori Aplikasi (Status: To Do)." }
      ]
    },
    {
      id: "ITHD-103",
      title: "Akun Email Perusahaan Terkunci Setelah Reset Password",
      description: "Akun email karyawan baru di divisi HRD terkunci setelah tiga kali percobaan login.",
      category: "Akun Pengguna",
      subcategory: "Lupa Kata Sandi / Akun Terkunci",
      reporter: "Siti Rahmawati",
      division: "Human Resources (HRD)",
      priority: "Medium",
      assignee: "Budi Santoso",
      status: "Done",
      attachmentName: "",
      attachmentUrl: "",
      createdAt: "2026-12-04 14:10 WIB",
      updatedAt: "2026-12-04 15:00 WIB",
      history: [
        { time: "2026-12-04 15:00 WIB", actor: "Budi Santoso (Staf IT)", action: "Status diubah menjadi Done — akun dibuka kembali dan password sementara dikirim." },
        { time: "2026-12-04 14:22 WIB", actor: "Budi Santoso (Staf IT)", action: "Status diubah menjadi In Progress." },
        { time: "2026-12-04 14:15 WIB", actor: "IT Manager", action: "Prioritas ditetapkan Medium & ditugaskan ke Budi Santoso." },
        { time: "2026-12-04 14:10 WIB", actor: "Siti Rahmawati", action: "Tiket dibuat dengan kategori Akun Pengguna (Status: To Do)." }
      ]
    },
    {
      id: "ITHD-104",
      title: "Printer Jaringan Ruang Pemasaran Menarik Kertas Ganda",
      description: "Printer bersama mengalami paper jam berulang saat mencetak dokumen penawaran klien.",
      category: "Perangkat Keras",
      subcategory: "Printer / Scanner Bermasalah",
      reporter: "Bima Saputra",
      division: "Pemasaran & Penjualan",
      priority: "Low",
      assignee: "Dina Kusuma",
      status: "To Do",
      attachmentName: "",
      attachmentUrl: "",
      createdAt: "2026-12-05 10:15 WIB",
      updatedAt: "2026-12-05 10:15 WIB",
      history: [
        { time: "2026-12-05 10:15 WIB", actor: "Bima Saputra", action: "Tiket dibuat dengan kategori Perangkat Keras (Status: To Do)." }
      ]
    },
    {
      id: "ITHD-105",
      title: "Akses VPN Karyawan Lapangan Terputus Setiap 5 Menit",
      description: "Tim logistik kesulitan melakukan sinkronisasi data gudang karena koneksi VPN sering putus otomatis.",
      category: "Jaringan",
      subcategory: "Akses VPN Lambat / Gagal",
      reporter: "Hendra Kusuma",
      division: "Pengadaan & Logistik",
      priority: "High",
      assignee: "Belum Ditugaskan",
      status: "To Do",
      attachmentName: "",
      attachmentUrl: "",
      createdAt: "2026-12-05 11:05 WIB",
      updatedAt: "2026-12-05 11:05 WIB",
      history: [
        { time: "2026-12-05 11:05 WIB", actor: "Hendra Kusuma", action: "Tiket dibuat dengan kategori Jaringan (Status: To Do)." }
      ]
    }
  ];
}

// Application State
let state = {
  currentPage: "dashboard",
  role: "IT Manager",
  queueView: "table", // 'table' | 'board'
  selectedTicketId: "ITHD-101",
  nextTicketNumber: 106,
  tickets: []
};

let pendingAttachment = {
  name: "",
  dataUrl: ""
};

// Persistence helpers
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.tickets) && parsed.tickets.length > 0) {
        state.tickets = parsed.tickets;
        state.nextTicketNumber = parsed.nextTicketNumber || 106;
        state.role = parsed.role || "IT Manager";
        state.selectedTicketId = parsed.selectedTicketId || state.tickets[0].id;
        return;
      }
    }
  } catch (e) {
    // Fallback to initial seed data
  }
  state.tickets = getInitialTickets();
  state.nextTicketNumber = 106;
  state.selectedTicketId = "ITHD-101";
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      tickets: state.tickets,
      nextTicketNumber: state.nextTicketNumber,
      role: state.role,
      selectedTicketId: state.selectedTicketId
    }));
  } catch (e) {
    // Ignore storage quota errors in prototype
  }
}

function formatNowWIB() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${y}-${m}-${d} ${hh}:${mm} WIB`;
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  // Keep UI unobstructed: show only the latest notification
  container.innerHTML = "";
  const el = document.createElement("div");
  el.className = `toast ${type === "success" ? "toast-success" : ""}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    if (el.parentNode) el.remove();
  }, 3200);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function priorityClass(prio) {
  return `prio-${String(prio || "Medium").toLowerCase()}`;
}

function statusClass(status) {
  return `status-${String(status || "To Do").toLowerCase().replace(/\s+/g, "-")}`;
}

function sortTicketsByPriorityAndTime(list) {
  return [...list].sort((a, b) => {
    const statusOrder = { "To Do": 1, "In Progress": 2, "Done": 3 };
    // Put active Highest priority tickets at the very top
    const aDone = a.status === "Done" ? 1 : 0;
    const bDone = b.status === "Done" ? 1 : 0;
    if (aDone !== bDone) return aDone - bDone;

    const pDiff = (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
    if (pDiff !== 0) return pDiff;

    const sDiff = (statusOrder[a.status] || 9) - (statusOrder[b.status] || 9);
    if (sDiff !== 0) return sDiff;

    return b.id.localeCompare(a.id);
  });
}

// Navigation
function navigateTo(pageId) {
  state.currentPage = pageId;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });
  document.querySelectorAll(".page").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `page-${pageId}`);
  });

  const info = PAGE_HEADERS[pageId];
  if (info) {
    document.getElementById("topbar-title").textContent = info.title;
    document.getElementById("topbar-subtitle").textContent = info.subtitle;
  }

  document.querySelector(".sidebar").classList.remove("open");
  renderAll();
}

// Render Role Banner
function renderRoleContext() {
  const select = document.getElementById("role-select");
  select.value = state.role;
  document.getElementById("role-pill").textContent = state.role;
  document.getElementById("role-permission-text").textContent = ROLE_DESCRIPTIONS[state.role];
}

// Render Dashboard
function renderDashboard() {
  const tickets = state.tickets;
  const total = tickets.length;
  const todoCount = tickets.filter((t) => t.status === "To Do").length;
  const progressCount = tickets.filter((t) => t.status === "In Progress").length;
  const doneCount = tickets.filter((t) => t.status === "Done").length;
  const highestActive = tickets.filter((t) => t.priority === "Highest" && t.status !== "Done").length;

  document.getElementById("queue-count-badge").textContent = todoCount + progressCount;
  document.getElementById("next-ticket-preview").textContent = `ITHD-${state.nextTicketNumber}`;

  const kpiGrid = document.getElementById("kpi-grid");
  kpiGrid.innerHTML = `
    <div class="kpi-card kpi-total">
      <span class="kpi-label">Total Tiket Masuk</span>
      <span class="kpi-value">${total}</span>
      <span class="kpi-meta">Seluruh laporan terpusat di ITHD</span>
    </div>
    <div class="kpi-card kpi-critical">
      <span class="kpi-label">Insiden Highest Priority (Aktif)</span>
      <span class="kpi-value">${highestActive}</span>
      <span class="kpi-meta">Prioritas eskalasi insiden kritis</span>
    </div>
    <div class="kpi-card kpi-progress">
      <span class="kpi-label">Sedang Ditangani (In Progress)</span>
      <span class="kpi-value">${progressCount}</span>
      <span class="kpi-meta">${todoCount} tiket masih menunggu di To Do</span>
    </div>
    <div class="kpi-card kpi-done">
      <span class="kpi-label">Tiket Selesai (Done)</span>
      <span class="kpi-value">${doneCount}</span>
      <span class="kpi-meta">${total ? Math.round((doneCount / total) * 100) : 0}% tingkat penyelesaian simulasi</span>
    </div>
  `;

  const pct = (n) => (total ? Math.round((n / total) * 100) : 0);
  document.getElementById("status-distribution").innerHTML = `
    <div class="status-bar-row">
      <div class="status-bar-meta"><span>To Do</span><span>${todoCount} tiket (${pct(todoCount)}%)</span></div>
      <div class="progress-track"><div class="progress-fill fill-todo" style="width:${pct(todoCount)}%"></div></div>
    </div>
    <div class="status-bar-row">
      <div class="status-bar-meta"><span>In Progress</span><span>${progressCount} tiket (${pct(progressCount)}%)</span></div>
      <div class="progress-track"><div class="progress-fill fill-progress" style="width:${pct(progressCount)}%"></div></div>
    </div>
    <div class="status-bar-row">
      <div class="status-bar-meta"><span>Done</span><span>${doneCount} tiket (${pct(doneCount)}%)</span></div>
      <div class="progress-track"><div class="progress-fill fill-done" style="width:${pct(doneCount)}%"></div></div>
    </div>
  `;

  const catHtml = Object.keys(CATEGORY_MAP)
    .map((cat) => {
      const count = tickets.filter((t) => t.category === cat).length;
      return `<div class="category-stat-box"><span>${escapeHtml(cat)}</span><strong>${count}</strong></div>`;
    })
    .join("");
  document.getElementById("category-distribution").innerHTML = catHtml;

  const urgentTickets = sortTicketsByPriorityAndTime(
    tickets.filter((t) => (t.priority === "Highest" || t.priority === "High") && t.status !== "Done")
  ).slice(0, 4);

  const criticalEl = document.getElementById("critical-tickets-list");
  if (urgentTickets.length === 0) {
    criticalEl.innerHTML = `<p class="muted">Tidak ada insiden Highest/High yang aktif saat ini.</p>`;
  } else {
    criticalEl.innerHTML = urgentTickets
      .map(
        (t) => `
      <div class="critical-item" data-open-ticket="${escapeHtml(t.id)}">
        <div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="ticket-id-code">${escapeHtml(t.id)}</span>
            <span class="prio-badge ${priorityClass(t.priority)}">${escapeHtml(t.priority)}</span>
            <span class="status-badge ${statusClass(t.status)}">${escapeHtml(t.status)}</span>
          </div>
          <div class="critical-item-title">${escapeHtml(t.title)}</div>
          <div class="critical-item-meta">${escapeHtml(t.category)} • Pelapor: ${escapeHtml(t.reporter)} • Assignee: ${escapeHtml(t.assignee)}</div>
        </div>
        <span class="btn btn-outline btn-sm">Buka</span>
      </div>
    `
      )
      .join("");

    criticalEl.querySelectorAll("[data-open-ticket]").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedTicketId = card.dataset.openTicket;
        navigateTo("ticket-queue");
      });
    });
  }

  // Recent Activity
  const allEvents = [];
  tickets.forEach((t) => {
    (t.history || []).forEach((h) => {
      allEvents.push({ ticketId: t.id, title: t.title, ...h });
    });
  });
  allEvents.sort((a, b) => b.time.localeCompare(a.time));

  document.getElementById("recent-activity-list").innerHTML = allEvents
    .slice(0, 6)
    .map(
      (ev) => `
      <div class="activity-row">
        <div>
          <span class="ticket-id-code">${escapeHtml(ev.ticketId)}</span> —
          <strong>${escapeHtml(ev.actor)}:</strong> ${escapeHtml(ev.action)}
        </div>
        <span class="activity-time">${escapeHtml(ev.time)}</span>
      </div>
    `
    )
    .join("");
}

// Render Queue & Detail
function getFilteredQueueTickets() {
  const q = (document.getElementById("queue-search").value || "").trim().toLowerCase();
  const cat = document.getElementById("filter-category").value;
  const prio = document.getElementById("filter-priority").value;
  const stat = document.getElementById("filter-status").value;

  const filtered = state.tickets.filter((t) => {
    if (cat !== "ALL" && t.category !== cat) return false;
    if (prio !== "ALL" && t.priority !== prio) return false;
    if (stat !== "ALL" && t.status !== stat) return false;
    if (q) {
      const hay = `${t.id} ${t.title} ${t.reporter} ${t.division} ${t.assignee}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return sortTicketsByPriorityAndTime(filtered);
}

function renderQueue() {
  const tickets = getFilteredQueueTickets();
  const tableWrap = document.getElementById("queue-table-wrap");
  const boardWrap = document.getElementById("queue-board-wrap");

  if (state.queueView === "table") {
    tableWrap.classList.remove("hidden");
    boardWrap.classList.add("hidden");
  } else {
    tableWrap.classList.add("hidden");
    boardWrap.classList.remove("hidden");
  }

  const tbody = document.getElementById("queue-table-body");
  if (tickets.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:24px;">Tidak ada tiket yang sesuai dengan filter pencarian.</td></tr>`;
  } else {
    tbody.innerHTML = tickets
      .map(
        (t) => `
      <tr class="${t.id === state.selectedTicketId ? "selected-row" : ""}" data-ticket-id="${escapeHtml(t.id)}">
        <td><span class="ticket-id-code">${escapeHtml(t.id)}</span></td>
        <td>
          <strong>${escapeHtml(t.title)}</strong>
          <div class="muted">${escapeHtml(t.reporter)} (${escapeHtml(t.division)})</div>
        </td>
        <td>${escapeHtml(t.category)}</td>
        <td><span class="prio-badge ${priorityClass(t.priority)}">${escapeHtml(t.priority)}</span></td>
        <td>${escapeHtml(t.assignee)}</td>
        <td><span class="status-badge ${statusClass(t.status)}">${escapeHtml(t.status)}</span></td>
        <td><button type="button" class="btn btn-outline btn-sm">Detail</button></td>
      </tr>
    `
      )
      .join("");

    tbody.querySelectorAll("tr[data-ticket-id]").forEach((row) => {
      row.addEventListener("click", () => {
        state.selectedTicketId = row.dataset.ticketId;
        saveState();
        renderQueue();
      });
    });
  }

  // Board View
  const statuses = ["To Do", "In Progress", "Done"];
  boardWrap.innerHTML = statuses
    .map((st) => {
      const colTickets = tickets.filter((t) => t.status === st);
      const cardsHtml =
        colTickets.length === 0
          ? `<p class="muted" style="font-size:12px;">Kosong</p>`
          : colTickets
              .map(
                (t) => `
            <div class="kanban-card ${t.id === state.selectedTicketId ? "selected-row" : ""}" data-ticket-id="${escapeHtml(t.id)}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                <span class="ticket-id-code">${escapeHtml(t.id)}</span>
                <span class="prio-badge ${priorityClass(t.priority)}">${escapeHtml(t.priority)}</span>
              </div>
              <div class="kanban-card-title">${escapeHtml(t.title)}</div>
              <div class="kanban-card-footer">
                <span>${escapeHtml(t.category)}</span>
                <span>${escapeHtml(t.assignee === "Belum Ditugaskan" ? "Unassigned" : t.assignee)}</span>
              </div>
            </div>
          `
              )
              .join("");

      return `
        <div class="kanban-col">
          <div class="kanban-col-header">
            <span>${st}</span>
            <span class="badge badge-neutral">${colTickets.length}</span>
          </div>
          ${cardsHtml}
        </div>
      `;
    })
    .join("");

  boardWrap.querySelectorAll(".kanban-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedTicketId = card.dataset.ticketId;
      saveState();
      renderQueue();
    });
  });

  renderTicketDetail();
}

function renderTicketDetail() {
  const emptyEl = document.getElementById("empty-detail-state");
  const contentEl = document.getElementById("ticket-detail-content");
  const ticket = state.tickets.find((t) => t.id === state.selectedTicketId);

  if (!ticket) {
    emptyEl.classList.remove("hidden");
    contentEl.classList.add("hidden");
    return;
  }

  emptyEl.classList.add("hidden");
  contentEl.classList.remove("hidden");

  const canManagePriorityAndAssignee = state.role === "IT Manager";
  const canUpdateStatus = state.role === "IT Manager" || state.role === "Staf IT Support";

  const priorityOptions = ["Highest", "High", "Medium", "Low"]
    .map((p) => `<option value="${p}" ${ticket.priority === p ? "selected" : ""}>${p}</option>`)
    .join("");

  const staffOptions = IT_STAFF_LIST.map(
    (s) =>
      `<option value="${escapeHtml(s.name)}" ${ticket.assignee === s.name ? "selected" : ""}>${escapeHtml(s.name)}${
        s.specialty !== "-" ? " — " + escapeHtml(s.specialty) : ""
      }</option>`
  ).join("");

  const attachmentBlock = ticket.attachmentUrl
    ? `<div class="attachment-preview" style="margin-bottom:12px;">
         <img src="${ticket.attachmentUrl}" alt="Lampiran tiket" />
         <div>
           <strong style="font-size:12px;">Lampiran Bukti:</strong>
           <div class="muted">${escapeHtml(ticket.attachmentName || "screenshot-bukti.png")}</div>
         </div>
       </div>`
    : "";

  contentEl.innerHTML = `
    <div class="detail-header">
      <div>
        <span class="ticket-id-code">${escapeHtml(ticket.id)}</span>
        <span class="prio-badge ${priorityClass(ticket.priority)}">${escapeHtml(ticket.priority)}</span>
        <span class="status-badge ${statusClass(ticket.status)}">${escapeHtml(ticket.status)}</span>
      </div>
    </div>

    <h3 class="detail-title">${escapeHtml(ticket.title)}</h3>

    <div class="detail-meta-grid">
      <div><strong>Pelapor:</strong> ${escapeHtml(ticket.reporter)}</div>
      <div><strong>Divisi:</strong> ${escapeHtml(ticket.division)}</div>
      <div><strong>Kategori:</strong> ${escapeHtml(ticket.category)}</div>
      <div><strong>Sub-Kategori:</strong> ${escapeHtml(ticket.subcategory)}</div>
      <div><strong>Dibuat:</strong> ${escapeHtml(ticket.createdAt)}</div>
      <div><strong>Diperbarui:</strong> ${escapeHtml(ticket.updatedAt)}</div>
    </div>

    <div class="detail-desc">
      <strong>Deskripsi Masalah:</strong>
      <p style="margin-top:4px;">${escapeHtml(ticket.description)}</p>
    </div>

    ${attachmentBlock}

    <div class="detail-controls">
      <h4>Pengelolaan Tiket (${escapeHtml(state.role)})</h4>

      <div class="form-group" style="margin-bottom:4px;">
        <label for="detail-priority-select">Skala Prioritas (US-04)</label>
        <select id="detail-priority-select" ${canManagePriorityAndAssignee ? "" : "disabled"}>
          ${priorityOptions}
        </select>
        ${!canManagePriorityAndAssignee ? '<span class="muted" style="font-size:11px;">Hanya IT Manager yang dapat mengubah prioritas.</span>' : ""}
      </div>

      <div class="form-group" style="margin-bottom:4px;">
        <label for="detail-assignee-select">Penugasan Staf IT Support / Assignee (US-05)</label>
        <select id="detail-assignee-select" ${canManagePriorityAndAssignee ? "" : "disabled"}>
          ${staffOptions}
        </select>
        ${!canManagePriorityAndAssignee ? '<span class="muted" style="font-size:11px;">Hanya IT Manager yang dapat menetapkan Assignee.</span>' : ""}
      </div>

      <div class="form-group" style="margin-bottom:0;">
        <label>Ubah Status Pengerjaan (US-06)</label>
        <div class="status-btn-group">
          ${["To Do", "In Progress", "Done"]
            .map(
              (st) =>
                `<button type="button" class="status-action-btn ${ticket.status === st ? "active-status" : ""}" data-set-status="${st}" ${
                  canUpdateStatus ? "" : "disabled"
                }>${st}</button>`
            )
            .join("")}
        </div>
        ${!canUpdateStatus ? '<span class="muted" style="font-size:11px;">Mode Karyawan hanya dapat melihat status.</span>' : ""}
      </div>
    </div>

    <div class="history-log">
      <h4>Riwayat Perubahan &amp; Timestamp</h4>
      ${(ticket.history || [])
        .map(
          (h) => `
        <div class="history-item">
          <div><strong>${escapeHtml(h.actor)}</strong> — ${escapeHtml(h.action)}</div>
          <div class="muted" style="font-size:11px;">${escapeHtml(h.time)}</div>
        </div>
      `
        )
        .join("")}
    </div>
  `;

  // Bind control events
  const prioSelect = document.getElementById("detail-priority-select");
  if (prioSelect && canManagePriorityAndAssignee) {
    prioSelect.addEventListener("change", () => {
      const oldPrio = ticket.priority;
      const newPrio = prioSelect.value;
      if (oldPrio === newPrio) return;
      const ts = formatNowWIB();
      ticket.priority = newPrio;
      ticket.updatedAt = ts;
      ticket.history.unshift({
        time: ts,
        actor: "IT Manager",
        action: `Skala prioritas diubah dari ${oldPrio} menjadi ${newPrio}.`
      });
      saveState();
      showToast(`Prioritas ${ticket.id} diubah menjadi ${newPrio}.`, "success");
      renderAll();
    });
  }

  const assigneeSelect = document.getElementById("detail-assignee-select");
  if (assigneeSelect && canManagePriorityAndAssignee) {
    assigneeSelect.addEventListener("change", () => {
      const newAssignee = assigneeSelect.value;
      if (ticket.assignee === newAssignee) return;
      const ts = formatNowWIB();
      ticket.assignee = newAssignee;
      ticket.updatedAt = ts;
      ticket.history.unshift({
        time: ts,
        actor: "IT Manager",
        action: `Tiket ditugaskan kepada ${newAssignee}.`
      });
      saveState();
      showToast(`${ticket.id} ditugaskan ke ${newAssignee}.`, "success");
      renderAll();
    });
  }

  if (canUpdateStatus) {
    contentEl.querySelectorAll("[data-set-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const newStatus = btn.dataset.setStatus;
        if (ticket.status === newStatus) return;
        const ts = formatNowWIB();
        const oldStatus = ticket.status;
        ticket.status = newStatus;
        ticket.updatedAt = ts;
        ticket.history.unshift({
          time: ts,
          actor: state.role,
          action: `Status diubah dari ${oldStatus} menjadi ${newStatus}.`
        });
        saveState();
        showToast(`Status ${ticket.id} diperbarui ke ${newStatus} (${ts}).`, "success");
        renderAll();
      });
    });
  }
}

// Render Tracking Page (US-07)
function renderTracking() {
  const reporterFilter = document.getElementById("tracking-reporter-filter");
  const currentReporterVal = reporterFilter.value || "ALL";

  const uniqueReporters = [...new Set(state.tickets.map((t) => t.reporter))];
  reporterFilter.innerHTML =
    `<option value="ALL">Semua Pelapor</option>` +
    uniqueReporters.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join("");
  if (uniqueReporters.includes(currentReporterVal) || currentReporterVal === "ALL") {
    reporterFilter.value = currentReporterVal;
  }

  const q = (document.getElementById("tracking-search").value || "").trim().toLowerCase();
  const statFilter = document.getElementById("tracking-status-filter").value;
  const repVal = reporterFilter.value;

  const filtered = [...state.tickets]
    .sort((a, b) => b.id.localeCompare(a.id))
    .filter((t) => {
      if (repVal !== "ALL" && t.reporter !== repVal) return false;
      if (statFilter !== "ALL" && t.status !== statFilter) return false;
      if (q) {
        const hay = `${t.id} ${t.title} ${t.reporter} ${t.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

  const grid = document.getElementById("tracking-cards-grid");
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted">Belum ada tiket yang cocok dengan filter pencarian.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((t) => {
      const stepIdx = t.status === "To Do" ? 0 : t.status === "In Progress" ? 1 : 2;
      const stepClass = (idx) => (idx < stepIdx || (stepIdx === 2 && idx === 2) ? "completed" : idx === stepIdx ? "current" : "");
      const latestLog = t.history && t.history[0] ? `${t.history[0].action} (${t.history[0].time})` : "-";

      return `
      <article class="tracking-card">
        <div class="tracking-card-top">
          <div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
              <span class="ticket-id-code">${escapeHtml(t.id)}</span>
              <span class="badge badge-neutral">${escapeHtml(t.category)}</span>
              <span class="prio-badge ${priorityClass(t.priority)}">${escapeHtml(t.priority)}</span>
            </div>
            <h3 style="font-size:15px;">${escapeHtml(t.title)}</h3>
          </div>
          <span class="status-badge ${statusClass(t.status)}">${escapeHtml(t.status)}</span>
        </div>

        <div class="step-tracker" aria-label="Progres Status Tiket">
          <div class="step-node ${stepClass(0)}"><span class="step-dot"></span><span>To Do</span></div>
          <div class="step-line ${stepIdx >= 1 ? "completed" : ""}"></div>
          <div class="step-node ${stepClass(1)}"><span class="step-dot"></span><span>In Progress</span></div>
          <div class="step-line ${stepIdx >= 2 ? "completed" : ""}"></div>
          <div class="step-node ${stepClass(2)}"><span class="step-dot"></span><span>Done</span></div>
        </div>

        <div class="tracking-meta-row">
          <span><strong>Pelapor:</strong> ${escapeHtml(t.reporter)} (${escapeHtml(t.division)})</span>
          <span><strong>Ditangani oleh:</strong> ${escapeHtml(t.assignee)}</span>
        </div>
        <div class="tracking-latest-log">
          <strong>Pembaruan Terakhir:</strong> ${escapeHtml(latestLog)}
        </div>
      </article>
    `;
    })
    .join("");
}

function renderAll() {
  renderRoleContext();
  renderDashboard();
  renderQueue();
  renderTracking();
}

// Form Create Ticket Logic (US-01 & US-02)
function initCreateTicketForm() {
  const categorySelect = document.getElementById("ticket-category");
  const subcategorySelect = document.getElementById("ticket-subcategory");
  const routingBox = document.getElementById("routing-preview");
  const routingText = document.getElementById("routing-preview-text");
  const fileInput = document.getElementById("ticket-attachment");
  const sampleBtn = document.getElementById("use-sample-image-btn");
  const clearFileBtn = document.getElementById("clear-attachment-btn");
  const previewWrap = document.getElementById("attachment-preview");
  const previewImg = document.getElementById("attachment-preview-img");
  const previewName = document.getElementById("attachment-preview-name");
  const form = document.getElementById("create-ticket-form");

  categorySelect.addEventListener("change", () => {
    const cat = categorySelect.value;
    document.getElementById("err-ticket-category").textContent = "";
    document.getElementById("err-ticket-subcategory").textContent = "";
    if (!cat || !CATEGORY_MAP[cat]) {
      subcategorySelect.disabled = true;
      subcategorySelect.innerHTML = `<option value="">-- Pilih Kategori Terlebih Dahulu --</option>`;
      routingBox.classList.add("hidden");
      return;
    }

    const subs = CATEGORY_MAP[cat].subcategories;
    subcategorySelect.disabled = false;
    subcategorySelect.innerHTML =
      `<option value="">-- Pilih Sub-Kategori --</option>` +
      subs.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");

    routingText.textContent = CATEGORY_MAP[cat].routing;
    routingBox.classList.remove("hidden");
  });

  subcategorySelect.addEventListener("change", () => {
    document.getElementById("err-ticket-subcategory").textContent = "";
  });
  document.getElementById("reporter-name").addEventListener("input", () => {
    document.getElementById("err-reporter-name").textContent = "";
  });
  document.getElementById("reporter-division").addEventListener("change", () => {
    document.getElementById("err-reporter-division").textContent = "";
  });
  document.getElementById("ticket-title").addEventListener("input", () => {
    document.getElementById("err-ticket-title").textContent = "";
  });
  document.getElementById("ticket-description").addEventListener("input", () => {
    document.getElementById("err-ticket-description").textContent = "";
  });

  function showAttachmentPreview(name, dataUrl) {
    pendingAttachment = { name, dataUrl };
    previewImg.src = dataUrl;
    previewName.textContent = name;
    previewWrap.classList.remove("hidden");
    clearFileBtn.classList.remove("hidden");
  }

  function clearAttachment() {
    pendingAttachment = { name: "", dataUrl: "" };
    fileInput.value = "";
    previewWrap.classList.add("hidden");
    clearFileBtn.classList.add("hidden");
  }

  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      showAttachmentPreview(file.name, ev.target.result);
    };
    reader.readAsDataURL(file);
  });

  sampleBtn.addEventListener("click", () => {
    showAttachmentPreview("bukti-gangguan-simulasi.png", SAMPLE_SCREENSHOT_DATAURL);
    showToast("Contoh screenshot simulasi berhasil dilampirkan.");
  });

  clearFileBtn.addEventListener("click", clearAttachment);

  document.getElementById("reset-form-btn").addEventListener("click", () => {
    clearAttachment();
    routingBox.classList.add("hidden");
    subcategorySelect.disabled = true;
    subcategorySelect.innerHTML = `<option value="">-- Pilih Kategori Terlebih Dahulu --</option>`;
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));

    const reporter = document.getElementById("reporter-name").value.trim();
    const division = document.getElementById("reporter-division").value;
    const category = categorySelect.value;
    const subcategory = subcategorySelect.value;
    const title = document.getElementById("ticket-title").value.trim();
    const description = document.getElementById("ticket-description").value.trim();

    let valid = true;
    if (reporter.length < 2) {
      document.getElementById("err-reporter-name").textContent = "Nama pelapor wajib diisi.";
      valid = false;
    }
    if (!division) {
      document.getElementById("err-reporter-division").textContent = "Divisi wajib dipilih.";
      valid = false;
    }
    if (!category) {
      document.getElementById("err-ticket-category").textContent = "Kategori gangguan wajib dipilih sebelum tiket dikirim.";
      valid = false;
    }
    if (!subcategory) {
      document.getElementById("err-ticket-subcategory").textContent = "Sub-kategori masalah wajib dipilih.";
      valid = false;
    }
    if (title.length < 5) {
      document.getElementById("err-ticket-title").textContent = "Judul masalah minimal 5 karakter.";
      valid = false;
    }
    if (description.length < 10) {
      document.getElementById("err-ticket-description").textContent = "Deskripsi gangguan minimal 10 karakter.";
      valid = false;
    }

    if (!valid) {
      showToast("Mohon lengkapi seluruh kolom wajib pada formulir.");
      return;
    }

    const newId = `ITHD-${state.nextTicketNumber}`;
    state.nextTicketNumber += 1;
    const ts = formatNowWIB();

    const newTicket = {
      id: newId,
      title,
      description,
      category,
      subcategory,
      reporter,
      division,
      priority: "Medium", // Default prioritas awal sebelum dievaluasi IT Manager
      assignee: "Belum Ditugaskan",
      status: "To Do",
      attachmentName: pendingAttachment.name,
      attachmentUrl: pendingAttachment.dataUrl,
      createdAt: ts,
      updatedAt: ts,
      history: [
        {
          time: ts,
          actor: reporter,
          action: `Tiket dibuat dengan kategori ${category} (${subcategory}) — Status awal: To Do.`
        }
      ]
    };

    state.tickets.unshift(newTicket);
    state.selectedTicketId = newId;
    saveState();

    form.reset();
    document.getElementById("reporter-name").value = reporter;
    document.getElementById("reporter-division").value = division;
    clearAttachment();
    routingBox.classList.add("hidden");
    subcategorySelect.disabled = true;
    subcategorySelect.innerHTML = `<option value="">-- Pilih Kategori Terlebih Dahulu --</option>`;

    showToast(`Tiket ${newId} berhasil dibuat dan masuk ke antrean!`, "success");
    navigateTo("ticket-queue");
  });
}

// ============================================================================
// VITAL 2: PENGATURAN MODE LIGHT / DARK (EYE COMFORT)
// ============================================================================
function initThemeManager() {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");
  if (!toggleBtn) return;

  function applyTheme(theme, persist = true) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
      if (iconEl) iconEl.textContent = "☀️";
      if (labelEl) labelEl.textContent = "Mode Terang";
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (iconEl) iconEl.textContent = "🌙";
      if (labelEl) labelEl.textContent = "Mode Gelap";
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
      } catch (e) {}
    }
  }

  const initialDark = document.documentElement.getAttribute("data-theme") === "dark";
  applyTheme(initialDark ? "dark" : "light", false);

  toggleBtn.addEventListener("click", () => {
    const currentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
    const nextTheme = currentlyDark ? "light" : "dark";
    applyTheme(nextTheme, true);
    showToast(
      nextTheme === "dark"
        ? "Mode Gelap aktif untuk kenyamanan mata."
        : "Mode Terang aktif."
    );
  });
}

// ============================================================================
// VITAL 3: MULTI-TRACK RELAXING MUSIC PLAYER (FILE + BUILT-IN AMBIENT + UPLOAD)
// ============================================================================
function initBackgroundMusic() {
  const audio = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("music-toggle-btn");
  const prevBtn = document.getElementById("music-prev-btn");
  const nextBtn = document.getElementById("music-next-btn");
  const drawerBtn = document.getElementById("music-drawer-btn");
  const popover = document.getElementById("music-popover");
  const popoverCloseBtn = document.getElementById("music-popover-close");
  const trackListEl = document.getElementById("music-track-list");
  const nowPlayingEl = document.getElementById("music-now-playing");
  const nowArtistEl = document.getElementById("music-now-artist");
  const volumeSlider = document.getElementById("music-volume");
  const volumeValEl = document.getElementById("music-volume-val");
  const loopSingleCheckbox = document.getElementById("music-loop-single");
  const uploadInput = document.getElementById("music-upload-input");
  const iconEl = document.getElementById("music-icon");
  const labelEl = document.getElementById("music-label");
  const unlockBanner = document.getElementById("audio-unlock-banner");
  if (!audio || !toggleBtn) return;

  // Load saved preferences (volume, loop mode, last built-in track id)
  let savedPrefs = { volume: 45, loopSingle: false, trackId: MUSIC_PLAYLIST[0].id };
  try {
    const raw = localStorage.getItem(MUSIC_STORAGE_KEY);
    if (raw) savedPrefs = { ...savedPrefs, ...JSON.parse(raw) };
  } catch (e) {}

  let playlist = MUSIC_PLAYLIST.map((t) => ({ ...t }));
  let currentIndex = Math.max(0, playlist.findIndex((t) => t.id === savedPrefs.trackId));
  let parsedVol = Number(savedPrefs.volume);
  let volume = Number.isFinite(parsedVol) ? Math.min(100, Math.max(0, parsedVol)) : 45;
  let loopSingle = Boolean(savedPrefs.loopSingle);
  let isPlaying = false;
  let userPaused = false;
  let startedOnce = false;

  // Web Audio API state for built-in relaxing ambient presets
  let audioCtx = null;
  let ambientMasterGain = null;
  let ambientNodes = [];

  audio.volume = volume / 100;
  audio.loop = loopSingle;
  if (volumeSlider) volumeSlider.value = String(volume);
  if (volumeValEl) volumeValEl.textContent = `${volume}%`;
  if (loopSingleCheckbox) loopSingleCheckbox.checked = loopSingle;

  const UNLOCK_EVENTS = ["click", "pointerdown", "pointerup", "keydown", "touchend"];

  function saveMusicPrefs() {
    try {
      const currentTrack = playlist[currentIndex];
      localStorage.setItem(
        MUSIC_STORAGE_KEY,
        JSON.stringify({
          volume,
          loopSingle,
          trackId: currentTrack && !currentTrack.isCustom ? currentTrack.id : playlist[0].id
        })
      );
    } catch (e) {}
  }

  function stopAmbientEngine() {
    ambientNodes.forEach((node) => {
      try {
        if (typeof node.stop === "function") node.stop();
        node.disconnect();
      } catch (e) {}
    });
    ambientNodes = [];
    if (ambientMasterGain) {
      try {
        ambientMasterGain.disconnect();
      } catch (e) {}
      ambientMasterGain = null;
    }
  }

  function startAmbientEngine(preset) {
    stopAmbientEngine();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      throw new Error("Web Audio API tidak didukung di browser ini.");
    }
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const master = audioCtx.createGain();
    master.gain.value = (volume / 100) * 0.25;
    master.connect(audioCtx.destination);
    ambientMasterGain = master;

    if (preset === "soft-rain") {
      // Filtered pink-ish noise + soft warm sine pad
      const bufferSize = audioCtx.sampleRate * 3;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.96300 * b1 + white * 0.2965164;
        b2 = 0.57000 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 950;

      const noiseGain = audioCtx.createGain();
      noiseGain.gain.value = 0.55;

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(master);
      noise.start();
      ambientNodes.push(noise, filter, noiseGain);

      // Gentle underlying chord (C2 + G2)
      [130.81, 196.0].forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.value = 0.12;
        osc.connect(gain);
        gain.connect(master);
        osc.start();
        ambientNodes.push(osc, gain);
      });
    } else {
      // Warm Ambient Pad: Cmaj9 gentle detuned sine chord
      const freqs = [130.81, 196.0, 246.94, 293.66, 329.63];
      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        osc.detune.value = (idx - 2) * 3;
        filter.type = "lowpass";
        filter.frequency.value = 600;
        gain.gain.value = 0.14 / freqs.length;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start();
        ambientNodes.push(osc, filter, gain);
      });
    }
  }

  function updatePlayerUI(playing, awaitingGesture = false) {
    isPlaying = playing;
    const track = playlist[currentIndex] || playlist[0];
    const shortTitle = track ? track.title.split(" (")[0] : "Musik";

    if (nowPlayingEl && track) nowPlayingEl.textContent = track.title;
    if (nowArtistEl && track) nowArtistEl.textContent = track.artist;

    if (playing) {
      iconEl.textContent = "🔊";
      labelEl.textContent = `Putar: ${shortTitle.slice(0, 16)}${shortTitle.length > 16 ? "…" : ""}`;
      toggleBtn.classList.add("playing");
      if (unlockBanner) unlockBanner.classList.add("hidden");
    } else if (awaitingGesture) {
      iconEl.textContent = "▶";
      labelEl.textContent = "Putar Musik";
      toggleBtn.classList.remove("playing");
      if (unlockBanner) unlockBanner.classList.remove("hidden");
    } else {
      iconEl.textContent = "🔇";
      labelEl.textContent = "Musik: Jeda";
      toggleBtn.classList.remove("playing");
      if (unlockBanner) unlockBanner.classList.add("hidden");
    }

    renderTrackList();
  }

  function renderTrackList() {
    if (!trackListEl) return;
    trackListEl.innerHTML = playlist
      .map((t, idx) => {
        const isCurrent = idx === currentIndex;
        const statusIndicator = isCurrent ? (isPlaying ? "🔊" : "⏸") : "🎵";
        return `
          <div class="music-track-item ${isCurrent ? "active-track" : ""}" data-track-idx="${idx}">
            <div class="music-track-info">
              <div class="music-track-title">${statusIndicator} ${escapeHtml(t.title)}</div>
              <div class="music-track-meta">${escapeHtml(t.artist)}</div>
            </div>
            <div class="music-track-actions">
              ${
                t.isCustom
                  ? `<button type="button" class="music-track-remove" data-remove-idx="${idx}" title="Hapus lagu dari daftar" aria-label="Hapus ${escapeHtml(t.title)}">✕</button>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");

    trackListEl.querySelectorAll(".music-track-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (e.target.closest("[data-remove-idx]")) return;
        const idx = Number(item.dataset.trackIdx);
        selectTrack(idx, true);
      });
    });

    trackListEl.querySelectorAll("[data-remove-idx]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.removeIdx);
        removeCustomTrack(idx);
      });
    });
  }

  function removeCustomTrack(idx) {
    const target = playlist[idx];
    if (!target || !target.isCustom) return;
    if (target.src && target.src.startsWith("blob:")) {
      URL.revokeObjectURL(target.src);
    }
    const wasCurrent = idx === currentIndex;
    playlist.splice(idx, 1);
    if (currentIndex >= playlist.length) currentIndex = 0;
    else if (idx < currentIndex) currentIndex -= 1;

    if (wasCurrent) {
      selectTrack(currentIndex, isPlaying);
    } else {
      renderTrackList();
    }
    showToast(`Lagu "${target.title}" dihapus dari daftar.`);
  }

  function removeUnlockListeners() {
    UNLOCK_EVENTS.forEach((evt) => {
      window.removeEventListener(evt, unlockAudio, { capture: true });
    });
  }

  async function tryPlay(fromUserGesture = false) {
    if (userPaused && !fromUserGesture) return;
    const track = playlist[currentIndex] || playlist[0];
    if (!track) return;

    try {
      if (track.type === "ambient") {
        audio.pause();
        startAmbientEngine(track.preset);
      } else {
        stopAmbientEngine();
        if (audio.getAttribute("src") !== track.src && audio.src !== track.src) {
          audio.src = track.src;
        }
        audio.loop = loopSingle;
        audio.muted = false;
        audio.volume = volume / 100;
        await audio.play();
      }
      startedOnce = true;
      updatePlayerUI(true);
      removeUnlockListeners();
    } catch (err) {
      updatePlayerUI(false, !startedOnce);
    }
  }

  function pauseAll() {
    audio.pause();
    stopAmbientEngine();
    updatePlayerUI(false, false);
  }

  function selectTrack(idx, autoPlay = true) {
    if (playlist.length === 0) return;
    currentIndex = ((idx % playlist.length) + playlist.length) % playlist.length;
    const track = playlist[currentIndex];
    saveMusicPrefs();

    stopAmbientEngine();
    audio.pause();
    if (track.type === "file") {
      audio.src = track.src;
      audio.currentTime = 0;
    }

    if (autoPlay) {
      userPaused = false;
      tryPlay(true);
    } else {
      updatePlayerUI(false, false);
    }
  }

  const playerWrap = document.getElementById("music-player-wrap");

  function unlockAudio(e) {
    if (e && e.target && playerWrap && playerWrap.contains(e.target)) return;
    if (!userPaused && !isPlaying) {
      tryPlay(true);
    }
  }

  UNLOCK_EVENTS.forEach((evt) => {
    window.addEventListener(evt, unlockAudio, { capture: true, passive: true });
  });

  if (unlockBanner) {
    unlockBanner.addEventListener("click", () => {
      userPaused = false;
      tryPlay(true);
    });
  }

  audio.addEventListener("play", () => {
    startedOnce = true;
    updatePlayerUI(true);
  });

  audio.addEventListener("pause", () => {
    const track = playlist[currentIndex];
    if (track && track.type === "file") {
      updatePlayerUI(false, false);
    }
  });

  audio.addEventListener("ended", () => {
    if (!loopSingle && playlist.length > 1) {
      selectTrack(currentIndex + 1, true);
    }
  });

  toggleBtn.addEventListener("click", () => {
    if (!isPlaying) {
      userPaused = false;
      tryPlay(true);
    } else {
      userPaused = true;
      pauseAll();
      removeUnlockListeners();
    }
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      selectTrack(currentIndex - 1, true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      selectTrack(currentIndex + 1, true);
    });
  }

  if (drawerBtn && popover) {
    drawerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = popover.classList.contains("hidden");
      popover.classList.toggle("hidden", !willOpen);
      drawerBtn.setAttribute("aria-expanded", String(willOpen));
    });

    if (popoverCloseBtn) {
      popoverCloseBtn.addEventListener("click", () => {
        popover.classList.add("hidden");
        drawerBtn.setAttribute("aria-expanded", "false");
      });
    }

    document.addEventListener("click", (e) => {
      if (!popover.classList.contains("hidden") && !popover.contains(e.target) && !drawerBtn.contains(e.target)) {
        popover.classList.add("hidden");
        drawerBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", () => {
      volume = Number(volumeSlider.value);
      audio.volume = volume / 100;
      if (ambientMasterGain) {
        ambientMasterGain.gain.value = (volume / 100) * 0.25;
      }
      if (volumeValEl) volumeValEl.textContent = `${volume}%`;
      saveMusicPrefs();
    });
  }

  if (loopSingleCheckbox) {
    loopSingleCheckbox.addEventListener("change", () => {
      loopSingle = loopSingleCheckbox.checked;
      audio.loop = loopSingle;
      saveMusicPrefs();
    });
  }

  if (uploadInput) {
    uploadInput.addEventListener("change", () => {
      const files = Array.from(uploadInput.files || []);
      if (files.length === 0) return;

      const firstNewIdx = playlist.length;
      files.forEach((file, idx) => {
        const objectUrl = URL.createObjectURL(file);
        const cleanName = file.name.replace(/\.[^/.]+$/, "");
        playlist.push({
          id: `custom-${Date.now()}-${idx}`,
          title: cleanName,
          artist: "Lagu Unggahan Pengguna",
          type: "file",
          src: objectUrl,
          isCustom: true
        });
      });

      uploadInput.value = "";
      selectTrack(firstNewIdx, true);
      showToast(`${files.length} lagu ditambahkan ke daftar putar.`, "success");
    });
  }

  // Initial UI render + autoplay attempt
  updatePlayerUI(false, false);
  const initialTrack = playlist[currentIndex] || playlist[0];
  if (initialTrack && initialTrack.type === "file") {
    audio.src = initialTrack.src;
    tryPlay(false);
  } else {
    audio.pause();
    // Web Audio API synth cannot autoplay unmuted before gesture; show prompt or wait for click
    updatePlayerUI(false, true);
  }
}

// ============================================================================
// VITAL 4: INTERAKSI MANUAL BOOK PELAPOR (FAQ, CETAK PDF, NAVIGASI CEPAT)
// ============================================================================
function initManualBook() {
  const openFromFormBtn = document.getElementById("open-manual-from-form-btn");
  if (openFromFormBtn) {
    openFromFormBtn.addEventListener("click", () => navigateTo("manual-book"));
  }

  const gotoCreateBtn = document.getElementById("manual-goto-create-btn");
  if (gotoCreateBtn) {
    gotoCreateBtn.addEventListener("click", () => navigateTo("create-ticket"));
  }

  const printBtn = document.getElementById("manual-print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const answer = item ? item.querySelector(".faq-answer") : null;
      const chevron = btn.querySelector(".faq-chevron");
      if (!answer) return;

      const isHidden = answer.classList.contains("hidden");
      answer.classList.toggle("hidden", !isHidden);
      btn.setAttribute("aria-expanded", String(isHidden));
      if (chevron) chevron.textContent = isHidden ? "−" : "+";
    });
  });
}

// Init Events
function initApp() {
  loadState();
  initThemeManager();
  initCreateTicketForm();
  initBackgroundMusic();
  initManualBook();

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.page));
  });

  document.getElementById("quick-create-btn").addEventListener("click", () => navigateTo("create-ticket"));
  document.getElementById("view-all-queue-btn").addEventListener("click", () => navigateTo("ticket-queue"));

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("open");
  });

  document.getElementById("role-select").addEventListener("change", (e) => {
    state.role = e.target.value;
    saveState();
    showToast(`Peran simulasi beralih ke: ${state.role}`);
    renderAll();
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    state.tickets = getInitialTickets();
    state.nextTicketNumber = 106;
    state.selectedTicketId = "ITHD-101";
    saveState();
    showToast("Data simulasi berhasil dikembalikan ke kondisi awal.", "success");
    renderAll();
  });

  // Queue filters
  ["queue-search", "filter-category", "filter-priority", "filter-status"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderQueue);
    document.getElementById(id).addEventListener("change", renderQueue);
  });

  document.getElementById("view-table-btn").addEventListener("click", () => {
    state.queueView = "table";
    document.getElementById("view-table-btn").classList.add("active");
    document.getElementById("view-board-btn").classList.remove("active");
    renderQueue();
  });

  document.getElementById("view-board-btn").addEventListener("click", () => {
    state.queueView = "board";
    document.getElementById("view-board-btn").classList.add("active");
    document.getElementById("view-table-btn").classList.remove("active");
    renderQueue();
  });

  // Tracking filters
  ["tracking-search", "tracking-reporter-filter", "tracking-status-filter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderTracking);
    document.getElementById(id).addEventListener("change", renderTracking);
  });

  renderAll();
}

document.addEventListener("DOMContentLoaded", initApp);
