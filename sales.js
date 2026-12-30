// Calendar arithmetic uses date-only keys. Keep zone-less Cardtell dates as displayed.
const CTDSales = (() => {
  const day = 86400000;
  const iso = ms => new Date(ms).toISOString().slice(0, 10);
  const shift = (date, n) => iso(Date.parse(date) + n * day);
  function dateKey(value) {
    const s = String(value || "");
    const key = s.slice(0, 10);
    if (!/^\d{4}-\d\d-\d\d$/.test(key) || !Number.isFinite(Date.parse(key)) ||
        iso(Date.parse(key)) !== key) return "";
    if (s.length > 10 && /(?:Z|[+-]\d\d:?\d\d)$/.test(s)) {
      const ms = Date.parse(s);
      return Number.isFinite(ms) ? iso(ms + 7 * 3600000) : "";
    }
    return key;
  }

  function period(preset, today, start, end) {
    if (preset === "all") return {};
    if (preset === "month") start = today.slice(0, 8) + "01";
    if (preset === "7" || preset === "30") start = shift(today, 1 - Number(preset));
    if (preset !== "custom") end = today;
    if (!dateKey(start) || !dateKey(end) || start > end || end > today ||
        start < "2000-01-01") return null;
    const days = 1 + (Date.parse(end) - Date.parse(start)) / day;
    return { start, end, previous: shift(start, -days), days };
  }

  function bucket(date, unit) {
    if (unit === "month") return date.slice(0, 7);
    if (unit === "week") return shift(date, -((new Date(date).getUTCDay() + 6) % 7));
    return date;
  }

  function summarize(rows) {
    let gross = 0;
    const buyers = new Map(), cards = new Map();
    let detailed = 0;
    for (const row of rows) {
      gross += row.amount;
      const name = row.buyer;
      if (name) buyers.set(name, (buyers.get(name) || 0) + row.amount);
      if (row.items.length) detailed++;
      for (const item of row.items) {
        const key = item.name.trim().toLowerCase();
        const card = cards.get(key) || { name: item.name, qty: 0, amount: 0 };
        card.qty += item.qty;
        card.amount += item.amount;
        cards.set(key, card);
      }
    }
    return { gross, count: rows.length, avg: rows.length ? gross / rows.length : 0,
      unique: buyers.size, buyers: [...buyers].sort((a,b) => b[1]-a[1]),
      cards: [...cards.values()], detailed };
  }

  function report(orders, notes, range, basis, unit) {
    const rows = [], prior = [];
    let pending = 0, open = 0, missing = 0, invalid = 0;
    for (const o of orders) {
      if (o.order_role !== "seller") continue;
      const amount = Number(o.total);
      const valid = o.total != null && String(o.total).trim() && Number.isFinite(amount) && amount >= 0;
      if (["offer","deal","shipped","arrived"].includes(o.order_status)) {
        if (valid) { pending += amount; open++; }
        else invalid++;
        continue;
      }
      if (!["complete","resolved"].includes(o.order_status)) continue;
      if (!valid) { invalid++; continue; }
      const note = notes.get(o.order_slug);
      const sale = dateKey(note?.date || o.order_completed_at || o.completed_at);
      const date = basis === "sale" ? sale : dateKey(o.last_message_at);
      if (!date) missing++;
      const row = { order:o, amount, buyer:o.counterparty_name?.trim(), date,
        items: note?.total === amount ? note.items : [] };
      if (!range.start || (date >= range.start && date <= range.end)) rows.push(row);
      else if (date >= range.previous && date < range.start) prior.push(row);
    }
    const totals = new Map();
    const dates = rows.map(r => r.date).filter(Boolean).sort();
    const first = range.start || dates[0], last = range.end || dates.at(-1);
    if (first && last) {
      // Bound the chart even for multi-year histories.
      const days = (Date.parse(last) - Date.parse(first)) / day;
      if (days > 730 || (days > 100 && unit === "day")) unit = "month";
      for (let d = first; d <= last; d = shift(d, 1)) totals.set(bucket(d,unit), 0);
    }
    for (const row of rows) if (row.date) {
      const key = bucket(row.date,unit);
      totals.set(key, totals.get(key) + row.amount);
    }
    return { rows, current:summarize(rows), before:summarize(prior), pending, open,
      missing, invalid, series:[...totals], unit };
  }
  return { dateKey, period, report };
})();
if (typeof module !== "undefined") module.exports = CTDSales;
