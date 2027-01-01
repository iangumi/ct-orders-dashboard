"""Run with Python Playwright and Chromium from the project root."""
import json
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page()
    page.set_default_timeout(3500)
    page.route("https://cardtell.id/**", lambda r: r.fulfill(
        content_type="text/html", body='<body style="background:#101827"></body>'))
    page.goto("https://cardtell.id/")
    page.evaluate("""() => {
      const conversations = ['offer','deal','shipped','arrived','complete','resolved','expired','canceled','shipped']
        .map((status,i)=>({id:i,order_status:status,order_role:i===8?'buyer':'seller',
          order_slug:'TEST-'+i,total:(i+1)*100000,unread_count:i===1?1:0}));
      window.fetch = async()=>({ok:true,json:async()=>({conversations})});
      window.chrome ??= {};
      chrome.storage = {local:{
        get:async()=>({'ctd.snapshots':[{date:'2020-01-01',gross:1,count:1,pending:100}]}),
        set:async value=>window.saved=value
      }};
    }""")
    page.add_style_tag(path="styles.css")
    for script in json.load(open("manifest.json"))["content_scripts"][0]["js"]:
        page.add_script_tag(path=script)
    find = page.locator
    find("#ctd-fab").click()
    assert find(".ctd-tab.active").get_attribute("data-tab") == "ongoing"
    for key, ids in {"ongoing":[0,1,2,3],"potential":[0,1],"confirmed":[2,3],
                     "complete":[4,5],"closed":[6,7],"action":[1],"finalized":[4,5,6,7]}.items():
        find("#ctd-search").fill("absent")
        find(f'[data-group="{key}"]').click()
        assert find(".ctd-tab.active").get_attribute("data-tab") == key
        assert find(".ctd-order-link").evaluate_all("els=>els.map(e=>e.dataset.slug)") == [f"TEST-{i}" for i in ids]
        with page.expect_download() as download:
            find("#ctd-export").click()
        csv = download.value.path().read_text()
        assert [i for i in range(9) if f"TEST-{i}" in csv] == ids
    find("#ctd-role").select_option("buyer")
    assert "900.000" in find('[data-group="confirmed"]').inner_text()
    find("#ctd-lang").click()
    find("#ctd-sales").click()
    assert "700.000" in find(".ctd-finance").inner_text()
    find(".ctd-breakdown summary").click()
    assert "300.000" in find(".ctd-breakdown").inner_text()
    find(".ctd-history summary").click()
    assert "Tanpa rincian lama" in find(".ctd-history").inner_text()
    find("[data-save=today]").click()
    snap = page.evaluate("window.saved['ctd.snapshots'][0]")
    assert (snap["pending"],snap["potential"],snap["confirmed"]) == (1000000,300000,700000)
    print("PASS: summary filters, CSV, buyer, seller analytics, legacy and split snapshots")
    browser.close()
