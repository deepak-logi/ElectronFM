import base64, os, json, html
BASE='/Users/DPradip/Deepak/Reactron/FileManager/docs/deck-redesign'
IMG=os.path.join(BASE,'images')
def datauri(name):
    p=os.path.join(IMG,name)
    ext=os.path.splitext(name)[1].lower()
    mime='image/png' if ext=='.png' else 'image/jpeg' if ext in ('.jpg','.jpeg') else 'application/octet-stream'
    with open(p,'rb') as f: b=f.read()
    return 'data:'+mime+';base64,'+base64.b64encode(b).decode()

# preload used images
I={
 's2':datauri('image1.png'),
 's6a':datauri('image3.png'),
 's7a':datauri('image4.png'),
 's7b':datauri('image5.png'),
 's8a':datauri('image6.png'),
 's8b':datauri('image7.png'),
 's8c':datauri('image8.png'),
 's11a':datauri('image9.png'),
 's11b':datauri('image10.png'),
 's11c':datauri('image11.png'),
 's12a':datauri('image12.png'),
 's12b':datauri('image13.png'),
 's12c':datauri('image14.png'),
 'poster':datauri('video-poster.png'),
}

# palette
B='#F7F6F3' # base
S='#FFFFFF' # surface
A='#1F6A5B' # accent
AP='#E7F0EE' # accent pale
D='#18201D' # primary text
M='#5E6B66' # secondary
L='#DDE5E1' # line
INK='#122623'

FONT="font-family:'Plus Jakarta Sans',Arial,sans-serif;"
def esc(s): return html.escape(s)

slides=[]
def slide(bg,inner,extra=''):
    slides.append(f'''<div class="slide" style="width:1920px;height:1080px;position:relative;overflow:hidden;background:{bg};{FONT}{extra}">{inner}</div>''')

def topbar(light=False):
    c='#FFFFFF' if light else D
    cm='rgba(255,255,255,0.72)' if light else M
    line='rgba(255,255,255,0.18)' if light else L
    return f'''<div style="position:absolute;left:120px;top:56px;width:1680px;height:1px;background:{line};"></div>
<div style="position:absolute;left:120px;top:28px;font-size:13px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:{A if not light else '#BFE0D8'};">WORK UPDATE</div>
<div style="position:absolute;right:120px;top:28px;font-size:13px;font-weight:600;letter-spacing:0.08em;color:{cm};">DECEMBER 1, 2026</div>'''

# Slide 1
slide(f'linear-gradient(135deg,{INK} 0%,#1C3833 55%,#243F39 100%)', f'''
{topbar(True)}
<div style="position:absolute;left:120px;top:220px;width:1080px;">
  <div style="width:64px;height:4px;background:#8FC7BA;margin-bottom:28px;"></div>
  <div style="font-size:16px;font-weight:700;letter-spacing:0.28em;text-transform:uppercase;color:#BFE0D8;margin-bottom:24px;">Month-End Report</div>
  <h1 style="margin:0;font-size:88px;line-height:0.98;font-weight:700;letter-spacing:-0.04em;color:#FFFFFF;">LogiTune exploration,<br>File Manager build<br>&amp; stack ramp-up</h1>
  <p style="margin:34px 0 0 0;font-size:28px;line-height:1.5;font-weight:400;color:rgba(255,255,255,0.78);max-width:920px;">A month-end summary of product QA findings, a hands-on Electron build, and the frontend stack behind it.</p>
</div>
<div style="position:absolute;right:120px;bottom:96px;width:420px;padding:28px 32px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);border-radius:24px;">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#BFE0D8;margin-bottom:14px;">Presenter</div>
  <div style="font-size:30px;font-weight:700;color:#FFFFFF;margin-bottom:8px;">Deepak Pradip</div>
  <div style="font-size:20px;color:rgba(255,255,255,0.72);">Nov 18 – Nov 26, 2026</div>
</div>
<div style="position:absolute;right:160px;top:180px;width:360px;height:360px;border-radius:180px;border:1px solid rgba(191,224,216,0.18);"></div>
<div style="position:absolute;right:220px;top:240px;width:240px;height:240px;border-radius:120px;border:1px solid rgba(191,224,216,0.12);"></div>
''')

# Slide 2
cards2=[
 ('NOV 18 – 19','LogiTune Familiarization','Audited core tabs and presented the multi-site desk booking report.', '01'),
 ('NOV 20','QA Bug Report','Logged 13 issues and verified London Wall booking and transfer flows.', '02'),
 ('NOV 23 – 26','File Manager &amp; Stack','Built the Electron + electron-vite app; learned React, TypeScript, RTK, and SCSS.', '03'),
]
cards2_html=''
for idx,(date,title,desc,num) in enumerate(cards2):
    left=120+idx*570
    cards2_html+=f'''<div style="position:absolute;left:{left}px;top:360px;width:510px;height:470px;background:{S};border:1px solid {L};border-radius:28px;padding:36px;box-shadow:0 12px 30px rgba(24,32,29,0.04);overflow:hidden;">
  <div style="font-size:72px;font-weight:800;line-height:1;color:{AP};margin-bottom:18px;">{num}</div>
  <div style="font-size:13px;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:{A};margin-bottom:18px;">{date}</div>
  <div style="font-size:34px;line-height:1.15;font-weight:700;color:{D};margin-bottom:20px;max-width:420px;">{title}</div>
  <div style="font-size:22px;line-height:1.6;color:{M};max-width:420px;">{desc}</div>
</div>'''
slide(B, f'''
{topbar()}
<div style="position:absolute;left:120px;top:118px;width:900px;">
  <div style="font-size:14px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:{A};margin-bottom:18px;">Nov 18 – Nov 26, 2026</div>
  <h2 style="margin:0;font-size:64px;line-height:1.05;font-weight:700;letter-spacing:-0.03em;color:{D};">Work overview &amp; timeline</h2>
</div>
{cards2_html}
''')

# Slide 3
rows=[
 ('Chennai ODC','Configured capabilities, structured section switcher','N/A','Structured sections make navigation clear'),
 ('London Wall','Fully configured capabilities','Future-dated booking available','Well-configured reference basecamp'),
 ('SVC HQ - 3930','Mostly unconfigured capabilities','No future-dated booking','Maps tab lacks exact availability times'),
]
rows_html=''
for i,(camp,cap,book,take) in enumerate(rows):
    top=350+i*132
    bg=S if i%2==0 else '#FBFCFB'
    rows_html+=f'''<div style="position:absolute;left:120px;top:{top}px;width:1680px;height:132px;background:{bg};border:1px solid {L};border-radius:20px;">
  <div style="position:absolute;left:32px;top:38px;width:280px;font-size:24px;font-weight:700;color:{D};">{camp}</div>
  <div style="position:absolute;left:340px;top:38px;width:390px;font-size:20px;line-height:1.5;color:{M};">{cap}</div>
  <div style="position:absolute;left:760px;top:38px;width:320px;font-size:20px;line-height:1.5;color:{M};">{book}</div>
  <div style="position:absolute;left:1110px;top:38px;width:520px;font-size:20px;line-height:1.5;color:{D};font-weight:600;">{take}</div>
</div>'''
slide(B, f'''
{topbar()}
<div style="position:absolute;left:120px;top:118px;width:1100px;">
  <div style="font-size:14px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:{A};margin-bottom:18px;">LogiTune Exploration · Nov 18–19</div>
  <h2 style="margin:0;font-size:60px;line-height:1.05;font-weight:700;letter-spacing:-0.03em;color:{D};">Basecamp comparison</h2>
</div>
<div style="position:absolute;left:120px;top:300px;width:1680px;height:40px;">
  <div style="position:absolute;left:32px;top:0;font-size:12px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{M};">Basecamp</div>
  <div style="position:absolute;left:340px;top:0;font-size:12px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{M};">Capabilities</div>
  <div style="position:absolute;left:760px;top:0;font-size:12px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{M};">Booking</div>
  <div style="position:absolute;left:1110px;top:0;font-size:12px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{M};">Takeaway</div>
</div>
{rows_html}
<div style="position:absolute;left:120px;bottom:74px;width:1680px;padding:22px 28px;background:{AP};border-radius:18px;border:1px solid #D2E3DF;">
  <div style="font-size:20px;color:{D};"><span style="font-weight:700;color:{A};">Key takeaway: </span>The booking map hides exact free-up times; the Maps tab shows only relative countdowns.</div>
</div>
''')

# Slide 4 - video/poster
slide(B, f'''
{topbar()}
<div style="position:absolute;left:120px;top:118px;width:760px;">
  <div style="font-size:14px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:{A};margin-bottom:18px;">LogiTune Observation</div>
  <h2 style="margin:0;font-size:58px;line-height:1.06;font-weight:700;letter-spacing:-0.03em;color:{D};">IT Bar panning issue</h2>
  <p style="margin:26px 0 0 0;font-size:24px;line-height:1.6;color:{M};max-width:700px;">In SVC HQ-3930, selecting <span style="color:{D};font-weight:700;">IT Bar</span> from the section switcher should pan the map to that area. It doesn’t.</p>
</div>
<div style="position:absolute;left:120px;top:470px;width:620px;padding:28px 32px;background:{S};border:1px solid {L};border-radius:24px;box-shadow:0 12px 30px rgba(24,32,29,0.04);">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:{A};margin-bottom:14px;">Watch This</div>
  <div style="font-size:28px;line-height:1.45;font-weight:600;color:{D};">Click IT Bar in the section switcher. The map stays put instead of panning to IT Bar.</div>
  <div style="margin-top:20px;font-size:18px;line-height:1.6;color:{M};">Clip: 10.7s · SVC HQ-3930 · macOS. Reinsert <span style="font-weight:600;color:{D};">images/PanningNotWorking.mov</span> in PowerPoint for playback.</div>
</div>
<div style="position:absolute;right:220px;top:110px;width:430px;height:860px;background:{S};border:1px solid {L};border-radius:36px;box-shadow:0 24px 60px rgba(24,32,29,0.12);overflow:hidden;">
  <img src="{I['poster']}" alt="Panning issue poster" style="position:absolute;left:0;top:0;width:430px;height:860px;object-fit:cover;">
  <div style="position:absolute;left:155px;top:370px;width:120px;height:120px;border-radius:60px;background:rgba(24,32,29,0.45);border:2px solid rgba(255,255,255,0.85);"></div>
  <div style="position:absolute;left:203px;top:407px;width:0;height:0;border-top:23px solid transparent;border-bottom:23px solid transparent;border-left:36px solid #FFFFFF;"></div>
  <div style="position:absolute;left:24px;bottom:24px;width:382px;padding:16px 18px;background:rgba(24,32,29,0.55);border-radius:16px;">
    <div style="font-size:14px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#FFFFFF;">LT-01 · IT Bar section</div>
  </div>
</div>
''')

# Slide 5
slide(B, f'''
{topbar()}
<div style="position:absolute;left:120px;top:118px;width:900px;">
  <div style="font-size:14px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:{A};margin-bottom:18px;">QA Report &amp; Extended Testing · Nov 20</div>
  <h2 style="margin:0;font-size:60px;line-height:1.05;font-weight:700;letter-spacing:-0.03em;color:{D};">LogiTune QA findings</h2>
</div>
<div style="position:absolute;left:120px;top:320px;width:420px;height:520px;background:{INK};border-radius:30px;padding:40px;color:#FFFFFF;box-shadow:0 20px 50px rgba(18,38,35,0.18);overflow:hidden;">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:#BFE0D8;margin-bottom:20px;">Issues Logged</div>
  <div style="font-size:132px;line-height:0.9;font-weight:800;letter-spacing:-0.05em;color:#FFFFFF;">13</div>
  <div style="margin-top:18px;font-size:24px;line-height:1.5;color:rgba(255,255,255,0.8);">5 Medium · 8 Low</div>
  <div style="position:absolute;left:40px;bottom:40px;width:340px;height:1px;background:rgba(255,255,255,0.16);"></div>
  <div style="position:absolute;left:40px;bottom:56px;width:340px;font-size:20px;line-height:1.6;color:rgba(255,255,255,0.82);">Core theme: booking map shows no exact free-up time or who booked the desk.</div>
</div>
<div style="position:absolute;left:580px;top:320px;width:550px;height:245px;background:{S};border:1px solid {L};border-radius:24px;padding:30px;">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};margin-bottom:14px;">Navigation / Medium</div>
  <div style="font-size:24px;line-height:1.5;font-weight:700;color:{D};margin-bottom:10px;">LT-01 / LT-02</div>
  <div style="font-size:20px;line-height:1.6;color:{M};">IT Bar fails to pan; OPS Team mirrors 10th Floor.</div>
</div>
<div style="position:absolute;left:1160px;top:320px;width:640px;height:245px;background:{S};border:1px solid {L};border-radius:24px;padding:30px;">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};margin-bottom:14px;">Clarity / Medium</div>
  <div style="font-size:24px;line-height:1.5;font-weight:700;color:{D};margin-bottom:10px;">LT-10 / LT-13</div>
  <div style="font-size:20px;line-height:1.6;color:{M};">Permanent and booked desks look identical; pre-booked desks hide blocked time slots.</div>
</div>
<div style="position:absolute;left:580px;top:595px;width:550px;height:245px;background:{AP};border:1px solid #D2E3DF;border-radius:24px;padding:30px;">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};margin-bottom:14px;">Verified</div>
  <div style="font-size:22px;line-height:1.6;color:{D};">Booking transfer, edit flow, and accessibility filters worked as expected.</div>
</div>
<div style="position:absolute;left:1160px;top:595px;width:640px;height:245px;background:{S};border:1px solid {L};border-radius:24px;padding:30px;">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};margin-bottom:14px;">Ongoing</div>
  <div style="font-size:22px;line-height:1.6;color:{D};">QA follow-up on LT-01/LT-02/LT-13; File Manager work continues into December.</div>
</div>
''')

# Slide 6
slide(B, f'''
{topbar()}
<div style="position:absolute;left:120px;top:118px;width:980px;">
  <div style="font-size:14px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:{A};margin-bottom:18px;">Hands-on Mini Project · Nov 23–26</div>
  <h2 style="margin:0;font-size:60px;line-height:1.05;font-weight:700;letter-spacing:-0.03em;color:{D};">File Manager mini project</h2>
</div>
<div style="position:absolute;left:120px;top:320px;width:620px;height:250px;background:{S};border:1px solid {L};border-radius:24px;padding:30px;">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};margin-bottom:14px;">Goal</div>
  <div style="font-size:24px;line-height:1.55;color:{D};">Ramp up on LogiTune’s stack: React, Electron, TypeScript, RTK, and SCSS.</div>
</div>
<div style="position:absolute;left:120px;top:600px;width:620px;height:240px;background:{S};border:1px solid {L};border-radius:24px;padding:30px;">
  <div style="font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};margin-bottom:14px;">Verified</div>
  <div style="font-size:22px;line-height:1.7;color:{M};">typecheck · lint · build · unpack<br><span style="color:{D};font-weight:600;">macOS only</span></div>
</div>
<div style="position:absolute;left:780px;top:320px;width:1020px;height:520px;background:{S};border:1px solid {L};border-radius:30px;overflow:hidden;box-shadow:0 16px 40px rgba(24,32,29,0.05);">
  <div style="position:absolute;left:36px;top:30px;font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};">Features</div>
  <div style="position:absolute;left:36px;top:68px;width:420px;font-size:22px;line-height:1.7;color:{D};">Breadcrumbs, details pane, hidden toggle, themes, create folder, context menu, reveal, macOS accent.</div>
  <div style="position:absolute;left:36px;top:290px;font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};">Architecture</div>
  <div style="position:absolute;left:36px;top:328px;width:420px;font-size:20px;line-height:1.8;color:{M};"><span style="color:{D};font-weight:700;">Renderer:</span> React 19 · RTK · SCSS<br><span style="color:{D};font-weight:700;">Bridge:</span> contextIsolation · typed IPC<br><span style="color:{D};font-weight:700;">Main:</span> Node.js FS · native shell</div>
  <img src="{I['s6a']}" alt="File manager screenshot" style="position:absolute;right:28px;top:28px;width:500px;height:320px;object-fit:cover;border-radius:20px;border:1px solid {L};">
  <div style="position:absolute;right:28px;bottom:28px;width:500px;padding:18px 20px;background:{AP};border-radius:16px;border:1px solid #D2E3DF;">
    <div style="font-size:13px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:{A};margin-bottom:8px;">Demo (2 min)</div>
    <div style="font-size:18px;line-height:1.6;color:{D};">Navigate · hidden · themes · new folder · right-click · reveal</div>
  </div>
</div>
''')

# Slide 7
slide(B, f'''
{topbar()}
<div style="position:absolute;left:120px;top:118px;width:1000px;">
  <div style="font-size:14px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:{A};margin-bottom:18px;">Before vs. After · Nov 23 → Dec 01</div>
  <h2 style="margin:0;font-size:60px;line-height:1.05;font-weight:700;letter-spacing:-0.03em;color:{D};">File Manager UI evolution</h2>
</div>
<div style="position:absolute;left:120px;top:300px;width:810px;height:560px;background:{S};border:1px solid {L};border-radius:28px;overflow:hidden;">
  <div style="position:absolute;left:28px;top:24px;font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{M};">Before · Nov 23 (Initial JS/CSS)</div>
  <img src="{I['s7a']}" alt="Before UI" style="position:absolute;left:28px;top:64px;width:754px;height:468px;object-fit:cover;border-radius:18px;border:1px solid {L};">
</div>
<div style="position:absolute;right:120px;top:300px;width:810px;height:560px;background:{S};border:1px solid {L};border-radius:28px;overflow:hidden;box-shadow:0 16px 40px rgba(24,32,29,0.05);">
  <div style="position:absolute;left:28px;top:24px;font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:{A};">After · Current Build (TS/SCSS/RTK)</div>
  <img src="{I['s7b']}" alt="After UI" style="position:absolute;left:28px;top:64px;width:754px;height:468px;object-fit:cover;border-radius:18px;border:1px solid {L};">
</div>
''')
