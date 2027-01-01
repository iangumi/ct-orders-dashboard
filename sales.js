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

  const potential = ["offer", "deal"];
  const confirmed = ["shipped", "arrived"];
  const complete = ["complete", "resolved"];
  const closed = ["canceled", "expired"];
  const groups = {
    potential, confirmed, complete, closed,
    ongoing: [...potential, ...confirmed],
    finalized: [...complete, ...closed],
    offer: ["offer"], deal: ["deal"], shipped: ["shipped"], arrived: ["arrived"]
  };
  function matches(group, status) {
    return groups[group].includes(String(status || "").toLowerCase());
  }
  function validTotal(value) {
    return value != null && String(value).trim() !== "" &&
      Number.isFinite(Number(value)) && Number(value) >= 0;
  }
  function orderSummary(orders) {
    const result = { invalid: 0 };
    for (const key of Object.keys(groups)) result[key] = {count:0, amount:0};
    for (const order of orders) {
      const valid = validTotal(order.total);
      if (!valid && (matches("ongoing", order.order_status) || matches("complete", order.order_status))) {
        result.invalid++;
      }
      for (const key of Object.keys(groups)) {
        if (!matches(key, order.order_status)) continue;
        result[key].count++;
        if (valid) result[key].amount += Number(order.total);
      }
    }
    result.rate = result.finalized.count ? 100 * result.complete.count / result.finalized.count : null;
    result.projected = result.complete.amount + result.confirmed.amount;
    return result;
  }

  function report(orders, notes, range, basis, unit) {
    const rows = [], prior = [];
    const sellers = orders.filter(o => o.order_role === "seller");
    const summary = orderSummary(sellers);
    let missing = 0;
    for (const o of sellers) {
      if (!matches("complete", o.order_status) || !validTotal(o.total)) continue;
      const amount = Number(o.total);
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
    return { rows, current:summarize(rows), before:summarize(prior), summary, pending:summary.ongoing.amount, open:summary.ongoing.count,
      missing, invalid:summary.invalid, series:[...totals], unit };
  }
  return { dateKey, period, report, orderSummary, matches };
})();
if (typeof module !== "undefined") module.exports = CTDSales;
