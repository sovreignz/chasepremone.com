// Only include selected resources from videos in this catalog. Public metadata only. Do not put member file URLs or addresses here.
const resources = [
  {
    id: 'muse', group: 'Guides', title: '6 Camera Moves',
    art: 'library/muse', format: 'Prompt guide', files: 'PDF + TXT',
    about: 'Fly through the window of a rally car, follow a drift and crane up over the Alps. Get my six Meta Muse Video 2 prompts and the Higgsfield setup.',
    terms: 'plug camera moves with AI meta muse video 2.0 higgsfield api porsche yellow alpine fly through pullback tracking orbit roll crane prompts car filmmaking cinematic',
    includes: ['Download the guide (PDF)', 'Download all 6 prompts (TXT)']
  },
  {
    id: 'remix', group: 'Guides', title: 'Music Video Remix',
    art: 'library/remix', format: 'Prompt guide', files: 'PDF + TXT',
    about: 'Recreate the glass shatter, moving cutouts and eclipse from my remix of Motion by BNYX® and Jack Harlow. Try all 16 prompts on your own footage.',
    terms: 'remix motion bnyx jack harlow music video edit video editing ai reel masks masking freeze frame afterimage portal lens sunglasses ground sparks shatter glass eclipse orange transition vfx prompts codex claude code',
    includes: ['Download the guide (PDF)', 'Download all 16 prompts (TXT)']
  },
  {
    id: 'looks', group: 'Guides', title: '17 Visual Aesthetics',
    art: 'library/looks', format: 'Prompt guide', files: 'PDF + TXT',
    about: 'Try all 17 looks from my reel, including liquid chrome and paper relief maps. Copy a prompt and swap in your own idea.',
    terms: 'aesthetic styles images motion graphics prompts sneaker shoes graphs flash fisheye lidar point cloud liquid chrome exploded view xray x-ray editorial collage paper relief map sankey diagram ridgeline plot cloth simulation inflatable art slit scan cel animation low poly racing miniature sets knitted stop motion pictogram charts AI',
    includes: ['Download the guide (PDF)', 'Download all 17 prompts (TXT)']
  },
  {
    id: 'maps', group: 'Kits', title: 'Miami Map Reel',
    art: 'library/miami', format: 'Map kit', files: 'ZIP + web app',
    about: 'Rebuild my Miami animation shot by shot, or open the interactive map and try your own edit.',
    terms: 'miami map maps jakarta gta vice city google earth cars causeway traffic 3d metal three.js animation reel hustlin timing code prompts',
    includes: ['Download the Miami kit (ZIP)', 'Open Miami Map Studio', 'Download “Hustlin’” timings (CSV)']
  },
  {
    id: 'tools', group: 'Guides', title: '10 Creative Tools',
    art: 'library/tools', format: 'AI guide', files: 'PDF',
    about: 'Get a starter prompt for each tool in my video, including Blender and DaVinci Resolve.',
    terms: 'creative tools you can use with ai tool prompts blender three.js threejs coding resolve davinci editing qgis touchdesigner motion graphics fusion unreal engine gsap manim remotion codex claude code',
    includes: ['Download the guide (PDF)']
  }
]

const subscribe = 'Subscribe and get access to every resource.'
const download = 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4'
const lock = 'M6.5 10h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM8 10V7a4 4 0 1 1 8 0v3M12 14v3'
const unlock = lock.replace('8 0v3', '8 0')
const search = 'M18.25 10.25a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l5.5 5.5'
const close = 'M6 6l12 12M6 18 18 6'
const esc = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function render({svg, img, right, diag}) {
  const types = ['All', ...new Set(resources.map(r => r.group))]
  const count = resources.length
  return `
  <div class="library">
    <section class="wrap showcase" aria-labelledby="lib-heading">
      <div class="lib-copy">
        <h1 id="lib-heading">Free resources<span>.</span></h1>
        <p id="invitation" role="status">The guides and project files from my videos.</p>
        <div class="lib-actions">
          <button type="button" class="btn primary" data-open="join" aria-haspopup="dialog">${svg(unlock)} <span>Unlock all resources for free</span></button>
          <button type="button" class="returning" data-open="access" aria-haspopup="dialog">Already subscribed?</button>
        </div>
      </div>
      <div class="prints" aria-hidden="true">
        ${['10a','12a','13a','02b','11c'].map(name => `<div>${img('library/'+name,'','eager')}</div>`).join('')}
      </div>
    </section>
    <section class="wrap library-browser" aria-label="Resource library">
      <div class="lib-toolbar">
        <div class="lib-filters" role="group" aria-label="Filter by type">
          ${types.map((type,i)=>`<button type="button" data-group="${type}" aria-pressed="${i===0}">${type}${i===0?` <span>${count}</span>`:''}</button>`).join('')}
        </div>
        <div role="search" class="lib-search">
          ${svg(search)}
          <input type="search" id="query" aria-label="Search resources by title or keyword" placeholder="Search by title or keyword" autocomplete="off">
          <kbd aria-hidden="true">/</kbd>
          <button type="button" aria-label="Clear search" hidden>${svg(close)}</button>
        </div>
      </div>
      <div class="lib-sr" role="status" id="result-count"></div>
      <div class="lib-grid">
        ${resources.map((r,i) => `<button type="button" class="lib-card" id="${r.id}" data-open="${r.id}" data-type="${r.group}"
          data-terms="${esc(r.terms)}" data-about="${esc(r.about)}" data-items="${esc(JSON.stringify(r.includes))}"
          aria-haspopup="dialog">
          <span class="lib-art">${img(r.art, '', i<4?'eager':'lazy')}
            <span class="lock-icon">${svg(lock)}<span class="lib-sr">Locked</span></span>
          </span>
          <span class="lib-title"><span>${esc(r.title)}</span>${diag}</span>
          <span class="lib-info">${r.format} <span>·</span> ${r.files}</span>
        </button>`).join('')}
      </div>
      <div id="empty-library" hidden>
        <h2>No matches<span>.</span></h2>
        <p>Try a keyword from the video, like MAPS or LOOKS.</p>
        <button type="button" class="btn secondary">Show all resources ${right}</button>
      </div>
    </section>
    <noscript>Turn on JavaScript to open the library and download files.</noscript>
    <dialog id="resource-gate" aria-labelledby="gate-heading" aria-describedby="gate-text">
      <div class="gate-inner">
        <button type="button" class="gate-close" aria-label="Close" autofocus>${svg(close)}</button>
        <div class="gate-picture" hidden><img alt=""></div>
        <div class="gate-body">
          <div class="gate-kind mono"></div>
          <h2 id="gate-heading"><span></span><b>.</b></h2>
          <p id="gate-text"></p>
          <form id="library-signup" action="https://studio-of-one-prompts.premonec.workers.dev/library" method="post">
            <p id="gate-offer">Subscribe to my newsletter to download everything here. I’ll also email you a link for your other devices.</p>
            <input id="library-firstname" type="text" name="firstname" placeholder="First name" aria-label="First name" autocomplete="given-name" autocapitalize="words" spellcheck="false" maxlength="80" pattern=".*\\p{L}.*" title="Enter your first name" required>
            <label for="library-email" class="lib-sr">Email address</label>
            <input type="email" id="library-email" name="email" placeholder="Your email address" required maxlength="254" autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="none" aria-describedby="gate-notice">
            <label class="lib-sr" aria-hidden="true">Leave blank<input tabindex="-1" name="website" autocomplete="off"></label>
            <button type="submit" class="btn primary" id="gate-action"><span>${subscribe}</span></button>
            <p id="gate-status" role="status"></p>
            <p class="gate-fine"><span id="gate-notice"></span> <button type="button" class="privacy-toggle" aria-expanded="false" aria-controls="privacy-copy">Privacy</button></p>
            <p id="privacy-copy" hidden>I store your first name and email address in Sender so I can personalize my newsletter and send your library link. I save your signup details while I process the request and keep a record of your consent. This browser remembers your access so you can come back without entering your email again.</p>
            <button type="button" class="gate-switch"></button>
          </form>
          <div id="downloads" hidden>
            <ul></ul><template id="file-row"><li><a target="_blank" rel="noopener noreferrer"><span></span>${svg(download)}</a></li></template>
            <template id="open-row"><li><a target="_blank" rel="noopener noreferrer"><span></span>${diag}</a></li></template>
            <button type="button" class="btn primary">Browse the library ${right}</button>
          </div>
        </div>
      </div>
    </dialog>
  </div>`
}

module.exports = render
