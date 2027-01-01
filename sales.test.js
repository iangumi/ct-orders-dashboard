const { test } = require("node:test");
const assert = require("node:assert/strict");
const { period, dateKey, report } = require("./sales.js");

const order = { order_role:"seller", order_status:"complete", order_slug:"MP-A",
  total:100, counterparty_name:"A", last_message_at:"2026-12-01 10:30:11.123456" };
const month = period("month","2026-12-30");
const run = (rows, range=month, basis="activity", notes=new Map(), unit="day") =>
  report(rows,notes,range,basis,unit);

test("validate calendar dates and convert explicit offsets to WIB",()=>{
  assert.equal(dateKey("2026-12-31T18:00:00Z"),"2027-01-01");
  assert.equal(dateKey(order.last_message_at),"2026-12-01");
  assert.equal(dateKey("2026-02-29"),"");
  assert.equal(period("custom","2026-12-30","2026-12-30","2026-12-01"),null);
  assert.equal(period("7","2024-03-01").start,"2024-02-24");
});

test("equal previous window, inclusive bounds, missing days and seller scope",()=>{
  const r = run([order, {...order,order_status:"resolved",total:200,last_message_at:"2026-12-30"},
    {...order,last_message_at:"2026-11-01"}, {...order,last_message_at:"2026-10-31"},
    {...order,order_role:"buyer"}, {...order,order_status:"expired"},
    {...order,order_status:"offer"}, {...order,total:null}]);
  assert.equal(r.current.count,2);
  assert.equal(r.current.gross,300);
  assert.equal(r.current.avg,150);
  assert.equal(r.current.unique,1);
  assert.equal(r.before.gross,100);
  assert.equal(r.invalid,1);
  assert.equal(r.pending,100);
  assert.equal(r.series.length,30);
  assert.deepEqual(r.series[1],["2026-12-02",0]);
});

test("undated sales remain in overall totals but never borrow message dates",()=>{
  assert.equal(run([order],month,"sale").current.count,0);
  const all = run([order],{},"sale");
  assert.equal(all.current.gross,100);
  assert.equal(all.missing,1);
  assert.deepEqual(all.series,[]);
});

test("local sale dates and item rankings respect order value changes",()=>{
  const notes = new Map([["MP-A",{date:"2026-12-20",total:100,
    items:[{name:"Card A",qty:2,amount:100}]}]]);
  const r = run([order],month,"sale",notes,"week");
  assert.deepEqual(r.series.find(([,v])=>v>0),["2026-12-14",100]);
  assert.equal(r.current.cards[0].qty,2);
  assert.equal(run([{...order,total:110}],month,"sale",notes).current.cards.length,0);
});

test("ongoing splits exactly, independent of the historical sales window", () => {
  const orders = ["offer","deal","shipped","arrived","complete","resolved","expired","canceled"]
    .map((order_status,i)=>({...order,order_status,total:String(100*(i+1))}));
  const r = run([...orders,{...order,order_role:"buyer",order_status:"shipped"}],
    period("7","2026-12-30"));
  assert.equal(r.current.gross,0);
  assert.equal(r.summary.potential.amount,300);
  assert.equal(r.summary.confirmed.amount,700);
  assert.equal(r.summary.ongoing.amount,1000);
  assert.equal(r.summary.ongoing.count,4);
  assert.equal(r.summary.confirmed.count,2);
  assert.equal(r.summary.complete.amount,1100);
  assert.equal(r.summary.projected,1800);
  assert.equal(r.summary.rate,50);
  assert.equal(r.summary.finalized.count,4);
});

test("unsettled and unknown statuses never inflate expected value or completion rate",()=>{
  const summary=run([{...order,order_status:"deal"},{...order,order_status:"unknown"},
    {...order,order_status:"shipped",total:null}]).summary;
  assert.equal(summary.confirmed.count,1);
  assert.equal(summary.confirmed.amount,0);
  assert.equal(summary.invalid,1);
  assert.equal(summary.rate,null);
  assert.equal(summary.projected,0);
});
