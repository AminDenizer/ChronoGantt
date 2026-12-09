import sys
from playwright.sync_api import sync_playwright

base_url = sys.argv[1] if len(sys.argv) > 1 else "http://localhost/api"
app_id = sys.argv[2] if len(sys.argv) > 2 else "myganttproject-471e7"

with sync_playwright() as p:
    browser = p.chromium.launch(
        channel="chrome",
        headless=False,
        args=["--disable-extensions", "--no-first-run", "--no-default-browser-check"]
    )
    page = browser.new_page()
    page.goto(f"{base_url}/api-docs/", wait_until="domcontentloaded")

    # Expand GET /users/{appId}
    op = page.locator("#operations-Users-get_users__appId_ .opblock-summary-control")
    op.wait_for(state="visible", timeout=15000)
    op.click()

    # Click "Try it out"
    try_btn = page.locator("#operations-Users-get_users__appId_ button.try-out__btn")
    try_btn.wait_for(state="visible", timeout=10000)
    try_btn.click()

    # Fill appId and click Execute
    app_input = page.locator("#operations-Users-get_users__appId_ input[placeholder='appId']")
    app_input.fill(app_id)

    exec_btn = page.locator("#operations-Users-get_users__appId_ button.execute")
    exec_btn.click()

    # Wait for live response, pause briefly, then smooth-scroll to Server response
    resp_table = page.locator("#operations-Users-get_users__appId_ .live-responses-table").first
    resp_table.wait_for(state="visible", timeout=15000)
    page.wait_for_timeout(500)
    resp_table.evaluate("el => el.scrollIntoView({ behavior: 'smooth', block: 'start' })")
    input("\n[Swagger Demo] Chrome is open with the live response. Press Enter here to close Chrome...")
    browser.close()
