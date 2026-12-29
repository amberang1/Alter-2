import os
import json
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread

def portrait(text="Personal profile"):
    return dict(bio="[Name] "+text+". "+"She enjoys her weekly classes. "*6,
        outlook="She likes to meet new people. "*5,
        social="She loves talking to friends. "*5,
        focusTitle="Work",focus="She runs a design studio. "*5,
        secondTitle="Love",second="She has a loving partner. "*5,
        friction="She takes a moment before answering. "*5)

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
    p.select_option('#pronouns','she')
    p.get_by_role('button',name='Slow mornings').click()
    p.fill('#details','I meet friends after work.')
    click('more:growth')
    p.get_by_text('Assertive',exact=True).click()
    shot('answers')
    click('build')
    shot('guidedPortrait')
    p.locator('.backLink button').click()
    assert p.input_value('#nickname')=='Alex'
    p.locator('.backLink button').click()
    assert p.get_by_text('Choose your dreams').is_visible()
    click('details')
    click('build')
    before=p.locator('.copy').first.inner_text()
    click('regenerate')
    assert before!=p.locator('.copy').first.inner_text()
    shot('secondPortrait')
    click('swap')
    assert before==p.locator('.copy').first.inner_text()
    click('line:outlook')
    p.fill('#line','She goes swimming before work.')
    click('saveLine')
    click('accept')
    assert 'Meet Alex' in p.inner_text('main')
    click('identity')
    assert 'swimming' in p.inner_text('main') and 'How she thinks' in p.inner_text('main')
    assert '[Name]' not in p.inner_text('main')
    click('home')
    assert p.locator('nav button').count()==4
    assert p.locator('nav button').first.inner_text()=='My Day'
    assert 'Live a day' in p.inner_text('main')
    click('board')
    click('step')
    click('cancel')
    assert p.locator('.board').is_visible()
    p.locator('.backLink button').click()
    assert p.locator('.today').is_visible()
    click('identity')
    click('edit')
    p.locator('.backLink button').click()
    assert 'Meet Alex' in p.inner_text('main')
    click('receipts')
    p.locator('.backLink button').click()
    assert 'Meet Alex' in p.inner_text('main')
    click('home')
    shot('today')
    click('step')
    shot('ritual')
    click('skip')
    shot('embody')
    assert p.locator('.chapter h2').all_text_contents()==['Morning','Afternoon','Evening']
    body=p.locator('.chapter .prose').all_inner_texts()
    assert len(set(body))==3 and all(len(part.split())>35 for part in body)
    assert 'learning to dance' in body[0] and body[0].startswith('Today, Alex wakes up')
    p.evaluate('''() => {
      window.spoken=[];
      speechSynthesis.speak = u => {spoken.push(u.text); queueMicrotask(() => u.onend())};
    }''')
    click('listen')
    spoken=p.evaluate("spoken.join(' ')")
    assert spoken.index('Morning.') < spoken.index('Afternoon.') < spoken.index('Evening.')
    assert spoken.endswith(body[-1].splitlines()[-1])
    assert p.evaluate('''() => [...motifs.map(m => m.goal), ...Object.keys(extraDreams)].every(goal =>
      [0,1,2].every(i => {
        const story=guidedDay({goals:[goal]},i);
        return story.title !== 'A day I used to imagine' && periods.every(([k])=>story[k].split(/ +/).length>35);
      }))''')
    click('home')
    p.reload()
    click('step')
    click('skip')
    assert p.locator('.chapter .prose').all_inner_texts()==body
    click('saveDay')
    click('another')
    click('skip')
    assert p.locator('.chapter .prose').all_inner_texts()!=body
    click('identity')
    assert p.locator('.copy').first.inner_text()==before
    click('line:friction')
    p.fill('#line','An edited line.')
    click('saveLine')
    p.reload()
    click('favourites')
    click('openDay:0')
    assert p.locator('.chapter .prose').all_inner_texts()==body
    assert 'saveDay' not in p.inner_html('main')
    click('identity')
    assert 'An edited line.' in p.inner_text('main')
    print('saved day and identity revisit after edit and reload passed')
    click('ask')
    p.fill('#question','Should I reply now?')
    click('askSend')
    assert 'GUIDED REFLECTION' in p.inner_text('main').upper()
    click('clearChat')
    click('reset')
    click('topic:0')
    p.fill('#situation','personal situation')
    click('pull')
    shot('reset')
    assert 'Which part' in p.inner_text('main')
    click('identity')
    click('receipts')
    p.fill('#receipt','My private moment')
    p.locator('#log button').click()
    assert 'personal situation' not in p.evaluate('JSON.stringify(localStorage)')
    click('settings')
    with p.expect_download() as download:
        click('exportIdentity')
    exported=download.value.path().read_bytes()
    assert b'My private moment' not in exported
    assert json.loads(exported)['profile']['outlook']=='She goes swimming before work.'
    click('close')
    p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
    p.context.set_offline(True)
    p.reload()
    click('identity')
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
    click('identity')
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
        route.fulfill(json={'build':portrait(),
           'embody':{'title':'Today','thread':'[Name] booked a boat trip for Sunday.', 'morning':'Today, [Name] wakes up. '+'The morning begins. '*24,'afternoon':'My second part. '*24,'evening':'My third part. '*24},
           'reset':{'ease':'Okay','thought':'My perspective','step':'Slow down'}}[data['kind']])
    p.route('**/api/*',mock)
    p.goto(url)
    for a in ['goal','details','nature','growth','build','accept','step','skip','home','step','skip','identity','receipts']:
        click(a)
    p.fill('#receipt','Private journal text')
    p.locator('#log button').click()
    click('ask')
    click('reset')
    p.fill('#situation','A real situation')
    click('pull')
    p.get_by_text('My perspective').wait_for()
    assert len(calls)==3 and 'Private journal text' not in str(calls)
    assert calls[-1]['data']['profile']['friction']==portrait()['friction'].strip()
    assert calls[1]['data']['profile']['nature']==['Introverted']
    assert calls[1]['data']['profile']['bio']==portrait()['bio'].strip()
    assert calls[1]['data']['profile']['outlook']==portrait()['outlook'].strip()
    assert 'focus' not in calls[1]['data']
    assert calls[1]['data']['profile']['growth']==['Quietly confident']
    click('home')
    shot('desktop')
    click('ask')
    click('reset')
    click('topic:1')
    click('pull')
    p.get_by_text('Guided reset').wait_for()
    assert not errors,errors
    print('server responses, quota fallback, privacy and cache passed')

    p=b.new_page(viewport={'width':360,'height':740},service_workers='block')
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(4000)
    p.add_init_script("window.portJSON="+json.dumps(json.dumps(portrait("On device result")))+";"+"""window.LanguageModel={availability:async()=> 'available',
        create:async opts=>({prompt:async (text,options)=>{
            window.record=JSON.parse(text);
            return JSON.stringify(options.responseConstraint.required.includes('evening')?
              {title:'Dinner',thread:'Dinner with friends.',morning:'Today, [Name] wakes up. '.repeat(21),afternoon:'They meet their friends. '.repeat(20),evening:'Their evening scene. '.repeat(26)}:
              JSON.parse(window.portJSON));
            },destroy(){}})}""")
    p.clock.install()
    p.goto(url)
    for a in ['goal','details','nature','growth','build']:
        click(a)
    p.get_by_text('On device result',exact=False).wait_for()
    assert p.evaluate('record.nature[0]')=='Introverted'
    assert p.evaluate('record.growth[0]')=='Quietly confident'
    click('accept')
    click('step')
    p.clock.fast_forward(7200)
    assert 'Look up' in p.inner_text('#cue')
    p.clock.fast_forward(5000)
    p.get_by_text('Their evening scene.',exact=False).wait_for()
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
        route.fulfill(json=portrait('A different version'))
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
    p.get_by_text('A different version',exact=False).wait_for()
    assert 'A different version' not in p.evaluate('JSON.stringify(localStorage)')
    assert requests[1]['data']['previous']==json.loads(exported)['profile']['bio']
    assert 'Alex' not in str(requests)
    assert requests[1]['data']['pronouns']=='she'
    assert requests[1]['data']['pleasures']==['Slow mornings']
    click('accept')
    p.reload()
    click('identity')
    p.get_by_text('A different version',exact=False).wait_for()
    assert not errors,errors
    print('identity transfer, failed generation, AI retry, preview and save passed')

    # A previous short vignette must never be reused as a day.
    p.evaluate('''() => { const x=JSON.parse(localStorage.getItem('alter-future-1'));
      x.scene={date:day(),title:"Old vignette",body:"Obsolete",ai:true};
      localStorage.setItem('alter-future-1',JSON.stringify(x)) }''')
    p.reload()
    click('step')
    click('skip')
    p.locator('.chapter.evening').wait_for()
    assert 'Obsolete' not in p.inner_text('main')
    assert 'guided version' in p.inner_text('main')
    click('home')
    click('identity')
    click('edit')
    click('details')
    click('build')
    p.locator('[data-do=regenerate]').wait_for()
    click('line:bio')
    p.fill('#line','My own first version')
    click('saveLine')
    click('regenerate')
    p.get_by_text('A different version',exact=False).wait_for()
    assert requests[-1]['data']['previous']=='My own first version'
    assert requests[-1]['data']['nature']==['Introverted']
    click('swap')
    assert p.locator('.copy').first.inner_text()=='My own first version'
    click('accept')
    assert 'My own first version' in p.evaluate('JSON.stringify(localStorage)')
    assert not errors,errors
    print('old-day invalidation, guided fallback and AI draft comparison passed')

    p=b.new_page(viewport={'width':390,'height':844},service_workers='block')
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(5000)
    legacyCalls=[]
    askCalls=[]
    def rewrite(route):
        if route.request.url.endswith('status'):
            return route.fulfill(json={'enabled':True,'provider':'OpenRouter'})
        data=route.request.post_data_json
        if data["kind"]=="ask":
            askCalls.append(data)
            if len(askCalls)>2:
                return route.fulfill(status=429,json={})
            return route.fulfill(json={"answer":"I’d ask what the new role involves."})
        legacyCalls.append(data)
        if data['kind']=='build':
            return route.fulfill(json=portrait("Enjoys a long lunch"))
        if len(legacyCalls)>3:
            return route.fulfill(status=429,json={})
        route.fulfill(json={'title': 'Friday by the sea' if len(legacyCalls)==2 else 'Lunch at home',
            'thread':'[Name] booked a boat trip for Sunday.', 'morning':'Today, [Name] wakes up in her room. '+'She looks out across the garden. '*12,
            'afternoon':'[Name] meets a friend for lunch. '*12,
            'evening':'She tells her partner about the trip. '*12})
    p.route('**/api/*',rewrite)
    p.goto(url)
    p.evaluate("""()=>localStorage.setItem('alter-future-1',JSON.stringify({
      profile:{name:'miya',ai:true,version:4,goals:['Financial freedom','A loving partner'],nature:['Introverted'],growth:['Magnetic'],details:'A private garden',bio:'I reach for the brighter jacket.',ordinary:'An old day',friction:'A little quiet',release:'Waiting'},
      days:[],saved:[],evidence:[{date:'2026-12-28',text:'A private receipt'}]}))""")
    p.reload()
    p.locator('main [data-do=identity]').click()
    p.select_option('#pronouns','she')
    shot('upgrade')
    click('rewrite')
    p.get_by_text('How she thinks').wait_for()
    assert 'brighter jacket' in p.evaluate("localStorage.getItem('alter-future-1')")
    click('accept')
    click('ask')
    assert 'Ask Miya' in p.inner_text('main')
    shot('ask')
    p.locator('.starters button').first.click()
    assert 'Financial freedom' in p.input_value('#question')
    p.fill('#question','Miya, is this a good job offer?')
    click('askSend')
    p.locator('.exchange').wait_for()
    p.fill('#question','What would you say?')
    click('askSend')
    p.locator('.exchange').nth(1).wait_for()
    assert askCalls[1]['data']['turns']==[{'question':'[Name], is this a good job offer?', 'answer':'I’d ask what the new role involves.'}]
    assert 'private receipt' not in str(askCalls).lower()
    assert 'job offer' not in p.evaluate('JSON.stringify(localStorage)')
    p.fill('#question','One more thing')
    click('askSend')
    p.locator('#question').wait_for()
    assert p.input_value('#question')=='One more thing'
    click('clearChat')
    assert not p.locator('.exchange').count()
    click('board')
    shot('board')
    assert p.locator('.board .tile').count()==6
    click('tile:0')
    shot('chooser')
    p.locator('.choices button').nth(3).click()
    p.fill('#caption','Pottery every Friday')
    p.click('#saveTile')
    click('tile:1')
    p.set_input_files('#upload','garden.webp')
    p.locator('#photoPreview img').wait_for()
    p.fill('#caption','Miya grows roses')
    p.click('#saveTile')
    p.reload()
    click('board')
    assert p.locator('.board img').count()==1
    assert 'Pottery every Friday' in p.inner_text('main')
    click('step')
    click('skip')
    p.locator('.chapter.morning').wait_for()
    assert 'Today, Miya wakes up' in p.inner_text('main')
    assert legacyCalls[1]['data']['profile']['pronouns']=='she'
    click('dayBack')
    assert p.locator('.board').is_visible()
    click('step')
    click('skip')
    p.locator('.chapter.morning').wait_for()
    assert len(legacyCalls)==2
    p.locator('main [data-do=identity]').click()
    p.locator('.backLink button').click()
    assert p.locator('.dayPage').is_visible()
    assert legacyCalls[1]['data']['storySoFar']==[]
    assert 'Pottery every Friday' in legacyCalls[1]['data']['inspiration']
    assert '[Name] grows roses' in legacyCalls[1]['data']['inspiration']
    assert 'base64' not in str(legacyCalls) and 'job offer' not in str(legacyCalls)
    assert legacyCalls[1]['data']['profile']['focusTitle']=='Work'
    assert 'miya' not in str(legacyCalls).lower()
    assert 'private receipt' not in str(legacyCalls)
    click('saveDay')
    click('another')
    click('skip')
    p.get_by_text('Lunch at home',exact=True).wait_for()
    assert legacyCalls[2]['data']['lastTitle']=='Friday by the sea'
    assert legacyCalls[2]['data']['storySoFar']==['[Name] booked a boat trip for Sunday.']
    click('story')
    assert p.input_value('#note0')=='Miya booked a boat trip for Sunday.'
    p.locator('.backLink button').click()
    assert p.locator('.dayPage').is_visible()
    click('story')
    p.fill('#note0','Miya rescheduled for Monday.')
    click('saveStory')
    click('story')
    assert p.input_value('#note0')=='Miya rescheduled for Monday.'
    p.once("dialog",lambda dialog:dialog.accept())
    click('clearStory')
    p.uncheck('#continueStory')
    click('saveStory')
    assert p.evaluate('state.storyNotes.length===0 && state.continuity===false')
    assert p.locator('.dayPage').is_visible()
    click('dayBack')
    assert p.locator('.board').is_visible()
    click('step')
    click('skip')
    click('another')
    p.get_by_text('Lunch at home',exact=True).wait_for()
    p.locator('main [data-do=identity]').first.click()
    assert 'Meet Miya' in p.inner_text('main')
    assert legacyCalls[3]['data']['storySoFar']==[] and legacyCalls[3]['data']['lastTitle']==''
    click('home')
    click('favourites')
    click('openDay:0')
    assert 'Friday by the sea' in p.inner_text('main') and len(legacyCalls)==4
    p.once("dialog",lambda dialog:dialog.accept())
    click('unfavourite:0')
    assert 'Friday by the sea' not in p.inner_text('main')
    assert 'A private receipt' in p.evaluate("localStorage.getItem('alter-future-1')")
    assert not errors,errors
    print('legacy AI profile upgrade, name, pronouns, new day, quota failure, cached replay and removal passed')
