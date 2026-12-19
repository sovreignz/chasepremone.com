const fs=require('node:fs'),path=require('node:path')
const write=(file,content)=>fs.writeFileSync(path.join(__dirname,'docs',file),content)
const links={index:'Home',films:'Films',resources:'Resources',store:'Store',challenge:'Challenge',partnerships:'Partnerships',contact:'Work with me'}
const youtube='https://www.youtube.com/@chasepremone',notes='https://chasepremone.substack.com/',lessons='https://joinstudioofone.com/kit/'
const svg=(d,cls='')=>'<svg class="icon '+cls+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const right=svg('M3 12h17m-7-7 7 7-7 7'),diag=svg('M5 19 19 5M6 5h13v13'),down=svg('M12 3v17m-7-7 7 7 7-7'),play='<svg class="icon" aria-hidden="true" viewBox="0 0 20 20"><path fill="currentColor" d="M5 3v14l12-7z"/></svg>'
const img=(name,alt='',load='lazy')=>`<img src="assets/${name}.webp" alt="${alt}" loading="${load}" draggable="false">`
const brand='<a class="brand" href="index.html" aria-label="Chase Premone home"><img width="67" height="36" alt="" src="assets/mark.svg"></a>'
const button=(url,text,style='primary',icon=right)=>`<a class="btn ${style}" href="${url}">${text} ${icon}</a>`
const heading=(title,url,label)=>`<div class="sectionhead"><h2>${title}</h2><a class="inline" href="${url}">${label} ${url.startsWith('https:')?diag:right}</a></div>`
const footer=`<footer><div class="wrap"><div class="footnav">${brand}<a href="films.html">Films</a><a href="resources.html">Free resources</a><a href="/challenge">Challenge</a><a href="store.html">Store</a><a href="partnerships.html">Partnerships</a><a href="contact.html">Work with me ${diag}</a></div><div class="footbase"><span>© Chase Premone</span><a href="https://joinstudioofone.com/">Studio of One ${diag}</a><a href="${youtube}">YouTube ${diag}</a><a href="${notes}">Substack ${diag}</a><a href="mailto:contact@chasepremone.com">contact@chasepremone.com</a></div></div></footer>`
function page(id,content,description){
 const nav=Object.entries(links).map(([slug,name])=>`<a href="${slug==='challenge'?'/challenge':slug+'.html'}" ${slug===id?'aria-current="page"':''}>${name}</a>`)
 const header=`<header><div class="wrap topbar">${brand}<nav id="menu" aria-label="Main">${nav.slice(0,-1).join('')}</nav>${button('contact.html','Work with me','contact',diag)}<button class="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button></div></header>`
 write(id+'.html',`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${id==='index'?'Chase Premone — Documentary filmmaker':(id==='challenge'?'Studio of One · 30-day challenge':links[id])+' — Chase Premone'}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="https://chasepremone.com/${id==='index'?'':id==='challenge'?'challenge':id+'.html'}">
<link rel="icon" href="assets/mark.svg"><link rel="preload" as="font" href="assets/inter.woff2" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css"><script defer src="site.js"></script>${id==='challenge'?`
<link rel="stylesheet" href="waitlist.css?v=2">
<script>
  if (location.pathname === '/challenge.html') history.replaceState(history.state, '', '/challenge' + location.search + location.hash)
</script>
<script defer src="waitlist.js?v=2"></script>`:''}</head>
<body class="${id}"><a class="skip" href="#main">Skip to content</a>${header}
<main id="main">${content}</main>${footer}</body></html>\n`)
}
const films=[
['changi','Why Singapore’s Iconic Airport Waterfall Is Off-Center','Singapore','Architecture','wlUyZf-wCWQ'],
['shipping','The Invisible Highways Crossing Our Oceans','Global trade','Infrastructure','myzbkyUOGRk'],
['reel','Creativity Will Never Be the Same','Chiang Mai','Filmmaking','j5gE_QQTDUc'],
['amazon','Why Is This Amazon River Black?','Brazil','Geography','lVxV0qQhtlM']]
const filmGrid=(count)=>`<div class="filmgrid">${films.slice(0,count).map(([image,title,place,topic,id])=>`<a class="film" href="https://www.youtube.com/watch?v=${id}"><div class="still">${img(image)}<span class="play">${play}</span></div><div class="mono">${place}<i>/</i>${topic}</div><h3>${title}</h3></a>`).join('')}</div>`
const slides=[['location','Chase filming with a camera on a gimbal'],['transit','An orange train crossing a mountain gorge'],['underwater','A freediver with orange fins'],['skyline','An orange balloon between towers']]
const hero=`<section class="hero" aria-label="Chase Premone">
<div class="slides" aria-hidden="true">${slides.map(([s],i)=>`<div class="slide scene${i} ${i?'':'active'}"><img src="assets/${s}.webp" alt="" ${i?'':'fetchpriority="high"'}></div>`).join('')}</div>
<div class="wrap intro"><div class="eyebrow mono"><i></i>Documentary filmmaker</div>
<h1>Chase<br>Premone<span>.</span></h1>
<p>I make films about how the world works.<br>I teach creators how to work with AI.</p>
<div class="actions">${button('resources.html','Free resources')}${button('/challenge','Explore the challenge','secondary',diag)}</div></div>
<div class="wrap herofoot"><a class="scroll mono" href="#studio">${down} Scroll to explore</a>
<div class="controls" role="group" aria-label="Featured work"><button data-dir="-1" aria-label="Previous image">${right}</button>
<div class="thumbs">${slides.map(([s,t],i)=>`<button data-index="${i}" aria-label="${t}" aria-pressed="${!i}">${img(s,'','eager')}</button>`).join('')}</div>
<button data-dir="1" aria-label="Next image">${right}</button></div></div>
</section>`
const featured=`<section class="wrap block" id="films">${heading('Selected films','films.html','View all films')}${filmGrid(3)}</section>`
const studio=`<section class="wrap studio" id="studio"><div>${img('screening','A solo editor working beneath a panoramic projection of desert dunes')}</div><div><div class="mono kicker">30-day challenge</div><h2>Become a<br>Studio of One.</h2><p>Learn how to combine AI tools to take your own ideas from concept to publication. A self-paced, 30-day challenge for independent creators.</p><div class="actions">${button('/challenge','Explore the challenge','ink',right)}</div></div></section>`
const artwork=[
 ['orbital','Exploded 3D view','An orbital telescope separated into its optical components'],
 ['terminal','Vector illustration','A bright orange bag travels through a cutaway of an airport terminal'],
 ['cutpaper','Editorial collage','Orange paper arcs surround a musician playing the trumpet'],
 ['atlas','Geographic data','A network of orange paths over a dark globe'],
 ['pressure','Technical infographic','Cutaway illustration of a research submersible'],
 ['pelagic','Glass rendering','A translucent jellyfish with orange filaments'],
 ['frequency','Radial chart','A ring of orange and charcoal bars on ivory paper'],
 ['flowfield','Flow diagram','Bundled lines tracing paths between groups of nodes']
]
const studies=`<section class="studyBand" id="visuals"><div class="wrap block">
  <div class="kicker mono">AI concept art</div>
  <div class="sectionhead"><h2>Visual studies<span>.</span></h2><p>Experiments in 3D, illustration and data visualization. The charts use illustrative data.</p></div>
  <div class="studies">${artwork.map(([name,caption,alt])=>`<button class="study" type="button" aria-haspopup="dialog" aria-label="Enlarge ${caption.toLowerCase()}"><span>${img(name,alt)}</span><strong>${caption} ${diag}</strong></button>`).join('')}</div>
  <dialog id="viewer" aria-label="Visual studies">
    <div class="viewerBar"><span class="mono" aria-live="polite" id="studyName"></span>
      <div><button type="button" data-dir="-1" aria-label="Previous study">${right}</button><button type="button" data-dir="1" aria-label="Next study">${right}</button>
      <button type="button" aria-label="Close image" id="closeStudy">${svg('M5 5L19 19M19 5L5 19')}</button></div>
    </div>
    <img alt="" id="expanded">
  </dialog>
</div></section>`

page('index',hero+studio+featured+studies,'Watch Chase Premone’s documentaries, explore his filmmaking resources and discover the Studio of One challenge.')
const title=(label,text,extra='')=>`<div class="mast"><div><div class="kicker mono">${label}</div><h1>${text}<span>.</span></h1></div>${extra}</div>`
page('films',`<section class="wrap block">${title('Reality Check','Films',button(youtube,'YouTube','ink',diag))}${filmGrid(4)}</section>`,'Watch Chase Premone’s Reality Check documentaries and films about the creative process.')
const templates=[
 ['01','Story','Story brief','story-brief','Turn a question into a scene you can film.',`Working title  ______________________

Start with something you noticed. What made you stop and look twice?
Example — The waterfall at Changi Airport sits off to one side.

The question I want to answer
_________________________________________________________

The first shot that will make someone else ask it
_________________________________________________________

My best guess, and what would prove me wrong
_________________________________________________________

Who can answer this? What source can I check?
_________________________________________________________

A shot that shows the answer without a voiceover
_________________________________________________________

Return to the opening image. What will the viewer notice now?
_________________________________________________________`],
 ['02','Shooting','Location shot list','shot-list','Get enough coverage to cut a full scene.',`Location _____________   Time _____________   Access confirmed [ ]

Choose one action you can follow from start to finish.
Example — A vendor opens a street stall before sunrise.

[ ] Wide. Where are we? Hold the frame as someone enters.
[ ] Medium. Follow the action from start to finish without cutting.
[ ] Close. What are their hands doing? Record the sound up close.
[ ] Reverse. Show what they see or who is watching.
[ ] Detail. Find one clue about the place or the time of day.
[ ] Exit. Hold the frame for five seconds after the action ends.
[ ] Sound. Record 30 seconds of the location without talking.

Before you leave, play back the key shot with headphones.
Missing angle _____________   Best take _____________`],
 ['03','Editing','Rough cut checklist','rough-cut','Find the moment your story loses the viewer.',`Project _____________   Cut number ______    Date ___________

Watch once without stopping. Write down the first moment you wanted
to skip ahead. Timecode __________    What was missing? ___________

[ ] Look at the first 30 seconds. Can a viewer tell what question
    the film is going to answer?
[ ] Mute the timeline. Mark any shot that needs a clearer angle.
[ ] Listen without looking. Cut lines that repeat the same thought.
[ ] Match every factual claim to a source or an on-camera observation.
[ ] Play the ending. Does it answer the question from the opening?
[ ] Show one person the cut. Ask where they got confused.
[ ] Watch the export on a phone. Check captions and dialogue levels.

Timecode       Problem                  Try on the next pass
________       __________________       __________________________
________       __________________       __________________________
________       __________________       __________________________`]]
for(const [,,t,slug,,body] of templates)write(slug+'.txt',`STUDIO OF ONE   /   ${t.toUpperCase()}\nChase Premone   •   chasepremone.com\n\n${body}\n`)
const fileIcon=svg('M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4')
page('resources',`<section class="wrap block">${title('Studio of One','Free resources')}
<div class="banner">${img('filmbag','','eager')}<div><div class="mono kicker">Free email series</div><h2>Studio of One<br>Starter Kit</h2><p>Five lessons over ten days on making a film by yourself. After that, I’ll send you one email a week.</p>${button(lessons,'Explore the starter kit','primary',diag)}</div></div>
<div class="downloads"><div class="sectionhead"><h2>Templates</h2><span class="mono">Free .txt files</span></div>
${templates.map(([n,label,t,slug,desc])=>`<a class="row download" aria-label="Download ${t} as a text file" href="${slug}.txt" download><span class="mono">${n} <i>/</i> ${label}</span><div><h3>${t}</h3><p>${desc}</p></div><span class="inline">Download ${fileIcon}</span></a>`).join('')}</div></section>`,'Browse the Studio of One starter kit and download free tools for planning, shooting and editing your film.')
const packs=[['01','contours','Research agents','Agent files','Build a research brief from your source material.','A source tracker, a fact-checking agent and a sample brief for a short documentary.'],['02','emulsion','Filmmaking skills','Skill files','Turn your brief into a plan for the shoot and edit.','Skills for building a shot list, mapping out B-roll and reviewing a rough cut, with an example project.']]
page('store',`<section class="wrap block">${title('Studio of One','Store','<div class="mono status">Coming soon</div>')}
<div class="products">${packs.map(([n,s,t,kind,desc,list])=>`<article><div class="cover">${img(s,'','eager')}<div class="mono">Studio of One <span>Vol. ${n}</span></div><h2>${t}<em>.</em></h2></div><h3>${kind}</h3><p>${desc}</p><details><summary>What’s in the bundle?</summary><p>${list}</p></details></article>`).join('')}</div>
<div class="more">${button('resources.html','Browse free resources','ink')}</div></section>`,'Preview upcoming Studio of One bundles for researching and making films.')
const waitlist = placement => `<div class="waitlist">
  <noscript><a class="btn primary" href="https://stats.sender.net/forms/dGZ5j3/view">Join the waitlist</a></noscript>
  <form class="signup" data-placement="${placement}" method="post" aria-label="Challenge waitlist" hidden>
    <div class="entry">
      <input type="email" name="email" autocomplete="email" placeholder="Your email address" aria-label="Your email address" maxlength="254" pattern=".+@.+[.].+" required>
      <button type="submit">Join the waitlist <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button>
    </div>
    <div class="choice"><input id="consent-${placement}" name="consent" type="checkbox" required value="yes"><div><label for="consent-${placement}">Add me to the Studio of One email list and let me know when the challenge opens.</label> <a href="#waitlist-privacy">Privacy policy</a></div></div>
    <div class="verification"></div>
    <div class="signupError" role="alert"></div>
  </form>
  <div class="joined" role="status" tabindex="-1" hidden>
    <strong>You’re on the list. 🙌</strong>
    <p>Check your inbox for a welcome email from Chase Premone. I’ve got a question for you.</p>
    <p>Using Gmail? If it lands in <b>Promotions</b>, move it to <b>Primary</b> so you don’t miss the launch.</p>
    <p>Using Outlook? If it’s in <b>Junk</b>, select <b>It’s not junk</b>.</p>
  </div>
</div>`
const audiences = [
 ['01-content-creators','Content creators','A creator wearing orange headphones edits a film at his desk','Whether you make long-form videos for YouTube or short clips for Instagram and TikTok, use AI to research ideas, write in your own voice and spend less time in the edit.'],
 ['02-cofounders','Entrepreneurs','Two cofounders reviewing print samples together beside an orange desk lamp','You know how to explain what you do on a call. Use AI to turn that pitch into a video for your homepage or an ad you can test on a small budget.'],
 ['03-musicians-and-artists','Musicians & artists','A musician by the sea with orange fabric blowing behind her','You know how your music should sound. Now you can explore what it looks like, too. Build a visual identity that carries through your cover art, videos and live shows.']
]
const topics = [
 ['The foundations of AI creativity','What one person can do now and where AI still falls short.','You can hear a script before you record it or see a rough version of a shoot before you book a location. We’ll start with how AI models work, how to give them useful context and why a few good references can get you closer to what you want than a page of instructions.'],
 ['How to get the tools working together','How to take the output of one tool and use it as the starting point for another.','Think of the tools like LEGO bricks. You can talk through an idea, turn the transcript into a script and use a line from that script to generate an image. That image can guide a video model or go straight into a design. Once you know how the pieces fit, you can rearrange them to make what you want.'],
 ['Ideas, research and scripting','Develop a rough idea into something you’d actually want to publish.','Bring your notes, voice memos or past work. Learn how to give an AI assistant enough context to find new angles, check its research against the sources and get a draft that sounds like you when you read it out loud.'],
 ['Visuals, filming and production','Combine what you shoot with images, animation and audio you generate.','We’ll use references to get specific about the look you want. You’ll learn how to plan a shoot, generate assets you can’t easily capture and keep the style consistent when you bring everything into the edit.'],
 ['Editing and publishing','Get from raw material to a finished piece that fits the platform.','Use transcripts to find the best moments in your footage and build a rough cut. We’ll cover sound cleanup, graphics, titles and thumbnails, then look at what to change when you take the same idea to a different platform.'],
 ['What’s worth paying for','Keep production costs down without compromising the parts people notice.','How much did that shot cost once you paid for all the versions you threw away? I’ll show you how to test an idea at low cost, compare the cost of generating a shot with filming it yourself and decide which subscriptions earn a spot in your budget.'],
 ['Your own AI assistants and workflows','Save the parts of your process you want to use again.','Give an assistant your best examples, the steps you follow and the decisions you want to make yourself. Then test it on a new idea. You’ll learn how to turn a task you repeat into a reusable AI skill and connect it to the rest of your process.']
]
const extras = [
 ['Recorded walkthroughs','Follow along on my screen. You’ll see the first attempt, what I change and how I know when to move on.'],
 ['Project files and digital assets','Open the files behind the lessons to see how the original material and the AI-generated pieces fit together.'],
 ['Prompts and AI skills','Adapt the instructions I use for research, writing and production with examples of your own work.'],
 ['A workflow you can keep','Save your references, settings and steps as you go. The next time you sit down to create, you’ll have a starting point that’s already yours.']
]
const questions = [
 ['Is the 30-day challenge self-paced?','Yes. The lessons are recorded. You can work through them in 30 days, move faster or take your time. There’s no daily deadline or live session to catch.'],
 ['How much experience do I need?','If you’ve only used AI to ask questions, you can start here. We’ll cover how to choose a tool and give it useful instructions before we start connecting tools. You don’t need to know how to code.'],
 ['Will this work for my niche?','You choose what you want to make. The examples show how the tools work together, and you apply them to your own subject, style and audience. You can use the challenge for your own work or for clients.'],
 ['What equipment and subscriptions do I need?','A computer is best for following along. A phone works for anything you want to film. Start with the tools you already have. Some image, video and audio tools charge for credits or subscriptions, which are separate from the challenge fee.'],
 ['Can I use this with my team?','Yes. You can use the workflow you build to train an employee or a virtual assistant on parts of your process.']
]
const check=svg('M4 12l5 5L20 6')
write('studio-brief.txt',`STUDIO OF ONE   /   YOUR CREATIVE WORKFLOW
Chase Premone   •   chasepremone.com

What would you make if you had a full creative team behind you?
Start there. Write a few lines or talk it out in a voice memo.

What do you want to make, and who’s it for?
Where will people see or hear it?
What do you already have that you can use?
Which part takes the most time or costs the most money?
What would you love to do yourself if you knew how?
Which decisions do you always want to make?
How much time and money do you have for this?

PASTE THIS INTO YOUR AI ASSISTANT WITH YOUR NOTES

Help me plan a creative workflow I can run on my own. Start with
the tools and material I have. Ask one question at a time if you
need more context. Keep the plan specific to my audience and format.

Work backwards from what I want to publish. Then put the steps
in production order. Show what goes into each step, what comes
out of it and how I’ll use that result in the next step.
Tell me where AI could save me time or money and where I should
review the work myself. Flag any costs I need to verify.

Give me one small test I can run before I spend anything.
At the end, give me a checklist I can reuse on my next project.

MY NOTES

______________________________________________________________
______________________________________________________________
______________________________________________________________
`)
page('challenge',`
<section class="studioHero">
  <img class="sun" src="assets/threshold.webp" alt="" fetchpriority="high">
  <div class="wrap">
    <div class="eyebrow mono"><i></i>30-day AI creator challenge <span>Self-paced</span></div>
    <h1>Become a<br><span>Studio of One.</span></h1>
    <p>Learn how to use AI to do the work of an entire creative team, from your first idea to the moment you hit publish.</p>
    ${waitlist('top')}
    <div class="actions"><a class="inline" href="#plan">What you’ll learn ${down}</a>
    <a class="host" href="#chase">${img('chase-orange','','eager')} With Chase Premone</a></div>
  </div>
</section>
<section class="wrap studioWork band" id="audience">
  <div class="kicker mono">Who’s this for?</div>
  <div class="projectIntro"><h2>Let’s make you a creative powerhouse with AI<span>.</span></h2>
  <p>What would you make if you could afford to hire a whole creative team? I’ll show you how much of that work you can do yourself with AI, whatever your niche.</p></div>
  <div class="audiences">${audiences.map(([s,title,alt,body])=>`<article>
    <div class="audienceImage">${img(s,alt)}</div>
    <h3>${title}</h3><p>${body}</p>
  </article>`).join('')}</div>
</section>
<section class="plan dark" id="plan"><div class="wrap band">
  <div class="kicker mono">The 30-day challenge</div>
  <div class="projectIntro"><h2>What you’ll learn<span>.</span></h2><p>Becoming an AI-native creator starts with knowing which tools to use, when to use them and how to make them work together. You’ll learn all of that at your own pace.</p></div>
  <div class="chapters">${topics.map(([title,short,body],i)=>`<details name="chapter" ${i===0?'open':''}>
  <summary><span class="mono">${String(i+1).padStart(2,'0')}</span><span>${title}<small>${short}</small></span></summary>
  <div class="lesson"><p>${body}</p></div></details>`).join('')}</div>
  <div class="actions"><a href="studio-brief.txt" download class="btn primary">Free workflow planner ${fileIcon}</a></div>
</div></section>
<section class="wrap band kitSplit">
  <div class="desk">${img('desk','Printed frames, storyboard and a color swatch on a director’s desk')}</div>
  <div><div class="kicker mono">Inside the challenge</div><h2>What you get<span>.</span></h2><p class="introText">You’ll work on your own ideas as you go. You might finish a script, build a library of visuals for your brand or put together an edit you’re ready to publish.</p>
  ${extras.map(([t,d])=>`<div class="included">${check}<div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div>
</section>
<section class="waitlistBand dark" aria-labelledby="opening">
  <div class="wrap">
    <div><div class="kicker mono">Studio of One</div>
      <h2 id="opening">Want in<span>?</span></h2>
      <p>I’ll email you as soon as enrollment opens.</p>
    </div>
    ${waitlist('middle')}
  </div>
</section>
<section class="teacher" id="chase"><div class="wrap band">
  <div><div class="kicker mono">Your instructor</div><h2>Hey, I’m Chase<span>.</span></h2>
  <p>I make documentaries and short videos about how the world works. I also cover what’s happening in AI and test new tools on my own productions.</p>
  <p>I’m interested in the gap between what you can picture in your head and what you can pull off with the time, money and skills you have.</p>
  <p>I built Studio of One to help you close that gap. I’ll show you how to use AI to bring your own creative vision to life, whatever your niche.</p>
  <a class="inline" href="films.html">Watch my films ${diag}</a></div>
  <div class="bioFrame">${img('location','Chase Premone filming on location')}</div>
</div></section>
<section class="wrap band day31">
  <div><div class="kicker mono">After the challenge</div><h2>What happens on day 31<span>?</span></h2></div>
  <div><p><strong>You can be the whole creative team.</strong></p>
  <p>You’ll know how to use AI at every stage of production. You can research an idea, script it, plan what to film and generate the assets you need. Then you can edit and publish the whole thing yourself.</p>
  <p>And when a new AI tool comes out, you’ll know where it could fit into your workflow and how to test whether it’s worth switching.</p></div>
</section>
<section class="wrap band faq"><div><div class="kicker mono">Before you join</div><h2>FAQ<span>.</span></h2>
<p>Have a different question?</p><a href="mailto:contact@chasepremone.com" class="inline">Ask Chase ${diag}</a></div>
<div>${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section id="join" class="dark"><div class="wrap band joinInner">
  <div><div class="kicker mono">The 30-day challenge</div><h2>Become a Studio of One with Chase<span>.</span></h2>
  <p>Bring the idea you’ve been putting off. Let’s figure out how you can make it with the time and budget you have.</p></div>
  <div class="offer"><h3>Join the waitlist<span>.</span></h3>
  <ul>${['30-day challenge at your own pace','Recorded walkthroughs and project files','AI skills, prompts and digital assets'].map(s=>`<li>${check}${s}</li>`).join('')}</ul>
  ${waitlist('bottom')}
  <a class="inline planner" href="studio-brief.txt" download>Get the free planner ${fileIcon}</a>
  </div>
  <details id="waitlist-privacy"><summary>Waitlist privacy policy</summary>
    <p>When you join, I use Sender to store your email address and send you Studio of One updates, including a heads-up when the challenge opens. You can unsubscribe using the link in any email or contact me at <a href="mailto:contact@chasepremone.com">contact@chasepremone.com</a> to have your address removed.</p>
  </details>
</div></section>`,'Become a Studio of One with Chase Premone. A self-paced, 30-day challenge to learn how to combine AI tools and create independently from idea to publication.')

const reels=['CgSvsUKhdXB','ChdGt0njvFn','CPW4YsrBbg5','C5V6wBfB2Gc','CgzsS7NhruU','CO-pH45hqCL']
const reelCards=(list,offset=0)=>list.map((id,i)=>`<article class="reel">
  <iframe title="Chase Premone on Instagram, Reel ${offset+i+1}" loading="lazy" src="https://www.instagram.com/reel/${id}/embed/" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>
  <a class="inline" href="https://www.instagram.com/reel/${id}/" target="_blank" rel="noopener noreferrer">Watch on Instagram ${diag}</a>
</article>`).join('')
page('partnerships',`<section class="wrap block partnerIntro">
  <div class="kicker mono">Chase Premone</div>
  <div class="mast"><h1>Partnerships<span>.</span></h1>${button('#inquiry','Start a conversation','ink',down)}</div>
  <div class="partnerGrid"><figure>${img('collaboration','A concept image of a camera filming an orange running shoe','eager')}<figcaption class="mono">AI concept image</figcaption></figure>
  <div><h2>How we can work together<span>.</span></h2>
  <h3>UGC for your brand</h3><p>I make short videos for your social channels and paid ads. If your customers keep asking how something works, let’s show them.</p>
  <h3>Sponsored videos</h3><p>Want to reach my audience? Send me the product and who it’s for. I’ll let you know where it could fit in a film or a short video.</p>
  <h3>Brand films</h3><p>Take people behind the scenes. I can help tell the story of how you built your product and the people who use it.</p></div></div>
</section>
<section class="reelBand"><div class="wrap block"><div class="kicker mono">Personal work</div>
<div class="sectionhead"><h2>Instagram Reels<span>.</span></h2><a class="inline" href="https://www.instagram.com/chasepremone/">@chasepremone ${diag}</a></div>
<div class="reels">${reelCards(reels.slice(0,3))}</div>
<details class="moreReels"><summary>More Reels</summary><div class="reels">${reelCards(reels.slice(3),3)}</div></details>
</div></section>
<section class="wrap block inquiry" id="inquiry"><div><div class="kicker mono">Get in touch</div>
<h2>What are you working on<span>?</span></h2>
<p class="lead">Tell me about your brand, where the video will run and when you need it. A link to your product helps.</p>
<a class="address" href="mailto:contact@chasepremone.com">contact@chasepremone.com ${diag}</a></div>
<form id="briefForm" action="mailto:contact@chasepremone.com" method="post" enctype="text/plain">
<div class="fields"><label>Your name<input name="person" required autocomplete="name" maxlength="70"></label><label>Brand<input name="brand" required autocomplete="organization" maxlength="90"></label></div>
<label>Work email<input name="email" type="email" required autocomplete="email" maxlength="150"></label>
<label>Project type<select name="type"><option>UGC</option><option>Sponsored video</option><option>Brand film</option><option>Something else</option></select></label>
<label>Project details<textarea name="brief" rows="4" required maxlength="900" placeholder="Product link, timeline, budget and anything else I should know"></textarea></label>
<p class="how">Review and send the draft in your email app, or copy the details into your own email.</p>
<div class="actions"><button type="submit" class="btn primary">Open email draft ${diag}</button><button type="button" class="btn plain" id="copyBrief" hidden>Copy details</button></div>
<p role="status" id="feedback"></p><textarea hidden readonly id="backup" aria-label="Copy these project details"></textarea>
</form></section>`,'Work with Chase Premone on brand films, UGC and sponsored videos. Watch his Instagram Reels and send a project inquiry.')

page('contact',`<section class="wrap block work"><div>${title('Brand partnerships & UGC','Work with me')}<p class="lead">I make short films for brands and feature products in my videos. Tell me what you’re making, where it’ll run and when you need it.</p><a class="address" href="mailto:contact@chasepremone.com">contact@chasepremone.com ${diag}</a><div class="actions"><button class="btn ink copy" aria-live="polite">Copy email</button>${button('partnerships.html','Partnerships','plain')}</div></div><div class="portrait">${img('chase-orange','Chase Premone','eager')}</div></section>`,'Get in touch with Chase Premone for brand partnerships, video production and UGC.')
