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
    p.get_by_role('button',name='Charisma',exact=True).click()
    p.get_by_role('button',name='Financial freedom',exact=True).click()
    p.fill('#add input','Learn to dance')
    click('details')
    p.get_by_text('Introverted',exact=True).click()
    p.get_by_text('Witty',exact=True).click()
    p.fill('#nickname','Alex')
    p.fill('#details','I meet friends after work.')
    click('more:growth')
    p.get_by_text('Assertive',exact=True).click()
    shot('answers')
    click('build')
    shot('guidedPortrait')
    click('line:ordinary')
    p.fill('#line','I go swimming before work.')
    click('saveLine')
    click('accept')
    assert 'swimming' in p.inner_text('main')
    assert p.locator('nav button').count()==4
    shot('today')
    click('step')
    shot('ritual')
    click('skip')
    shot('embody')
    body=p.inner_text('.prose')
    click('home')
    p.reload()
    click('step')
    click('skip')
    assert p.inner_text('.prose')==body
    click('reset')
    click('topic:0')
    p.fill('#situation','personal situation')
    click('pull')
    shot('reset')
    assert 'conversation' in p.inner_text('main')
    click('receipts')
    p.fill('#receipt','My private moment')
    p.locator('#log button').click()
    assert 'personal situation' not in p.evaluate('JSON.stringify(localStorage)')
    click('settings')
    with p.expect_download() as download:
        click('exportIdentity')
    exported=download.value.path().read_bytes()
    assert b'My private moment' not in exported
    assert json.loads(exported)['profile']['ordinary']=='I go swimming before work.'
    click('close')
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
        route.fulfill(json={'build':{'bio':'My bio','ordinary':'A walk','friction':'A pause','release':'No rush'},
           'embody':{'title':'Today','body':'A new morning'},
           'reset':{'ease':'Okay','thought':'My perspective','step':'Slow down'}}[data['kind']])
    p.route('**/api/*',mock)
    p.goto(url)
    for a in ['goal','details','nature','growth','build','accept','step','skip','home','step','skip','receipts']:
        click(a)
    p.fill('#receipt','Private journal text')
    p.locator('#log button').click()
    click('reset')
    p.fill('#situation','A real situation')
    click('pull')
    p.get_by_text('My perspective').wait_for()
    assert len(calls)==3 and 'Private journal text' not in str(calls)
    assert calls[-1]['data']['profile']['friction']=='A pause'
    assert calls[1]['data']['profile']['nature']==['Introverted']
    assert calls[1]['data']['profile']['growth']==['Quietly confident']
    click('home')
    shot('desktop')
    click('reset')
    click('topic:1')
    click('pull')
    p.get_by_text('Guided reset').wait_for()
    assert not errors,errors
    print('server responses, quota fallback, privacy and cache passed')

    p=b.new_page(viewport={'width':360,'height':740},service_workers='block')
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(4000)
    p.add_init_script("""window.LanguageModel={availability:async()=> 'available',
        create:async opts=>({prompt:async (text,options)=>{
            window.record=JSON.parse(text);
            return JSON.stringify(options.responseConstraint.required.includes('body')?
              {title:'Dinner',body:'My evening scene'}:
              {bio:'On device result',ordinary:'My day',friction:'I am okay',release:'It can wait'});
            },destroy(){}})}""")
    p.clock.install()
    p.goto(url)
    for a in ['goal','details','nature','growth','build']:
        click(a)
    p.get_by_text('On device result',exact=True).wait_for()
    assert p.evaluate('record.nature[0]')=='Introverted'
    assert p.evaluate('record.growth[0]')=='Quietly confident'
    click('accept')
    click('step')
    p.clock.fast_forward(7200)
    assert 'Look up' in p.inner_text('#cue')
    p.clock.fast_forward(5000)
    p.get_by_text('My evening scene',exact=True).wait_for()
    assert not errors,errors
    print('simulated on-device model, personalised cues and timed transition passed')

    p=b.new_page(viewport={'width':375,'height':812},service_workers='block')
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(4000)
    requests=[]
    def retry(route):
        if route.request.url.endswith('status'):
            return route.fulfill(json={'enabled':True,'provider':'OpenRouter'})
        requests.append(route.request.post_data_json)
        if len(requests)==1:
            return route.fulfill(status=502,json={'reason':'account'})
        route.fulfill(json={'bio':'A different version','ordinary':'Everyday','friction':'Fine','release':'No rush'})
    p.route('**/api/*',retry)
    p.goto(url)
    click('settings')
    with p.expect_file_chooser() as picked:
        click('importIdentity')
    picked.value.set_files({'name':'Alter-identity.json','mimeType':'application/json','buffer':exported})
    click('accept')
    click('identity')
    click('rewrite')
    p.get_by_text('The AI service couldn’t authorise this request.').wait_for()
    assert 'swimming' in p.evaluate('JSON.stringify(localStorage)')
    click('build')
    p.get_by_text('A different version',exact=True).wait_for()
    assert 'A different version' not in p.evaluate('JSON.stringify(localStorage)')
    assert requests[1]['data']['previous']==json.loads(exported)['profile']['bio']
    assert 'Alex' not in str(requests)
    click('accept')
    p.reload()
    click('identity')
    p.get_by_text('A different version',exact=True).wait_for()
    assert not errors,errors
    print('identity transfer, failed generation, AI retry, preview and save passed')
