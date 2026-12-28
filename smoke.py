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
    b = pw.chromium.launch()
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
    p = page()
    for i in range(5):
        click('goal:' + str(i))
    p.fill('#add input', 'Animal sanctuary')
    click('details')
    p.fill('#name', 'Amy')
    p.fill('#details', 'A quiet life with two cats.')
    click('build')
    click('accept')
    click('step')
    click('pick:1')
    click('save')
    p.reload()
    click('step')
    assert p.locator('[data-do=again]').count()
    click('again')
    click('pick:0')
    click('home')
    click('reset')
    click('topic:2')
    click('practice')
    click('revise')
    click('home')
    click('respond')
    click('topic:1')
    p.fill('#situation', 'Test private')
    click('practice')
    click('journal')
    p.fill('#entry', 'I did it')
    click('entry')
    click('saved')
    click('read:0')
    click('explore')
    click('focus:1')
    click('pick:1')
    click('explore')
    click('thought')
    click('identity')
    p.locator('summary').first.click()
    p.fill('#bio', 'My own draft')
    click('apply')
    assert 'My own draft' in p.locator('main').inner_text()
    click('edit')
    click('details')
    click('build')
    click('accept')
    assert not p.evaluate('JSON.stringify(localStorage).includes("Test private")')
    p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
    p.context.set_offline(True)
    p.reload()
    click('step')
    p.goto(url + 'classic.html')
    assert p.locator('main').inner_text()
    print('offline and classic passed')
    p = page(1300)
    for a in ['goal:1', 'goal:5', 'details', 'settings']:
        click(a)
    p.fill('#key', 'fake-test-key')
    click('connect')
    calls = []

    def mock(r):
        if r.request.method == 'GET':
            return r.fulfill(json={'models': [{'name': 'models/gemini-3.0-flash', 'supportedGenerationMethods': ['generateContent']}]})
        data = r.request.post_data_json
        calls.append(data)
        if len(calls) == 5:
            return r.fulfill(status=429, json={})
        obj = {k: 'Test ' + k for k in data['generationConfig']['responseSchema']['required']}
        r.fulfill(json={'candidates': [{'content': {'parts': [{'text': json.dumps(obj)}]}}]})
    p.route('https://generativelanguage.googleapis.com/**', mock)
    for a in ['build', 'accept', 'step', 'pick:1', 'home', 'respond', 'topic:1', 'practice', 'home', 'reset', 'topic:0', 'practice', 'home', 'explore', 'focus:0', 'local']:
        click(a)
    assert 'Test two' in str(calls[-1])
    assert not p.evaluate('JSON.stringify(localStorage).includes("fake-test-key")')
    print('mock tests passed', len(calls))
    assert not errors, errors
    p = page(320)
    p.clock.install(time='2026-12-28T01:00:00Z')
    click('goal:0')
    click('details')
    click('build')
    click('accept')
    seen = set()
    for _ in range(6):
        click('step')
        title = p.locator('h1').inner_text()
        assert title not in seen, title
        seen.add(title)
        click('pick:1')
        click('home')
        click('step')
        assert p.locator('h1').inner_text() == title
        assert p.locator('[data-do=again]').count()
        click('home')
        p.clock.fast_forward('24:00:00')
    print('six different days', seen)
    assert not errors, errors

    # Simulated OpenAI-compatible responses. No user key or paid request.
    p = page(360)
    click('goal:0')
    click('details')
    routed = []
    def chat(route):
        req = route.request
        if req.method == 'GET':
            assert not req.headers.get('authorization')
            return route.fulfill(json={'data': [{'id':'org/choice:free'}]})
        data = req.post_data_json
        assert data['model'] == 'org/choice:free'
        prompt = data['messages'][1]['content']
        fields = prompt.split('Required keys ')[1].splitlines()[0].split(', ')
        routed.append((req.url,req.headers['authorization']))
        result = json.dumps({field:'Example '+field for field in fields})
        route.fulfill(json={'choices':[{'message':{'content':'```json\n'+result+'\n```'}}]})
    for host in ['openrouter.ai','api.nano-gpt.com','ai.example.org']:
        p.route('https://'+host+'/**',chat)
    for idx,(provider,base) in enumerate([('openrouter','https://openrouter.ai/api/v1'),('nano','https://api.nano-gpt.com/api/v1'),('custom','https://ai.example.org/v1')]):
        click('settings')
        p.select_option('#provider',provider)
        if provider == 'custom':
            p.fill('#base','http://ai.example.org/v1')
            click('connect')
            assert 'HTTPS' in p.inner_text('#help')
            p.fill('#base',base+'/chat/completions')
            p.once('dialog',lambda d:d.accept())
        else:
            click('models')
            p.locator('#models option').first.wait_for(state='attached')
        p.fill('#model','org/choice:free')
        click('connect')
        assert p.locator('dialog').is_visible()
        assert 'key for this provider' in p.inner_text('#help')
        token='mock-only-'+provider
        p.fill('#key',token)
        click('connect')
        if idx==0:
            click('build')
            click('accept')
        else:
            click('explore')
            click('focus:0')
            click('pick:0')
        assert routed[-1]==(base+'/chat/completions','Bearer '+token)
        assert 'mock-only' not in p.evaluate('JSON.stringify(localStorage)')
    click('settings')
    click('disconnect')
    click('home')
    assert 'Guided mode' in p.locator('main').inner_text()
    assert len(routed)==3
    assert not errors,errors
    print('provider switching, model selection, custom endpoint and key isolation passed')

