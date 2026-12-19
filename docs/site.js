const one = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const toggle = one('.menuBtn')
function menu(open) {
  toggle.setAttribute('aria-expanded', open)
  one('header').classList.toggle('expanded', open)
}
toggle.onclick = e => {
  const open = toggle.getAttribute('aria-expanded') !== 'true'
  menu(open)
  if (open && e.detail === 0) one('nav a').focus()
}
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) menu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    menu(false)
    toggle.focus()
  }
})
one('header').addEventListener('focusout', e => {
  if (e.relatedTarget && !one('header').contains(e.relatedTarget)) menu(false)
})
matchMedia('(max-width: 850px)').addEventListener('change', () => menu(false))

function browse(container, count, display) {
  let index = 0
  function select(n) {
    index = (n + count) % count
    display(index)
  }
  for (const btn of container.querySelectorAll('[data-dir]')) {
    btn.onclick = () => select(index + Number(btn.dataset.dir))
  }
  container.onkeydown = e => {
    if (e.key === 'ArrowLeft') select(index - 1)
    if (e.key === 'ArrowRight') select(index + 1)
  }
  let start
  container.addEventListener('touchstart', e => {start = e.touches[0]}, {passive:true})
  container.addEventListener('touchend', e => {
    if (!start || e.touches.length) return
    const dx = start.clientX - e.changedTouches[0].clientX
    const dy = start.clientY - e.changedTouches[0].clientY
    if (Math.abs(dx) > Math.max(50, Math.abs(dy)*1.5)) select(index + Math.sign(dx))
    start = null
  }, {passive:true})
  return select
}
if (one('.hero')) {
  const slides = all('.slide'), thumbs = all('[data-index]')
  const select = browse(one('.hero'),slides.length,index => {
    slides.forEach((slide,i) => {
      slide.classList.toggle('active', i === index)
      thumbs[i].setAttribute('aria-pressed', i === index)
    })
  })
  thumbs.forEach((btn,i) => btn.onclick = () => select(i))
}
const copy = one('.copy')
if (copy) copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(one('.address').textContent.trim())
    copy.textContent = 'Copied!'
  } catch {
    window.getSelection().selectAllChildren(one('.address'))
    copy.textContent = 'Select and copy above'
  }
  setTimeout(() => copy.textContent = 'Copy email',2500)
}

const viewer = one('#viewer')
if (viewer) {
  const cards = all('.study')
  const select = browse(viewer, cards.length, i => {
    const source = cards[i].querySelector('img')
    one('#expanded').src = source.src
    one('#expanded').alt = source.alt
    one('#studyName').textContent = (i+1)+' / '+cards.length+'   '+cards[i].querySelector('strong').textContent
  })
  cards.forEach((card,i) => card.onclick = () => {
    select(i)
    viewer.showModal()
    one('#closeStudy').focus({preventScroll:true})
  })
  one('#closeStudy').onclick = () => viewer.close()
  viewer.onclick = event => {
    if (event.target !== viewer) return
    const box = viewer.getBoundingClientRect()
    if(event.clientX < box.left || event.clientX > box.right ||
       event.clientY < box.top || event.clientY > box.bottom) viewer.close()
  }
}

const form = one('#briefForm')
if (form) {
  const copyButton = one('#copyBrief')
  copyButton.hidden = false
  const feedback = one('#feedback'), backup = one('#backup')
  const compose = () => {
    const read = name => form.elements.namedItem(name).value.trim()
    return {
      subject: read('type')+' inquiry from '+read('brand').replace(/[\r\n]/g,' '),
      body: ['Hi Chase,','',read('brief'),'','Project type: '+read('type'),'Brand: '+read('brand'),'Contact: '+read('person'),'Email: '+read('email')].join('\r\n')
    }
  }
  const copyDraft = async () => {
    const {subject,body} = compose()
    const draft = subject+'\n\n'+body
    try {
      await navigator.clipboard.writeText(draft)
      feedback.textContent = 'Copied. Paste your details into an email to contact@chasepremone.com.'
    } catch {
      backup.hidden = false
      backup.value = draft
      backup.select()
      feedback.textContent = 'Copy the selected text and email it to contact@chasepremone.com.'
    }
  }
  form.addEventListener('input', () => {
    feedback.textContent = ''
    backup.hidden = true
    backup.value = ''
  })
  copyButton.onclick = copyDraft
  form.onsubmit = event => {
    event.preventDefault()
    const {subject,body} = compose()
    const url = form.getAttribute('action')+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
    if (url.length > 2000) {
      backup.hidden = false
      backup.value = subject+'\n\n'+body
      backup.select()
      feedback.textContent = 'Your brief is too long for an email link. Copy it below and send it to contact@chasepremone.com.'
      return
    }
    feedback.textContent = 'If your email app didn’t open, choose Copy details and email me directly.'
    window.location.href = url
  }
}
