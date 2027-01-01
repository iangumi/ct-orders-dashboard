(() => {
  const ORIGIN = "https://cardtell.id";
  const API_URL = `${ORIGIN}/api/chat/conversations`;
  const POLL_MS = 120_000;
  const DONATE_URL = "https://trakteer.id/iangumi";
  const PORTFOLIO_URL = "https://iangumi.github.io/portfolio/";
  const LANG_KEY = "ctd_lang";

  const I18N = {
    en: {
      fab: "Orders Dashboard",
      title: "Cardtell Orders Dashboard",
      ready: "Ready",
      syncing: "Syncing…",
      lastSynced: "Last synced",
      rows: "rows",
      exportCsv: "Export CSV",
      refresh: "Refresh",
      close: "Close",
      roleSeller: "Role: Seller (Store)",
      roleBuyer: "Role: Buyer",
      roleAll: "Role: All",
      tabOngoing: "Ongoing",
      tabAction: "Action / Unread",
      tabOffer: "Offer",
      tabDeal: "Deal",
      tabShipped: "Shipped",
      tabArrived: "Arrived",
      tabComplete: "Completed",
      tabClosed: "Canceled / Exp",
      tabAll: "All",
      tabRaw: "Raw JSON",
      searchPlaceholder: "Search buyer, MP-slug, event...",
      statOngoing: "Ongoing Orders",
      statAction: "Action / Unread",
      statActionSub: "Awaiting reply or unread",
      statInTransit: "Shipped / Arrived",
      statInTransitSub: "In transit / awaiting confirm",
      statCompleted: "Completed",
      statClosed: "Canceled / Expired",
      statClosedSub: "Closed without sale",
      colCounterparty: "Counterparty / Order",
      colCards: "Cards",
      colStatus: "Status / Expiry",
      colTotal: "Total / Delta",
      colEvent: "Last Event",
      colUpdated: "Updated",
      awaitingYou: "AWAITING YOU",
      seller: "seller",
      buyer: "buyer",
      item: "item",
      items: "items",
      unread: "unread",
      read: "Read",
      expired: "Expired",
      expIn: "Exp in",
      loading: "Loading conversations…",
      empty: "No orders match this filter.",
      noData: "No data loaded yet.",
      status: {
        offer: "Offer",
        deal: "Deal",
        shipped: "Shipped",
        arrived: "Arrived",
        complete: "Complete",
        resolved: "Resolved",
        canceled: "Canceled",
        expired: "Expired",
      },
      event: {
        arrived: "Arrived",
        cancel: "Canceled",
        rating: "Rated",
        shipped: "Shipped",
        counter: "Counteroffer",
        items_unavailable: "Items unavailable",
        accept: "Accepted",
        picked: "Picked up",
        disbursed: "Disbursed",
        expired: "Expired",
        page_recapped: "Page recapped",
        direct_settled: "Direct settled",
        sanction_canceled: "Sanction canceled",
      },
      donate: "Fund My Pack Addiction",
      donateFooter: "Need improvements for this dashboard or want a custom website/tool? Let's chat!",
      donateLink: "Tip on Trakteer →",
      portfolioLink: "Open to Work · Portfolio",
    },
    id: {
      fab: "Dasbor Pesanan",
      title: "Dasbor Pesanan Cardtell",
      ready: "Siap",
      syncing: "Menyinkronkan…",
      lastSynced: "Terakhir sinkron",
      rows: "baris",
      exportCsv: "Ekspor CSV",
      refresh: "Muat Ulang",
      close: "Tutup",
      roleSeller: "Peran: Penjual (Toko)",
      roleBuyer: "Peran: Pembeli",
      roleAll: "Peran: Semua",
      tabOngoing: "Berjalan",
      tabAction: "Perlu Aksi / Belum Dibaca",
      tabOffer: "Penawaran",
      tabDeal: "Deal",
      tabShipped: "Dikirim",
      tabArrived: "Tiba",
      tabComplete: "Selesai",
      tabClosed: "Batal / Kedaluwarsa",
      tabAll: "Semua",
      tabRaw: "JSON Mentah",
      searchPlaceholder: "Cari pembeli, slug MP, status...",
      statOngoing: "Pesanan Berjalan",
      statAction: "Perlu Aksi / Belum Dibaca",
      statActionSub: "Menunggu balasan / belum dibaca",
      statInTransit: "Dikirim / Tiba",
      statInTransitSub: "Dalam perjalanan / konfirmasi",
      statCompleted: "Selesai",
      statClosed: "Batal / Kedaluwarsa",
      statClosedSub: "Ditutup tanpa transaksi",
      colCounterparty: "Pihak / Pesanan",
      colCards: "Kartu",
      colStatus: "Status / Kedaluwarsa",
      colTotal: "Total / Selisih",
      colEvent: "Aktivitas Terakhir",
      colUpdated: "Diperbarui",
      awaitingYou: "MENUNGGU ANDA",
      seller: "penjual",
      buyer: "pembeli",
      item: "kartu",
      items: "kartu",
      unread: "belum dibaca",
      read: "Dibaca",
      expired: "Kedaluwarsa",
      expIn: "Berakhir dlm",
      loading: "Memuat percakapan…",
      empty: "Tidak ada pesanan yang cocok.",
      noData: "Belum ada data.",
      status: {
        offer: "Penawaran",
        deal: "Deal",
        shipped: "Dikirim",
        arrived: "Tiba",
        complete: "Selesai",
        resolved: "Terselesaikan",
        canceled: "Dibatalkan",
        expired: "Kedaluwarsa",
      },
      event: {
        arrived: "Pesanan tiba",
        cancel: "Dibatalkan",
        rating: "Penilaian",
        shipped: "Dikirim",
        counter: "Nego balik",
        items_unavailable: "Stok habis",
        accept: "Disetujui",
        picked: "Dijemput kurir",
        disbursed: "Dana cair",
        expired: "Kedaluwarsa",
        page_recapped: "Direkap sistem",
        direct_settled: "Selesai langsung",
        sanction_canceled: "Dibatalkan (sanksi)",
      },
      donate: "Traktir Kopi / Pack",
      donateFooter: "Butuh improvement untuk dashboard ini atau butuh web/tools sendiri? Diskusi yuk!",
      donateLink: "Traktir di Trakteer →",
      portfolioLink: "Cari Kerja · Portofolio",
    },
  };

  let lang = localStorage.getItem(LANG_KEY) === "id" ? "id" : "en";
  let rawResponse = null;
  let orders = [];
  let activeTab = "ongoing";
  let roleFilter = "seller";
  let searchQuery = "";
  let lastFetched = null;
  let lastError = null;
  let isLoading = false;

  const t = () => I18N[lang];

  const formatIDR = (val) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return "—";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const parseTs = (val) => {
    if (!val) return null;
    const normalized = String(val).replace(" ", "T");
    const d = new Date(normalized);
    return Number.isNaN(d.getTime()) ? null : d;
  };

  const formatDate = (val) => {
    const d = parseTs(val);
    if (!d) return "—";
    return d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatExpiry = (val) => {
    const d = parseTs(val);
    if (!d) return "";
    const dict = t();
    const diffMs = d.getTime() - Date.now();
    if (diffMs <= 0) return `<div class="ctd-subtext ctd-exp-soon">${dict.expired}</div>`;
    const hours = Math.floor(diffMs / 3_600_000);
    const mins = Math.floor((diffMs % 3_600_000) / 60_000);
    const cls = hours < 6 ? "ctd-exp-soon" : "";
    const hUnit = lang === "id" ? "j" : "h";
    const mUnit = lang === "id" ? "m" : "m";
    return `<div class="ctd-subtext ${cls}">${dict.expIn} ${hours}${hUnit} ${mins}${mUnit}</div>`;
  };

  const pillClass = (status) => {
    const s = String(status || "").toLowerCase();
    if (s === "offer") return "offer";
    if (s === "deal") return "deal";
    if (s === "shipped") return "shipped";
    if (s === "arrived") return "arrived";
    if (s === "complete" || s === "resolved") return "complete";
    return "closed";
  };

  const isComplete = status => CTDSales.matches("complete", status);

  const formatItemLabel = (item) => {
    if (item.condition === "sl" && item.grader) {
      return `${item.grader.toUpperCase()} ${item.grade ?? ""}`.trim();
    }
    return String(item.condition || "").toUpperCase();
  };

  async function fetchOrders() {
    isLoading = true;
    lastError = null;
    render();
    try {
      const res = await fetch(API_URL, {
        method: "GET",
        credentials: "include",
        headers: { accept: "*/*" },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} — make sure you are logged in to cardtell.id`);
      }
      const data = await res.json();
      rawResponse = data;
      orders = Array.isArray(data.conversations) ? data.conversations : [];
      orders.sort((a, b) => (parseTs(b.last_message_at) || 0) - (parseTs(a.last_message_at) || 0));
      lastFetched = new Date();
    } catch (err) {
      lastError = err.message || String(err);
    } finally {
      isLoading = false;
      render();
    }
  }

  function exportCSV() {
    const headers = [
      "Order Slug",
      "Conversation ID",
      "Role",
      "Counterparty",
      "Status",
      "Awaiting Me",
      "Last Event",
      "Sender Role",
      "Qty",
      "Total (IDR)",
      "Delta (IDR)",
      "Unread",
      "Expires At",
      "Last Message At",
    ];
    const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = getFilteredOrders().map((o) =>
      [
        o.order_slug,
        o.id,
        o.order_role,
        o.counterparty_name,
        o.order_status,
        o.awaiting_me ? "YES" : "NO",
        o.last_message_type,
        o.last_message_sender_role || "",
        o.total_qty,
        o.total,
        o.total_delta,
        o.unread_count,
        o.order_expires_at || "",
        o.last_message_at,
      ]
        .map(escape)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cardtell-${roleFilter}-${activeTab}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function getRoleScopedOrders() {
    if (roleFilter === "all") return orders;
    return orders.filter((o) => o.order_role === roleFilter);
  }

  function getFilteredOrders() {
    const q = searchQuery.trim().toLowerCase();
    return getRoleScopedOrders().filter((o) => {
      if (activeTab === "action" && !(o.awaiting_me || o.unread_count > 0)) return false;
      if (!["all","action","raw"].includes(activeTab) && !CTDSales.matches(activeTab,o.order_status)) return false;
      if (!q) return true;
      return (
        String(o.order_slug || "").toLowerCase().includes(q) ||
        String(o.counterparty_name || "").toLowerCase().includes(q) ||
        String(o.order_status || "").toLowerCase().includes(q) ||
        String(o.last_message_type || "").toLowerCase().includes(q) ||
        String(o.id).includes(q)
      );
    });
  }

  // --- UI Injection ---
  const fab = document.createElement("button");
  fab.id = "ctd-fab";
  fab.type = "button";
  fab.innerHTML = `
    <span id="ctd-fab-label">${t().fab}</span>
    <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="currentColor">
      <rect x="1" y="1" width="8" height="8" rx="2"/>
      <rect x="11" y="1" width="8" height="8" rx="2"/>
      <rect x="1" y="11" width="8" height="8" rx="2"/>
      <rect x="11" y="11" width="8" height="8" rx="2"/>
    </svg>
    <span aria-hidden="true" id="ctd-fab-badge"></span>`;
  document.body.appendChild(fab);

  // Look for the two stacked controls near the lower right of Cardtell's
  // centered feed. Avoid depending on generated classes or translated labels.
  function controlAt(x, y) {
    for (const el of document.elementsFromPoint(x, y)) {
      if (el === fab || fab.contains(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width >= 32 && r.width <= 56 && Math.abs(r.width - r.height) < 2 &&
          parseFloat(getComputedStyle(el).borderRadius) >= r.width / 2) return r;
    }
  }

  function alignLauncher() {
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const edge = Math.min(width, width / 2 + 256);
    for (const inset of [60, 36, 24]) {
      const x = edge - inset;
      const lower = controlAt(x, height - 30);
      const upper = controlAt(x, height - 78);
      if (!lower || !upper) continue;
      const gap = lower.top - upper.bottom;
      if (Math.abs(lower.left - upper.left) > 2 || Math.abs(lower.width - upper.width) > 2 ||
          gap < 0 || gap > 24) continue;
      fab.style.setProperty("--ctd-size", `${upper.width}px`);
      fab.style.right = `${width - upper.right}px`;
      fab.style.bottom = `${height - upper.top + gap}px`;
      return;
    }
    fab.style.removeProperty("--ctd-size");
    fab.style.removeProperty("right");
    fab.style.removeProperty("bottom");
  }

  // Cardtell can mount the controls after document_idle or replace them on navigation.
  let pendingAlignment = false;
  function scheduleAlignment() {
    if (pendingAlignment) return;
    pendingAlignment = true;
    requestAnimationFrame(() => {
      pendingAlignment = false;
      alignLauncher();
    });
  }
  window.addEventListener("resize", scheduleAlignment);
  new MutationObserver((changes) => {
    if (changes.some(({ target }) => !fab.contains(target) && !overlay.contains(target))) {
      scheduleAlignment();
    }
  }).observe(document.body, { childList: true, subtree: true });
  scheduleAlignment();


  const overlay = document.createElement("div");
  overlay.id = "ctd-overlay";
  overlay.innerHTML = `
    <div id="ctd-modal">
      <div class="ctd-header">
        <div class="ctd-title-wrap">
          <h2 class="ctd-title" id="ctd-title">${t().title}</h2>
          <span class="ctd-meta" id="ctd-meta">${t().ready}</span>
        </div>
        <div class="ctd-actions">
          <button class="ctd-btn" id="ctd-sales"></button>
          <button class="ctd-btn" id="ctd-lang">${lang === "en" ? "ID" : "EN"}</button>
          <button class="ctd-btn donate" id="ctd-donate">${t().donate}</button>
          <button class="ctd-btn" id="ctd-export">${t().exportCsv}</button>
          <button class="ctd-btn primary" id="ctd-refresh">${t().refresh}</button>
          <button class="ctd-btn" id="ctd-close">${t().close}</button>
        </div>
      </div>

      <div class="ctd-stats" id="ctd-stats"></div>

      <div class="ctd-toolbar">
        <div class="ctd-controls-left">
          <select class="ctd-select" id="ctd-role">
            <option value="seller" selected>${t().roleSeller}</option>
            <option value="buyer">${t().roleBuyer}</option>
            <option value="all">${t().roleAll}</option>
          </select>
          <div class="ctd-tabs" id="ctd-tabs">
            <button class="ctd-tab active" data-tab="ongoing">${t().tabOngoing}</button>
            <button class="ctd-tab" data-tab="potential"></button>
            <button class="ctd-tab" data-tab="confirmed"></button>
            <button class="ctd-tab" data-tab="action">${t().tabAction}</button>
            <button class="ctd-tab" data-tab="offer">${t().tabOffer}</button>
            <button class="ctd-tab" data-tab="deal">${t().tabDeal}</button>
            <button class="ctd-tab" data-tab="shipped">${t().tabShipped}</button>
            <button class="ctd-tab" data-tab="arrived">${t().tabArrived}</button>
            <button class="ctd-tab" data-tab="complete">${t().tabComplete}</button>
            <button class="ctd-tab" data-tab="closed">${t().tabClosed}</button>
            <button class="ctd-tab" data-tab="finalized"></button>
            <button class="ctd-tab" data-tab="all">${t().tabAll}</button>
            <button class="ctd-tab" data-tab="raw">${t().tabRaw}</button>
          </div>
        </div>
        <input class="ctd-search" id="ctd-search" type="search" placeholder="${t().searchPlaceholder}" />
      </div>

      <div class="ctd-body" id="ctd-body"></div>
      <div class="ctd-footer">
        <span id="ctd-donate-footer">${t().donateFooter}</span>
        <div class="ctd-footer-actions">
          <a class="ctd-portfolio-link" id="ctd-portfolio-link" href="${PORTFOLIO_URL}" target="_blank" rel="noopener noreferrer">${t().portfolioLink}</a>
          <a id="ctd-donate-link" href="${DONATE_URL}" target="_blank" rel="noopener noreferrer">${t().donateLink}</a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const tr = (en, id) => lang === "id" ? id : en;
  const today = () => CTDSales.dateKey(new Date().toISOString());
  const prefs = { preset:"all", unit:"month", basis:"activity", start:today().slice(0,8)+"01", end:today(), sort:"amount" };
  let salesOpen = false;
  const notes = new Map();
  let snapshots = [];
  const snapshotKey = "ctd.snapshots";
  const storageKey = slug => "ctd.sale." + slug;
  let storageError = false;
  async function loadNotes() {
    try {
      const saved = await chrome.storage.local.get(null);
      snapshots = saved[snapshotKey] || [];
      for (const [key, value] of Object.entries(saved)) {
        if (key.startsWith(storageKey(""))) notes.set(key.slice(storageKey("").length), value);
      }
    } catch { storageError = true; }
    if (salesOpen) render();
  }

  function orderLink(o) {
    if (!o.order_slug || !["buyer","seller"].includes(o.order_role)) return "—";
    return `<button type="button" class="ctd-order-link" data-slug="${escapeHtml(o.order_slug)}"
      data-role="${o.order_role}" title="${tr("Open conversation","Buka percakapan")}">${escapeHtml(o.order_slug)} ↗</button>`;
  }

  // Cardtell opens a dialog without changing location. Only use its navigation
  // controls, and never guess from a buyer name or a partial order number.
  let navigating = false;
  async function openOrder(slug, role) {
    if (navigating) return;
    navigating = true;
    const dialog = () => document.querySelector('[role="dialog"][aria-label="Transaksi"],[role="dialog"][aria-label="Transactions"]');
    // Cardtell appends a notification span to the label, e.g. Jual<span>!</span>.
    // Read the tab's own text so badges cannot change the exact role match.
    const button = labels => [...(dialog()?.querySelectorAll("button[aria-pressed]") || [])]
      .find(tab => {
        const label = [...tab.childNodes].filter(node => node.nodeType === Node.TEXT_NODE)
          .map(node => node.textContent).join("").trim();
        return labels.includes(label || tab.textContent.trim());
      });
    async function waitFor(find) {
      for (let i=0; i<40; i++) {
        const result = find();
        if (result) return result;
        await new Promise(resolve => setTimeout(resolve,75));
      }
      throw new Error("Cardtell control unavailable");
    }
    try {
      if (!dialog()) document.querySelector('button[data-chat-fab="true"]')?.click();
      await waitFor(dialog);
      dialog().querySelector('button[aria-label="Kembali ke daftar"],button[aria-label="Back to list"]')?.click();
      for (const labels of [role === "seller" ? ["Jual","Sell"] : ["Beli","Buy"], ["Semua","All"]]) {
        const tab = await waitFor(() => button(labels));
        if (tab.getAttribute("aria-pressed") !== "true") tab.click();
        await waitFor(() => button(labels)?.getAttribute("aria-pressed") === "true");
      }
      const target = await waitFor(() => {
        if (!dialog()) return false;
        const matches = [...(dialog()?.querySelectorAll("li button") || [])].filter(b =>
          b.innerText.split(/[^\w-]+/).includes(slug) ||
          [...b.querySelectorAll("*")].some(el => el.textContent.trim() === slug));
        return matches.length === 1 && matches[0];
      });
      target.click();
      overlay.classList.remove("open");
    } catch {
      const msg = tr("Could not open this order. Find it in Transactions", "Gagal membuka pesanan. Cari di Transaksi");
      document.getElementById("ctd-meta").textContent = msg + " · " + slug;
    } finally { navigating = false; }
  }

  // Manual snapshots prevent background collection of order history.
  async function saveSnapshot(clear) {
    if (clear && !confirm(tr("Delete all saved snapshots?", "Hapus semua ringkasan tersimpan?"))) return;
    const date = today();
    const full = CTDSales.report(orders,notes,{},"activity","month");
    const next = clear ? [] : [{date,gross:full.current.gross,count:full.current.count,pending:full.pending,
      potential:full.summary.potential.amount, confirmed:full.summary.confirmed.amount},
      ...snapshots.filter(item=>item.date!==date)];
    try {
      await chrome.storage.local.set({[snapshotKey]:next});
      snapshots = next;
      storageError = false;
    } catch { storageError = true; }
    render();
    const history = body.querySelector(".ctd-history");
    if (history) history.open = true;
  }

  function financialOverview(summary) {
    const dict = t();
    const panel = (key, title, statuses) => `
      <div class="ctd-stat-card">
        <small>${title} (${summary[key].count})</small>
        <b>${formatIDR(summary[key].amount)}</b>
        <span>${statuses.map(([label]) => label).join(" + ")}</span>
      </div>`;
    const confirmed = [[dict.tabShipped,"shipped"], [dict.tabArrived,"arrived"]];
    const potential = [[dict.tabOffer,"offer"], [dict.tabDeal,"deal"]];
    return `<section class="ctd-finance">
      <h3>${tr("Current seller overview · all available orders","Ringkasan saat ini · semua pesanan penjual")}</h3>
      <div class="ctd-kpis">
        ${panel("confirmed",tr("Expected revenue","Estimasi penerimaan"),confirmed)}
        ${panel("potential",tr("Potential revenue","Potensi penjualan"),potential)}
        <div class="ctd-stat-card"><small>${tr("Completed + expected","Selesai + estimasi")}</small>
          <b>${formatIDR(summary.projected)}</b>
          <span>${tr("Excludes offers and deals","Tanpa penawaran dan deal")}</span></div>
      </div>
      <details class="ctd-breakdown"><summary>${tr("Value by status","Rincian per status")}</summary>
        ${[...confirmed,...potential,[dict.statCompleted,"complete"]].map(([label,key])=>
          `<div class="ctd-rank"><span>${label} (${summary[key].count})</span><strong>${formatIDR(summary[key].amount)}</strong></div>`).join("")}
        <p>${tr("Gross estimates before fees. Delivery does not guarantee payout.","Estimasi kotor sebelum biaya. Pengiriman belum menjamin pencairan.")}</p>
      </details>
    </section>`;
  }

  function salesView() {
    const range = CTDSales.period(prefs.preset,today(),prefs.start,prefs.end);
    const select = (key, title, choices) => `<label>${title}<select class="ctd-select" data-pref="${key}">
      ${Object.entries(choices).map(([k,v]) => `<option value="${k}" ${prefs[key]===k?"selected":""}>${v}</option>`).join("")}</select></label>`;
    const units = { day:tr("Daily","Harian"), week:tr("Weekly","Mingguan"), month:tr("Monthly","Bulanan") };
    const filters = `<div class="ctd-filters">
      ${select("preset",tr("Period","Periode"),{all:tr("All available","Semua data"),month:tr("This month","Bulan ini"),7:tr("Last 7 days","7 hari terakhir"),30:tr("Last 30 days","30 hari terakhir"),custom:tr("Custom","Rentang khusus")})}
      ${prefs.preset==="custom" ? ["start","end"].map((k,i)=>`<label>${i?tr("To","Sampai"):tr("From","Dari")}<input class="ctd-select" type="date" min="2000-01-01" max="${today()}" data-pref="${k}" value="${prefs[k]}"></label>`).join(""):""}
      ${select("basis",tr("Group orders by","Dasar tanggal"),{activity:tr("Last message","Pesan terakhir"),sale:tr("Sale date","Tanggal penjualan")})}
      ${select("unit",tr("Chart","Grafik"),units)}
    </div>`;
    if (!range) return filters + tr("Choose a valid range ending today or earlier.","Pilih rentang valid hingga hari ini atau sebelumnya.");
    const r = CTDSales.report(orders,notes,range,prefs.basis,prefs.unit);
    const c = r.current;
    const metric = (label,key,money=false) => {
      const fmt = n => money ? formatIDR(Math.round(n)) : n;
      const old = r.before[key];
      const change = old ? Math.round((c[key]-old)*1000/old)/10 : null;
      return `<div class="ctd-stat-card"><small>${label}</small><b>${fmt(c[key])}</b>
        ${range.start?`<small>${tr("Prev.","Lalu")} ${fmt(old)} ${change===null?"":` · ${change>0?"+":""}${change}%`}</small>`:""}</div>`;
    };
    const peak = Math.max(0,...r.series.map(([,v])=>v));
    const bars = r.series.map(([k,v])=>`<div tabindex="0" title="${k} · ${formatIDR(v)}" aria-label="${k} · ${formatIDR(v)}"
      style="height:${100*v/(peak||1)}%" data-value="${k} · ${formatIDR(v)}"></div>`).join("");
    const ranking = entries => entries.length ? entries.slice(0,5).map(([name,value])=>
      `<div class="ctd-rank"><span>${escapeHtml(name)}</span><strong>${value}</strong></div>`).join("") : "—";
    const cards = c.cards.sort((a,b)=>b[prefs.sort]-a[prefs.sort]);
    return `${filters}
      <p>${prefs.basis==="activity" ? tr("Dates reflect the last message and can change after a sale.","Tanggal mengikuti pesan terakhir dan bisa berubah setelah penjualan.") :
      tr("Record dates below in All available. Periods exclude undated sales.","Isi tanggal di bawah lewat Semua data. Filter periode mengecualikan penjualan tanpa tanggal.")}
      ${tr("Undated","Tanpa tanggal")}: ${r.missing}. ${tr("Seller orders returned by Cardtell only.","Hanya pesanan penjual yang tersedia di Cardtell.")}
      ${r.invalid ? tr("Invalid amounts excluded","Nilai tidak valid diabaikan")+" · "+r.invalid:""}</p>
      ${range.start?`<p>${range.start} – ${range.end} · ${tr("Compared with the preceding","Dibandingkan dengan")} ${range.days} ${tr("days from","hari sebelumnya mulai")} ${range.previous}</p>`:""}
      <div class="ctd-kpis">
        ${metric(tr("Gross sales","Penjualan kotor"),"gross",true)}
        ${metric(t().statCompleted,"count")}
        ${metric(tr("Average order","Rata-rata pesanan"),"avg",true)}
        ${metric(tr("Unique buyer names","Nama pembeli unik"),"unique")}
        <div class="ctd-stat-card"><small>${tr("Open now incl. offers","Berjalan termasuk tawaran")} (${r.open})</small><b>${formatIDR(r.pending)}</b></div>
      </div>
      ${financialOverview(r.summary)}
      <section><h3>${tr("Completed order value","Nilai pesanan selesai")} · ${units[r.unit]}</h3>
        ${bars ? `<div class="ctd-bars">${bars}</div><div class="ctd-rank"><span>${r.series[0][0]}</span><span>${tr("Peak","Puncak")} ${formatIDR(peak)}</span><span>${r.series.at(-1)[0]}</span></div>` : tr("No dated orders for this period.","Tidak ada pesanan bertanggal dalam periode ini.")}
      </section>
      <div class="ctd-split"><section><h3>${tr("Top buyers","Pembeli teratas")}</h3>
        ${ranking(c.buyers.map(([name,value])=>[name,formatIDR(value)]))}</section>
        <section><h3>${tr("Top cards","Kartu terlaris")} · ${c.detailed}/${c.count} ${tr("orders itemized","pesanan dirinci")}</h3>
        ${select("sort",tr("Sort","Urutkan"),{amount:tr("Revenue","Omzet"),qty:tr("Quantity","Jumlah")})}
        ${ranking(cards.map(card=>[card.name,card.qty+" × · "+formatIDR(card.amount)]))}
        ${!cards.length ? tr("Add card details below to rank sales.","Isi rincian kartu di bawah untuk melihat peringkat."):""}</section></div>
      <details class="ctd-history"><summary>${tr("Saved snapshots","Riwayat tersimpan")} (${snapshots.length})</summary>
        <p>${tr("Save all available seller totals for today, regardless of filters. One snapshot per day per Chrome profile, shared across logins.",
        "Simpan total semua pesanan penjual hari ini tanpa filter. Satu ringkasan per hari untuk semua akun di profil Chrome ini.")}</p>
        <button class="ctd-btn" data-save="today" ${isLoading||lastError||!rawResponse?"disabled":""}>${tr("Save today's totals","Simpan total hari ini")}</button>
        ${snapshots.length?`<button class="ctd-btn" data-save="clear">${tr("Clear history","Hapus riwayat")}</button>`:""}
        ${snapshots.map(item=>`<div class="ctd-rank"><strong>${escapeHtml(item.date)}</strong><span>${t().statCompleted} (${Number(item.count)}) · ${formatIDR(item.gross)}</span><span>${t().statOngoing} · ${formatIDR(item.pending)}</span>
          ${item.confirmed == null ? `<span>${tr("No historical split","Tanpa rincian lama")}</span>` :
          `<span>${tr("Expected","Estimasi")} · ${formatIDR(item.confirmed)}</span>
           <span>${tr("Potential","Potensial")} · ${formatIDR(item.potential)}</span>`}</div>`).join("")}
      </details>
      <section><h3>${tr("Completed seller orders","Pesanan penjual selesai")} · ${c.count}</h3>
      ${storageError ? tr("Local storage unavailable.","Penyimpanan lokal tidak tersedia.") : ""}
      ${r.rows.map(({order:o,amount,date})=>`<div class="ctd-sale">
        ${orderLink(o)}<span>${escapeHtml(o.counterparty_name)}</span><span>${date||"—"}</span>
        <strong>${formatIDR(amount)}</strong>
        ${o.order_slug ? `<button class="ctd-btn" data-edit="${escapeHtml(o.order_slug)}">${tr("Sale details","Rincian jual")}</button>`:""}
      </div>`).join("")}</section>`;
  }

  function editSale(slug) {
    const order = orders.find(o=>o.order_slug===slug && o.order_role==="seller" && isComplete(o.order_status));
    if (!order) return;
    const note = notes.get(slug);
    const total = Number(order.total);
    const editor = document.createElement("dialog");
    editor.id = "ctd-editor";
    editor.innerHTML = `<form><h3>${escapeHtml(slug)} · ${formatIDR(total)}</h3>
      <p>${tr("Optional details saved in this Chrome profile. Enter the total for each line.","Rincian opsional tersimpan di profil Chrome ini. Masukkan nilai total per baris.")}</p>
      <label>${tr("Sale date","Tanggal penjualan")} <input type="date" name="date" min="2000-01-01" max="${today()}" value="${CTDSales.dateKey(note?.date)}"></label>
      <div id="ctd-lines"></div>
      <button type="button" class="ctd-btn" id="ctd-add">+ ${tr("Card","Kartu")}</button>
      <p role="alert"></p>
      <button type="button" class="ctd-btn" id="ctd-cancel">${t().close}</button>
      <button class="ctd-btn primary">${tr("Save","Simpan")}</button></form>`;
    overlay.append(editor);
    const form = editor.querySelector("form");
    const add = ({name="",qty=1,amount=""}={}) => {
      const line = document.createElement("div");
      line.className = "ctd-line";
      line.innerHTML = `<label>${tr("Card","Kartu")}<input required maxlength="120" name="card" value="${escapeHtml(name)}"></label>
        <label>${tr("Qty","Jumlah")}<input required type="number" min="1" name="qty" value="${Number(qty)}"></label>
        <label>Total Rp<input required type="number" min="0" name="amount" value="${amount===""?"":Number(amount)}"></label>
        <button type="button" class="ctd-btn" aria-label="${tr("Remove","Hapus")}">×</button>`;
      line.querySelector("button").onclick=()=>line.remove();
      form.querySelector("#ctd-lines").append(line);
    };
    note?.items.forEach(add);
    form.querySelector("#ctd-add").onclick=()=>add();
    form.querySelector("#ctd-cancel").onclick=()=>editor.close();
    editor.onclose=()=>editor.remove();
    form.onsubmit=async event=>{
      event.preventDefault();
      const date=form.elements.date.value;
      const items=[...form.querySelectorAll(".ctd-line")].map(line=>{
        const [name,qty,amount]=line.querySelectorAll("input");
        return {name:name.value.trim(),qty:Number(qty.value),amount:Number(amount.value)};
      });
      const error=form.querySelector("[role=alert]");
      if (items.length && (items.some(item=>!item.name) || items.reduce((n,i)=>n+i.amount,0)!==total)) {
        error.textContent=tr("Name each card. Line amounts must add up to ","Isi nama kartu. Total semua baris harus sama dengan ")+formatIDR(total);
        return;
      }
      try {
        if (!date && !items.length) {
          await chrome.storage.local.remove(storageKey(slug));
          notes.delete(slug);
        } else {
          const entry={date,items,total};
          await chrome.storage.local.set({[storageKey(slug)]:entry});
          notes.set(slug,entry);
        }
        editor.close();
        render();
      } catch { error.textContent=tr("Could not save locally.","Gagal menyimpan di perangkat."); }
    };
    editor.showModal();
  }

  const body = document.getElementById("ctd-body");
  body.addEventListener("click",event=>{
    const link = event.target.closest(".ctd-order-link");
    if (link) openOrder(link.dataset.slug,link.dataset.role);
    if (event.target.dataset.save) saveSnapshot(event.target.dataset.save === "clear");
    if (event.target.dataset.edit) editSale(event.target.dataset.edit);
  });
  body.addEventListener("change",event=>{
    const key=event.target.dataset.pref;
    if (!key || !Object.hasOwn(prefs,key)) return;
    prefs[key]=event.target.value;
    render();
    body.querySelector(`[data-pref="${key}"]`)?.focus({preventScroll:true});
  });
  document.getElementById("ctd-sales").onclick=()=>{
    salesOpen=!salesOpen;
    body.scrollTop=0;
    render();
  };
  loadNotes();

  function syncStaticLabels() {
    const dict = t();
    document.getElementById("ctd-fab-label").textContent = dict.fab;
    document.getElementById("ctd-title").textContent = dict.title;
    document.getElementById("ctd-lang").textContent = lang === "en" ? "ID" : "EN";
    document.getElementById("ctd-export").textContent = dict.exportCsv;
    document.getElementById("ctd-refresh").textContent = dict.refresh;
    document.getElementById("ctd-close").textContent = dict.close;
    document.getElementById("ctd-search").placeholder = dict.searchPlaceholder;
    document.getElementById("ctd-donate").textContent = dict.donate;
    document.getElementById("ctd-donate-footer").textContent = dict.donateFooter;
    document.getElementById("ctd-donate-link").textContent = dict.donateLink;
    document.getElementById("ctd-portfolio-link").textContent = dict.portfolioLink;

    const roleSel = document.getElementById("ctd-role");
    roleSel.options[0].textContent = dict.roleSeller;
    roleSel.options[1].textContent = dict.roleBuyer;
    roleSel.options[2].textContent = dict.roleAll;

    const tabMap = {
      ongoing: dict.tabOngoing,
      potential: tr("Potential","Potensial"),
      confirmed: tr("Confirmed","Terkonfirmasi"),
      finalized: tr("Final outcomes","Status akhir"),
      action: dict.tabAction,
      offer: dict.tabOffer,
      deal: dict.tabDeal,
      shipped: dict.tabShipped,
      arrived: dict.tabArrived,
      complete: dict.tabComplete,
      closed: dict.tabClosed,
      all: dict.tabAll,
      raw: dict.tabRaw,
    };
    document.querySelectorAll(".ctd-tab").forEach((btn) => {
      btn.textContent = tabMap[btn.dataset.tab] || btn.textContent;
    });
  }

  function render() {
    const dict = t();
    syncStaticLabels();

    const scoped = getRoleScopedOrders();
    const totals = CTDSales.orderSummary(scoped);
    const actionNeeded = scoped.filter((o) => o.awaiting_me || o.unread_count > 0);
    const count = actionNeeded.length;
    fab.dataset.state = count ? "action" : totals.ongoing.count ? "ongoing" : "idle";
    document.getElementById("ctd-fab-badge").textContent = count > 99 ? "99+" : count || "";
    const status = count ? ` · ${dict.tabAction}: ${count}`
      : totals.ongoing.count ? ` · ${dict.tabOngoing}: ${totals.ongoing.count}` : "";
    fab.setAttribute("aria-label", dict.fab + status);

    const meta = document.getElementById("ctd-meta");
    if (meta) {
      meta.textContent = isLoading
        ? dict.syncing
        : lastFetched
          ? `${dict.lastSynced}: ${lastFetched.toLocaleTimeString("id-ID")} • ${scoped.length} ${dict.rows}`
          : dict.ready;
    }

    const statsEl = document.getElementById("ctd-stats");
    const card = (key,label,value,sub) => `
      <button type="button" class="ctd-stat-card" data-group="${key}" aria-pressed="${activeTab===key}">
        <span class="ctd-stat-label">${label}</span>
        <strong class="ctd-stat-val">${value}</strong>
        <span class="ctd-stat-sub">${sub}</span>
      </button>`;
    const moneyCard = (key,label,caption) => card(key,label,formatIDR(totals[key].amount),
      totals[key].count + " · " + caption);
    const rate = totals.rate === null ? "—" : totals.rate.toLocaleString(lang==="id"?"id-ID":"en-US",{maximumFractionDigits:1})+"%";
    statsEl.innerHTML = [
      moneyCard("ongoing",dict.statOngoing,tr("Potential + confirmed","Potensial + terkonfirmasi")),
      moneyCard("potential",tr("Potential","Potensial"),dict.tabOffer+" + "+dict.tabDeal),
      moneyCard("confirmed",tr("Confirmed","Terkonfirmasi"),dict.tabShipped+" + "+dict.tabArrived),
      moneyCard("complete",dict.statCompleted,tr("Complete + resolved","Selesai + resolusi")),
      card("action",dict.statAction,count,dict.statActionSub),
      card("closed",dict.statClosed,totals.closed.count,dict.statClosedSub),
      card("finalized",tr("Completion rate","Tingkat penyelesaian"),rate,
        totals.complete.count+" / "+totals.finalized.count+tr(" finalized"," status akhir"))
    ].join("");
    if (totals.invalid) statsEl.insertAdjacentHTML("beforeend",
      `<small class="ctd-invalid">${tr("Invalid amounts excluded","Nilai tidak valid diabaikan")} · ${totals.invalid}</small>`);

    const bodyEl = document.getElementById("ctd-body");
    if (!bodyEl) return;

    const errBanner = lastError
      ? `<div class="ctd-error">${escapeHtml(lastError)}</div>`
      : "";

    overlay.classList.toggle("ctd-analytics",salesOpen);
    document.getElementById("ctd-sales").textContent = salesOpen ? tr("← Orders","← Pesanan") : tr("Sales analytics","Analisis penjualan");
    if (salesOpen) {
      const expanded = [...bodyEl.querySelectorAll("details[open]")].map(el=>el.className);
      bodyEl.innerHTML = errBanner + salesView();
      bodyEl.querySelectorAll("details").forEach(el=>{ el.open = expanded.includes(el.className); });
      return;
    }

    if (activeTab === "raw") {
      const sample = rawResponse ? JSON.stringify(rawResponse, null, 2) : dict.noData;
      bodyEl.innerHTML = `${errBanner}<pre class="ctd-raw">${escapeHtml(sample)}</pre>`;
      return;
    }

    const filtered = getFilteredOrders();
    if (filtered.length === 0) {
      bodyEl.innerHTML = `${errBanner}<div class="ctd-empty">${
        isLoading ? dict.loading : dict.empty
      }</div>`;
      return;
    }

    const rowsHtml = filtered
      .map((o) => {
        const itemsHtml = (o.preview_items || [])
          .map(
            (it) => `
          <div class="ctd-thumb-wrap" title="${escapeHtml(formatItemLabel(it))}">
            <img src="${ORIGIN}${escapeHtml(it.image)}" loading="lazy" alt="" />
            <span class="ctd-cond">${escapeHtml(formatItemLabel(it))}</span>
          </div>`
          )
          .join("");
        const extraHtml =
          o.preview_extra > 0 ? `<span class="ctd-extra">+${o.preview_extra}</span>` : "";

        const deltaNum = Number(o.total_delta) || 0;
        const deltaHtml =
          deltaNum !== 0
            ? `<div class="${deltaNum < 0 ? "ctd-delta-neg" : "ctd-delta-pos"}">${
                deltaNum > 0 ? "+" : ""
              }${formatIDR(deltaNum)}</div>`
            : "";

        const rowClass =
          o.unread_count > 0 ? "ctd-unread" : o.awaiting_me ? "ctd-attention" : "";

        const counterpartyRole = o.order_role === "seller" ? "buyer" : "seller";
        const roleLabel = dict[counterpartyRole] || counterpartyRole;
        const statusLabel = dict.status[o.order_status] || o.order_status;
        const senderRoleLabel = o.last_message_sender_role
          ? dict[o.last_message_sender_role] || o.last_message_sender_role
          : "";
        const eventText = dict.event[o.last_message_type] || o.last_message_type;
        const eventLabel = [eventText, senderRoleLabel ? `(${senderRoleLabel})` : ""]
          .filter(Boolean)
          .join(" ");

        return `
      <tr class="${rowClass}">
        <td>
          <div>
            <strong>${escapeHtml(o.counterparty_name)}</strong>
            <span class="ctd-role ${escapeHtml(counterpartyRole)}">${escapeHtml(roleLabel)}</span>
          </div>
          <div>${orderLink(o)}</div>
          ${o.awaiting_me ? `<span class="ctd-await">${dict.awaitingYou}</span>` : ""}
        </td>
        <td>
          <div class="ctd-thumbs">${itemsHtml}${extraHtml}</div>
          <div class="ctd-subtext">${o.total_qty} ${o.total_qty === 1 ? dict.item : dict.items}</div>
        </td>
        <td>
          <span class="ctd-pill ${pillClass(o.order_status)}">${escapeHtml(statusLabel)}</span>
          ${formatExpiry(o.order_expires_at)}
        </td>
        <td>
          <div><strong>${formatIDR(o.total)}</strong></div>
          ${deltaHtml}
        </td>
        <td>
          <div>${escapeHtml(eventLabel || "—")}</div>
          <div class="ctd-subtext">${o.unread_count > 0 ? `${o.unread_count} ${dict.unread}` : dict.read}</div>
        </td>
        <td>${formatDate(o.last_message_at)}</td>
      </tr>`;
      })
      .join("");

    bodyEl.innerHTML = `
      ${errBanner}
      <div class="ctd-table-wrap">
        <table class="ctd-table">
          <thead>
            <tr>
              <th>${dict.colCounterparty}</th>
              <th>${dict.colCards}</th>
              <th>${dict.colStatus}</th>
              <th>${dict.colTotal}</th>
              <th>${dict.colEvent}</th>
              <th>${dict.colUpdated}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  // --- Events ---
  fab.addEventListener("click", (e) => {
    if (fab.dataset.state === "action" && (e.target.id === "ctd-fab-badge" || e.detail === 0)) {
      salesOpen = false;
      searchQuery = "";
      document.getElementById("ctd-search").value = "";
      body.scrollTop = 0;
      overlay.querySelector('[data-tab="action"]').click();
    }
    overlay.classList.add("open");
    if (!rawResponse) fetchOrders();
  });

  document.getElementById("ctd-close").addEventListener("click", () => {
    overlay.classList.remove("open");
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });

  document.getElementById("ctd-lang").addEventListener("click", () => {
    lang = lang === "en" ? "id" : "en";
    localStorage.setItem(LANG_KEY, lang);
    render();
  });

  document.getElementById("ctd-refresh").addEventListener("click", fetchOrders);
  document.getElementById("ctd-export").addEventListener("click", exportCSV);

  document.getElementById("ctd-role").addEventListener("change", (e) => {
    roleFilter = e.target.value;
    render();
  });

  document.getElementById("ctd-stats").addEventListener("click", event => {
    const button = event.target.closest("[data-group]");
    if (!button) return;
    searchQuery = "";
    document.getElementById("ctd-search").value = "";
    overlay.querySelector(`#ctd-tabs [data-tab="${button.dataset.group}"]`).click();
    overlay.querySelector(`#ctd-stats [data-group="${button.dataset.group}"]`).focus();
  });

  document.getElementById("ctd-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".ctd-tab");
    if (!btn) return;
    body.scrollTop = 0;
    activeTab = btn.dataset.tab;
    document.querySelectorAll(".ctd-tab").forEach((t) => {
      t.classList.toggle("active", t === btn);
    });
    render();
  });

  document.getElementById("ctd-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    render();
  });

  document.getElementById("ctd-donate").addEventListener("click", () => {
    window.open(DONATE_URL, "_blank", "noopener,noreferrer");
  });


  fetchOrders();
  setInterval(fetchOrders, POLL_MS);
})();
