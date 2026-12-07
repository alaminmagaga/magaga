"""End-to-end checks for filters, navigation, lightbox, citation copy, contact form,
mobile menu, 404 and reduced motion.

Run against a served build:  npx serve dist -l 3000  then  BASE=http://localhost:3000 python3 tests/e2e/functional.py
Requires: pip install playwright && playwright install chromium
"""
import asyncio, json
from playwright.async_api import async_playwright

import os
BASE = os.environ.get('BASE', 'http://localhost:3000')
CHROME = os.environ.get('CHROME_PATH')  # optional: path to a Chrome/Chromium binary
results = []
def check(name, cond, info=''):
    results.append((name, bool(cond), info))

async def visible_count(pg, sel):
    return await pg.evaluate(f"Array.from(document.querySelectorAll('{sel}')).filter(e=>!e.hidden && e.offsetParent!==null).length")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME) if CHROME else await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 1440, 'height': 900}, permissions=['clipboard-read', 'clipboard-write'])
        pg = await ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(str(e)))

        # Research filtering + search + URL preselect
        await pg.goto(BASE + '/research/')
        total = await visible_count(pg, '[data-filter-item]')
        await pg.click('button[data-filter="Climate"]')
        climate = await visible_count(pg, '[data-filter-item]')
        pressed = await pg.get_attribute('button[data-filter="Climate"]', 'aria-pressed')
        check('Research: Climate filter narrows list', 0 < climate < total, f'{climate}/{total}, aria-pressed={pressed}')
        await pg.click('button[data-filter="all"]')
        await pg.fill('[data-search-input]', 'cholera')
        check('Research: search finds cholera study', await visible_count(pg, '[data-filter-item]') == 1)
        await pg.fill('[data-search-input]', 'zzzz-nothing')
        check('Research: empty state shown', await pg.is_visible('[data-filter-empty]'))
        await pg.goto(BASE + '/research/?category=Public%20Health')
        ph = await visible_count(pg, '[data-filter-item]')
        check('Research: ?category= preselects filter', ph == 3 and await pg.get_attribute('button[data-filter="Public Health"]', 'aria-pressed') == 'true', f'{ph} shown')

        # Projects filter (earlier work group hides when empty)
        await pg.goto(BASE + '/projects/')
        await pg.click('button[data-filter="Mining"]')
        n = await visible_count(pg, '[data-filter-item]')
        groups = await pg.evaluate("Array.from(document.querySelectorAll('.group')).filter(g=>getComputedStyle(g).display!=='none').length")
        check('Projects: Mining filter shows VeriOre only, earlier group hidden', n == 1 and groups == 1, f'{n} items, {groups} groups')

        # Desktop dropdown with keyboard
        await pg.goto(BASE + '/')
        await pg.click('[data-dropdown-btn]')
        check('Nav: More dropdown opens on click', await pg.is_visible('#more-menu a'))
        await pg.keyboard.press('Escape')
        await pg.wait_for_timeout(300)
        check('Nav: Escape closes dropdown', await pg.get_attribute('[data-dropdown-btn]', 'aria-expanded') == 'false')
        await pg.focus('[data-dropdown-btn]')
        await pg.keyboard.press('ArrowDown')
        focused = await pg.evaluate("document.activeElement.textContent.trim()")
        check('Nav: ArrowDown focuses first menu item', focused.startswith('Skills'), focused)
        await pg.keyboard.press('ArrowDown')
        focused2 = await pg.evaluate("document.activeElement.textContent.trim()")
        check('Nav: ArrowDown moves to next item', focused2.startswith('Speaking'), focused2)
        await pg.keyboard.press('Escape')

        # Active nav state
        await pg.goto(BASE + '/research/predicting-chronic-malnutrition-nigeria/')
        cur = await pg.evaluate("Array.from(document.querySelectorAll('.nav__link[aria-current=page]')).map(a=>a.textContent.trim())")
        check('Nav: Research marked current on detail page', cur == ['Research'], str(cur))

        # Back to top
        await pg.goto(BASE + '/')
        await pg.evaluate('window.scrollTo(0, 3000)')
        await pg.wait_for_timeout(400)
        check('Back-to-top appears after scrolling', await pg.evaluate("document.querySelector('[data-to-top]').classList.contains('is-visible')"))
        await pg.click('[data-to-top]')
        await pg.wait_for_timeout(1200)
        check('Back-to-top scrolls to top', await pg.evaluate('window.scrollY') < 50)

        # Lightbox
        await pg.goto(BASE + '/teaching/')
        await pg.click('[data-gallery="biomass-briquette-training"] [data-full] >> nth=0')
        await pg.wait_for_timeout(300)
        open_ = await pg.evaluate("document.querySelector('[data-lightbox=\"biomass-briquette-training\"]').open")
        await pg.keyboard.press('ArrowRight')
        cap = await pg.text_content('[data-lightbox="biomass-briquette-training"] [data-lb-caption]')
        await pg.keyboard.press('Escape')
        closed = not await pg.evaluate("document.querySelector('[data-lightbox=\"biomass-briquette-training\"]').open")
        check('Lightbox opens, navigates and closes', open_ and closed and len(cap) > 5, cap)

        # Copy citation
        await pg.goto(BASE + '/research/reservoir-water-level-forecasting/')
        await pg.click('[data-copy="citation-text"]')
        await pg.wait_for_timeout(200)
        clip = await pg.evaluate('navigator.clipboard.readText()')
        check('Copy citation writes to clipboard', clip.startswith('Magaga, A. M.'), clip[:40])

        # Contact form: validation, prefill, mocked success, failure fallback
        await pg.goto(BASE + '/contact/?subject=Speaking%20invitation')
        check('Contact: subject prefilled from URL', await pg.input_value('#f-subject') == 'Speaking invitation')
        await pg.fill('#f-subject', '')
        await pg.click('[data-submit]')
        errs = await pg.evaluate("Array.from(document.querySelectorAll('[data-error-for]')).filter(e=>e.textContent).map(e=>e.dataset.errorFor)")
        check('Contact: empty submit shows field errors', set(['name', 'email', 'subject', 'message']) <= set(errs), str(errs))
        check('Contact: focus moves to first invalid field', await pg.evaluate("document.activeElement.id") == 'f-name')
        posted = {}
        async def ok_route(route):
            posted['body'] = route.request.post_data
            await route.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True}))
        await pg.route('**/.netlify/functions/contact', ok_route)
        await pg.fill('#f-name', 'Test Person')
        await pg.fill('#f-email', 'test@example.org')
        await pg.fill('#f-subject', 'Research collaboration')
        await pg.fill('#f-message', 'Hello, I would like to discuss a research collaboration on climate data.')
        await pg.wait_for_timeout(3100)  # honour the minimum fill time
        await pg.click('[data-submit]')
        await pg.wait_for_selector('.status--success', timeout=4000)
        body = json.loads(posted['body'])
        check('Contact: valid submit posts JSON and shows success', body['email'] == 'test@example.org' and 'started_at' in body and body.get('form-name') == 'contact')
        check('Contact: form resets after success', await pg.input_value('#f-name') == '')
        await pg.unroute('**/.netlify/functions/contact')
        async def err_route(route):
            await route.fulfill(status=422, content_type='application/json', body=json.dumps({'ok': False, 'errors': {'email': 'Please enter a valid email address.'}}))
        await pg.route('**/.netlify/functions/contact', err_route)
        await pg.fill('#f-name', 'Test Person'); await pg.fill('#f-email', 'test@example.org'); await pg.fill('#f-subject', 'Hello there'); await pg.fill('#f-message', 'Another message long enough to pass validation.')
        await pg.click('[data-submit]')
        await pg.wait_for_selector('.status--error', timeout=4000)
        check('Contact: server-side field errors are displayed', 'valid email' in (await pg.text_content('[data-error-for="email"]')))
        await pg.unroute('**/.netlify/functions/contact')

        # Mobile menu
        m = await ctx.new_page()
        await m.set_viewport_size({'width': 390, 'height': 844})
        await m.goto(BASE + '/')
        await m.click('[data-menu-btn]')
        vis = await m.is_visible('#mobile-menu')
        close_icon = await m.is_visible('.menu-btn__close')
        await m.keyboard.press('Escape')
        hidden_after = await m.evaluate("document.getElementById('mobile-menu').hidden")
        check('Mobile menu opens (X icon shown) and Escape closes it', vis and close_icon and hidden_after)
        open_icon_only = await m.evaluate("getComputedStyle(document.querySelector('.menu-btn__close')).display") == 'none'
        check('Mobile menu shows only the hamburger icon when closed', open_icon_only)

        # 404
        r = await pg.goto(BASE + '/does-not-exist/')
        check('Unknown URL serves custom 404 page', r.status == 404 and 'wandered off the map' in await pg.content())

        # Reduced motion: reveal content visible immediately
        rm = await b.new_context(reduced_motion='reduce', viewport={'width': 1440, 'height': 900})
        rp = await rm.new_page()
        await rp.goto(BASE + '/')
        op = await rp.evaluate("getComputedStyle(document.querySelector('.highlights')).opacity")
        anim = await rp.evaluate("getComputedStyle(document.querySelector('.anim-sway')).animationName")
        check('Reduced motion: content visible and illustration animation off', op == '1' and anim == 'none', f'opacity={op} anim={anim}')

        check('No JavaScript errors on tested pages', not errors, '; '.join(errors))
        await b.close()

    for name, ok, info in results:
        print(('PASS' if ok else 'FAIL'), name, ('— ' + info) if info and not ok else '')
    print(f"\n{sum(ok for _, ok, _ in results)}/{len(results)} passed")

asyncio.run(main())
