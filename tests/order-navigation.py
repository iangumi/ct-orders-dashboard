"""Run with Python Playwright and Chromium from the project root. All orders are synthetic."""
import json
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page()
    page.set_default_timeout(5500)
    page.route("https://cardtell.id/**", lambda r: r.fulfill(
        content_type="text/html", body='<body><button data-chat-fab="true">Transaksi</button></body>'))
    page.goto("https://cardtell.id/")
    page.evaluate("""() => {
      window.fetch = async () => ({ok:true,json:async()=>({conversations:[
        {order_role:"seller", order_slug:"MP-123", order_status:"complete",total:500},
        {order_role:"buyer", order_slug:"MP-456", order_status:"complete",total:250}
      ]})});
      document.querySelector("[data-chat-fab]").onclick = () => {
        const d = document.createElement("div");
        d.setAttribute("role","dialog");
        d.setAttribute("aria-label","Transaksi");
        document.body.append(d);
        let current = "buyer";
        function list() {
          d.innerHTML = '<button aria-pressed="'+(current==="buyer")+'">Beli<span>'+window.badge+'</span></button>'+
            '<button aria-pressed="'+(current==="seller")+'">Jual<span>'+window.badge+'</span><span aria-hidden="true"></span></button>'+
            '<button aria-pressed="false">Semua</button><ul></ul>';
          const [buy,sell,all] = d.querySelectorAll("button");
          buy.onclick = () => {current="buyer"; list()};
          sell.onclick = () => {current="seller"; list()};
          all.onclick = () => {
            all.setAttribute("aria-pressed","true");
            const id=current==="buyer"?"MP-456":"MP-123";
            setTimeout(()=>{
              for(const slug of [id+"4",id]) {
                const li=document.createElement("li");
                li.innerHTML='<button><span>'+slug+'</span></button>';
                li.firstChild.onclick=()=>d.textContent=slug;
                d.querySelector("ul").append(li);
              }
            },100);
          };
        }
        list();
      };
    }""")
    page.add_style_tag(path="styles.css")
    for script in json.load(open("manifest.json"))["content_scripts"][0]["js"]:
        page.add_script_tag(path=script)
    for role, badge, slug in [("seller","!","MP-123"), ("buyer","!","MP-456"),
                              ("seller","","MP-123"), ("buyer","2","MP-456")]:
        page.evaluate("badge => window.badge=badge", badge)
        page.locator("#ctd-fab").click()
        page.locator("#ctd-role").select_option(role)
        page.locator('[data-tab="complete"]').click()
        page.locator(".ctd-order-link").click()
        page.locator("#ctd-overlay").wait_for(state="hidden")
        assert page.locator("[role=dialog]").inner_text() == slug
        page.locator("[role=dialog]").evaluate("d => d.remove()")
        print("PASS", role, badge or "no alert")
    browser.close()
