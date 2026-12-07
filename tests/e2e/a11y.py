"""WCAG 2.2 AA + best-practice scan of every page with axe-core, at desktop and mobile widths.
Usage: python3 tests/e2e/a11y.py http://localhost:3000
"""
import asyncio, json, sys
from playwright.async_api import async_playwright
import os
AXE = os.environ.get('AXE_PATH', 'node_modules/axe-core/axe.min.js')  # npm i -D axe-core
axe = open(AXE).read()
CHROME = os.environ.get('CHROME_PATH')
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:3000'
pages = ['/','/about/','/research/','/research/predicting-chronic-malnutrition-nigeria/','/research/reservoir-water-level-forecasting/','/projects/','/projects/veriore/','/projects/dtech/','/experience/','/skills/','/speaking/','/teaching/','/awards/','/blog/','/blog/post-template/','/resources/','/contact/','/contact/thanks/','/404.html']
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME) if CHROME else await p.chromium.launch()
        total=0
        for w in [1440, 390]:
            pg = await b.new_page(viewport={'width':w,'height':900})
            for u in pages:
                r = await pg.goto(''+BASE+u, wait_until='networkidle')
                if r.status==404 and u!='/404.html':
                    print('SKIP (not built)', u); continue
                await pg.add_style_tag(content='.reveal{opacity:1!important;transform:none!important;transition:none!important}')
                await pg.add_script_tag(content=axe)
                res = await pg.evaluate("async () => (await axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(v=>({id:v.id,impact:v.impact,help:v.help,n:v.nodes.length,targets:v.nodes.slice(0,3).map(n=>n.target.join(' '))}))")
                if res:
                    total+=len(res)
                    print(w, u)
                    for v in res: print('   ', v['impact'], v['id'], '-', v['help'], 'x', v['n'], v['targets'])
            await pg.close()
        print('TOTAL violation groups:', total)
        await b.close()
asyncio.run(main())
