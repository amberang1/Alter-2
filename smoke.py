import os
import json
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread

class Handler(SimpleHTTPRequestHandler):

    def log_message(self, *a):
        pass
server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("CHROME"))
    errors = []

    def page(w=390):
        p = b.new_page(viewport=dict(width=w, height=844))
        p.on('pageerror', lambda e: (errors.append(str(e)), print(e)))
        p.set_default_timeout(2000)
        p.goto(url)
        return p

    def click(a):
        p.locator(f'[data-do="{a}"]:visible').first.click()
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'), a

    def shot(name):
        if os.environ.get("SHOTS"):
            p.screenshot(path='../'+name+'.png',full_page=True)

    p = page()
    shot('pick')
    click('goal:0')
    click('goal:1')
    p.fill('#add input','Learn to dance')
    click('details')
    click('vibe:1')
    p.fill('#ordinaryAnswer','I meet friends after work.')
    p.fill('#frictionAnswer','I ask for a minute to think.')
    shot('answers')
    click('build')
    click('line:ordinary')
    p.fill('#line','I go swimming before work.')
    click('saveLine')
    click('accept')
    assert 'swimming' in p.inner_text('main')
    assert p.locator('nav button').count()==4
    shot('today')
    click('step')
    shot('morning')
    body=p.inner_text('.prose')
    click('home')
    p.reload()
    click('step')
    assert p.inner_text('.prose')==body
    click('reset')
    click('topic:0')
    p.fill('#situation','personal situation')
    click('pull')
    shot('reset')
    assert 'minute to think' in p.inner_text('main')
    click('receipts')
    p.fill('#receipt','My private moment')
    p.locator('#log button').click()
    assert 'personal situation' not in p.evaluate('JSON.stringify(localStorage)')
    p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
    p.context.set_offline(True)
    p.reload()
    click('receipts')
    assert 'My private moment' in p.inner_text('main')
    print('onboarding, editing, offline, replay, receipts passed')
    p=page(320)
    p.evaluate("""()=>localStorage.setItem('alter-future-1', JSON.stringify({
        profile:{name:'Lee', bio:'My old text',goals:['Self-trust'],details:'My ideal day',belief:'My old belief'},
        days:[],saved:[{title:'Old saved scene',scene:'From last time'}], evidence:[{text:'Earlier moment',date:'2026-01-01'}]
    }))""")
    p.reload()
    click('identity')
    assert 'My old text' in p.inner_text('main')
    click('receipts')
    assert 'Earlier moment' in p.inner_text('main')
    click('settings')
    p.locator('dialog summary').first.click()
    assert 'Old saved scene' in p.inner_text('dialog')
    click('close')
    print('profile migration passed')
    calls=[]
    p=b.new_page(viewport={'width':1250,'height':850},service_workers='block')
    p.set_default_timeout(3000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    def mock(route):
        if route.request.url.endswith('status'):
            return route.fulfill(json={'enabled':True,'provider':'OpenRouter'})
        data=route.request.post_data_json
        calls.append(data)
        if len(calls)>3:
            return route.fulfill(status=429,json={})
        route.fulfill(json={'build':{'bio':'My bio','ordinary':'A walk','friction':'A pause'},
           'morning':{'title':'Today','body':'A new morning'},
           'reset':{'ease':'Okay','thought':'My perspective','step':'Slow down'}}[data['kind']])
    p.route('**/api/*',mock)
    p.goto(url)
    for a in ['goal:2','details','build','accept','step','home','step','receipts']:
        click(a)
    p.fill('#receipt','Private journal text')
    p.locator('#log button').click()
    click('reset')
    p.fill('#situation','A real situation')
    click('pull')
    p.get_by_text('My perspective').wait_for()
    assert len(calls)==3 and 'Private journal text' not in str(calls)
    assert calls[-1]['data']['profile']['friction']=='A pause'
    click('home')
    shot('desktop')
    click('reset')
    click('topic:1')
    click('pull')
    p.get_by_text('Guided reset').wait_for()
    assert not errors,errors
    print('server responses, quota fallback, privacy and cache passed')

