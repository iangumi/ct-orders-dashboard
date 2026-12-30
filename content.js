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

  const isOngoing = (status) =>
    ["offer", "deal", "shipped", "arrived"].includes(String(status || "").toLowerCase());

  const isComplete = (status) =>
    ["complete", "resolved"].includes(String(status || "").toLowerCase());

  const isClosed = (status) =>
    ["canceled", "expired"].includes(String(status || "").toLowerCase());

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
      if (activeTab === "ongoing" && !isOngoing(o.order_status)) return false;
      if (activeTab === "action" && !(o.awaiting_me || o.unread_count > 0)) return false;
      if (activeTab === "offer" && o.order_status !== "offer") return false;
      if (activeTab === "deal" && o.order_status !== "deal") return false;
      if (activeTab === "shipped" && o.order_status !== "shipped") return false;
      if (activeTab === "arrived" && o.order_status !== "arrived") return false;
      if (activeTab === "complete" && !isComplete(o.order_status)) return false;
      if (activeTab === "closed" && !isClosed(o.order_status)) return false;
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
            <button class="ctd-tab" data-tab="action">${t().tabAction}</button>
            <button class="ctd-tab" data-tab="offer">${t().tabOffer}</button>
            <button class="ctd-tab" data-tab="deal">${t().tabDeal}</button>
            <button class="ctd-tab" data-tab="shipped">${t().tabShipped}</button>
            <button class="ctd-tab" data-tab="arrived">${t().tabArrived}</button>
            <button class="ctd-tab" data-tab="complete">${t().tabComplete}</button>
            <button class="ctd-tab" data-tab="closed">${t().tabClosed}</button>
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
    const ongoing = scoped.filter((o) => isOngoing(o.order_status));
    const completed = scoped.filter((o) => isComplete(o.order_status));
    const actionNeeded = scoped.filter((o) => o.awaiting_me || o.unread_count > 0);
    const ongoingValue = ongoing.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const completedValue = completed.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

    const count = actionNeeded.length;
    fab.dataset.state = count ? "action" : ongoing.length ? "ongoing" : "idle";
    document.getElementById("ctd-fab-badge").textContent = count > 99 ? "99+" : count || "";
    const status = count ? ` · ${dict.tabAction}: ${count}`
      : ongoing.length ? ` · ${dict.tabOngoing}: ${ongoing.length}` : "";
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
    if (statsEl) {
      statsEl.innerHTML = `
        <div class="ctd-stat-card">
          <div class="ctd-stat-label">${dict.statOngoing}</div>
          <div class="ctd-stat-val">${ongoing.length}</div>
          <div class="ctd-stat-sub">${formatIDR(ongoingValue)}</div>
        </div>
        <div class="ctd-stat-card">
          <div class="ctd-stat-label">${dict.statAction}</div>
          <div class="ctd-stat-val">${actionNeeded.length}</div>
          <div class="ctd-stat-sub">${dict.statActionSub}</div>
        </div>
        <div class="ctd-stat-card">
          <div class="ctd-stat-label">${dict.statInTransit}</div>
          <div class="ctd-stat-val">${scoped.filter((o) => ["shipped", "arrived"].includes(o.order_status)).length}</div>
          <div class="ctd-stat-sub">${dict.statInTransitSub}</div>
        </div>
        <div class="ctd-stat-card">
          <div class="ctd-stat-label">${dict.statCompleted}</div>
          <div class="ctd-stat-val">${completed.length}</div>
          <div class="ctd-stat-sub">${formatIDR(completedValue)}</div>
        </div>
        <div class="ctd-stat-card">
          <div class="ctd-stat-label">${dict.statClosed}</div>
          <div class="ctd-stat-val">${scoped.filter((o) => isClosed(o.order_status)).length}</div>
          <div class="ctd-stat-sub">${dict.statClosedSub}</div>
        </div>
      `;
    }

    const bodyEl = document.getElementById("ctd-body");
    if (!bodyEl) return;

    const errBanner = lastError
      ? `<div class="ctd-error">${escapeHtml(lastError)}</div>`
      : "";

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
          <div class="ctd-subtext">${escapeHtml(o.order_slug)}</div>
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
  fab.addEventListener("click", () => {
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

  document.getElementById("ctd-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".ctd-tab");
    if (!btn) return;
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
