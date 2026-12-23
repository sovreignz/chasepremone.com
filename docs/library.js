(() => {
  const element = selector => document.querySelector(selector)
  const cards = Array.from(document.querySelectorAll('.lib-card'))
  const filters = Array.from(document.querySelectorAll('.lib-filters button'))
  const query = element('#query')
  const clear = element('.lib-search button')
  const reset = element('#empty-library button')
  const gate = element('#resource-gate')
  const title = element('#gate-heading span')
  const description = element('#gate-text')
  const picture = element('.gate-picture')
  const offer = element('#gate-offer')
  const switchMode = element('.gate-switch')
  const invitation = element('#invitation')
  const form = element('#library-signup')
  const firstName = element('#library-firstname')
  const email = element('#library-email')
  const status = element('#gate-status')
  const submit = element('#gate-action')
  const actions = element('.lib-actions')
  const subscribeLabel = element('#gate-action span').textContent
  const accessButton = element('[data-open="access"]')
  const privacy = element('.privacy-toggle')
  const privacyCopy = element('#privacy-copy')
  const downloads = element('#downloads')
  const storageKey = 'resource-library-v1'
  let files = null
  let busy = false
  let task = 0
  let timer
  const validKey = key => /^[0-9a-f]{64}$/.test(key || '')
  function remember(key) {
    try { if (key) localStorage.setItem(storageKey,key); else localStorage.removeItem(storageKey) } catch {}
  }
  function saved() { try { return localStorage.getItem(storageKey) } catch { return null } }
  let selected = null
  let category = 'All'
  let returning = false

  const normalize = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const index = cards.map(card => ({
    card, text: normalize([card.id,card.textContent.replace('Locked',''),card.dataset.terms,card.dataset.type,card.dataset.about].join(' '))
  }))

  function filter(type = category) {
    category = type
    for (const button of filters) button.setAttribute('aria-pressed', button.dataset.group === type)
    const term = normalize(query.value)
    const words = term.split(' ')
    const exact = cards.find(card => card.id === term)
    let results = 0
    for (const {card,text} of index) {
      card.hidden = (type !== 'All' && type !== card.dataset.type) || (exact ? card !== exact : !words.every(word => text.includes(word)))
      if (!card.hidden) results++
    }
    element('#empty-library').hidden = results > 0
    element('.lib-grid').dataset.visible = results
    element('#result-count').textContent = results + (results === 1 ? ' resource' : ' resources')
    clear.hidden = !query.value
    element('.lib-search kbd').hidden = !clear.hidden
  }
  filters.forEach(button => button.addEventListener('click', () => filter(button.dataset.group)))
  query.addEventListener('input', () => filter('All'))
  clear.addEventListener('click', () => { query.value = ''; filter(); query.focus() })
  reset.addEventListener('click', () => { query.value = ''; filter('All'); query.focus() })
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !gate.open && event.target !== query && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault()
      query.focus()
    }
  })

  function showPrivacy(open) {
    privacy.setAttribute('aria-expanded', String(open))
    privacyCopy.hidden = !open
  }
  privacy.addEventListener('click', () => showPrivacy(privacyCopy.hidden))
  function renderGate() {
    showPrivacy(false)
    privacy.hidden = returning
    const detail = selected && !returning
    const member = Boolean(files && detail)
    picture.hidden = !detail
    if (detail) {
      picture.querySelector('img').src = selected.querySelector('img').src
      picture.dataset.art = selected.id
    }
    element('.gate-kind').textContent = detail
      ? selected.querySelector('.lib-info').textContent.trim()
      : returning ? 'Subscriber access' : 'Free resources'
    title.textContent = detail ? selected.querySelector('.lib-title span').textContent
      : returning ? 'Welcome back' : 'Get the whole library'
    description.textContent = detail ? selected.dataset.about
      : returning ? 'Enter the email you used to subscribe. I’ll send you a fresh link to the library.'
      : offer.textContent
    offer.hidden = !detail || member
    firstName.disabled = firstName.hidden = returning || member
    firstName.required = !firstName.disabled
    form.hidden = member
    downloads.hidden = !member
    downloads.querySelector('ul').replaceChildren()
    if (member) {
      const names = JSON.parse(selected.dataset.items)
      downloads.querySelector('ul').replaceChildren(...names.map((name,i) => {
        const row = name.startsWith('Open ') ? '#open-row' : '#file-row'
        const li = element(row).content.firstElementChild.cloneNode(true)
        li.querySelector('span').textContent = name
        li.querySelector('a').href = files[selected.id][i]
        return li
      }))
    } else {
      setBusy(busy)
      element('#gate-notice').textContent = returning ? 'This won’t sign you up again.'
        : 'My newsletter includes filmmaking tips, new resources and occasional offers. Unsubscribe anytime.'
      switchMode.textContent = returning ? 'New here? Join for free' : 'Already subscribed?'
    }
    gate.scrollTop = 0
  }

  function setBusy(value) {
    busy = value
    submit.disabled = switchMode.disabled = firstName.readOnly = email.readOnly = value
    submit.querySelector('span').textContent = value ? (returning ? 'Requesting your link…' : 'Checking your access…')
      : returning ? 'Email my access link' : subscribeLabel
  }
  function focusField() {
    const field = returning ? email : firstName
    field.focus({preventScroll:true})
  }
  function openGate(trigger) {
    selected = trigger.matches('.lib-card') ? trigger : null
    if (!busy) {
      returning = trigger === accessButton
      status.textContent = ''
    }
    renderGate()
    gate.showModal()
    if (!files && !busy) focusField()
  }
  function unlock(list) {
    files = list
    actions.hidden = true
    invitation.textContent = 'You’re in. Choose any resource to download the files.'
    cards.forEach(card => { card.querySelector('.lock-icon').hidden = true })
  }

  async function request(fields) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 18000)
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: new URLSearchParams(fields), cache:'no-store', credentials:'omit',
        redirect:'error', signal:controller.signal
      })
      const data = await response.json()
      if (!response.ok && data.state === 'unlocked') throw Error()
      return data
    } finally { clearTimeout(timeout) }
  }
  function validFiles(list) {
    return cards.every(card => JSON.parse(card.dataset.items).every((_,i) => {
      const url = list?.[card.id]?.[i]
      return typeof url === 'string' && /^https:\/\/[a-z0-9-]+\.premonec\.workers\.dev\//.test(url)
    }))
  }
  function report(message) {
    setBusy(false)
    if (!files) actions.hidden = false
    status.textContent = message
    if (!gate.open) invitation.textContent = message
  }
  async function resolveAccess(fields, source, id, attempt = 0) {
    let result
    try { result = await request(fields) } catch { result = {state:'unavailable'} }
    if (id !== task) return
    const key = result.key || fields.key
    if (result.state === 'unlocked' && validKey(key) && validFiles(result.files)) {
      remember(key)
      setBusy(false)
      unlock(result.files)
      form.reset()
      returning = false
      status.textContent = ''
      if (gate.open && selected) {
        renderGate()
        element('#downloads a').focus({preventScroll:true})
      } else if (gate.open) {
        gate.close()
        cards.find(c => !c.hidden)?.focus({preventScroll:true})
        element('.library-browser').scrollIntoView({block:'nearest'})
      } else if (source === 'link') {
        const card = cards.find(c => c.id === result.pack)
        if (card) openGate(card)
      }
      return
    }
    if (result.state === 'requested') {
      report('If you’re subscribed, look for “Your link to the resource library” in your inbox.')
      return
    }
    if (result.state === 'pending' && validKey(key)) {
      remember(key)
      report('Your signup is saved. This page will unlock as soon as it’s confirmed. You can also come back with the link I’ll email you.')
      if (attempt < 19) {
        const ms = [12000,20000,30000,40000][attempt] || 60000
        timer = setTimeout(() => resolveAccess({mode:'open',key},source,id,attempt+1),ms)
      }
      return
    }
    if (fields.mode === 'open' && ['denied','unknown','invalid'].includes(result.state)) {
      if (saved() === key) remember(null)
      if (source !== 'join') {
        report('That link is no longer active. Choose “Already subscribed?” for a fresh one.')
        return
      }
    }
    if (result.state === 'denied') return report('I couldn’t subscribe that address. Check your email address or use a different one.')
    if (result.state === 'invalid_name') return report('Enter your first name and try again.')
    if (result.state === 'invalid') return report('Check the email address and try again.')
    if (result.state === 'slow') return report('Too many requests. Give it a few minutes and try again.')
    if (attempt < 2 && (fields.mode === 'open' || result.state === 'unavailable')) {
      timer = setTimeout(() => resolveAccess(fields, source, id, attempt+1), 1500*(attempt+1))
      return
    }
    report(fields.mode === 'open' ? 'I couldn’t check your access. Refresh this page to try again.'
      : 'I couldn’t confirm your request. Check your connection and try again.')
  }
  function start(fields,source) {
    clearTimeout(timer)
    setBusy(true)
    status.textContent = ''
    resolveAccess(fields,source,++task)
  }
  form.addEventListener('submit',event => {
    event.preventDefault()
    if (busy || files) return
    const fields = {mode:returning ? 'recover' : 'join', email:email.value.trim(),
      pack:selected?.id || '', website:form.elements.website.value}
    if (!returning) {
      fields.firstname = firstName.value.trim()
      fields.consent = 'newsletter'
    }
    start(fields,fields.mode)
  })
  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openGate(button)))
  switchMode.addEventListener('click', () => {
    returning = !returning
    status.textContent = ''
    renderGate()
    focusField()
  })
  element('.gate-close').addEventListener('click', () => gate.close())
  element('#downloads > button').addEventListener('click', () => {
    query.value = ''
    filter('All')
    gate.close()
    selected.focus({preventScroll:true})
    selected.scrollIntoView({block:'nearest'})
  })
  gate.addEventListener('click', event => {
    if (event.target !== gate) return
    const box = gate.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) gate.close()
  })

  function restore() {
    const link = location.hash.startsWith('#access=')
    const key = link ? location.hash.slice(8) : saved()
    if (link || location.pathname === '/resources.html') {
      history.replaceState(null,'','/resources' + location.search + (link ? '' : location.hash))
    }
    if (validKey(key)) {
      actions.hidden = true
      invitation.textContent = 'Opening your library…'
      start({mode:'open',key},link ? 'link' : 'saved')
    } else if (link) {
      report('That link is incomplete. Choose “Already subscribed?” for a fresh one.')
    }
  }
  window.addEventListener('hashchange', () => { if (location.hash.startsWith('#access=')) restore() })
  filter()
  restore()
})()
