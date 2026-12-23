(() => {
  function showPrivacy() {
    if (location.hash === '#waitlist-privacy') {
      const policy = document.getElementById('waitlist-privacy')
      if (policy) policy.open = true
    }
  }
  showPrivacy()
  window.addEventListener('hashchange', showPrivacy)

  // The same forms also work as regular POSTs without this script.
  if (!window.fetch || !window.AbortController || !window.URLSearchParams || !window.FormData) return
  const forms = [...document.querySelectorAll('form.signup[action]')]
  let busy = false
  for (const form of forms) {
    const status = form.querySelector('.signupError')
    form.addEventListener('input', () => status.replaceChildren())
    form.addEventListener('submit', async event => {
      if (busy || form.hidden) return event.preventDefault()
      const body = new URLSearchParams(new FormData(form))
      event.preventDefault()
      busy = true
      const button = form.querySelector('button')
      const label = button.firstChild
      const previous = label.textContent
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 23000)
      status.textContent = ''
      label.textContent = 'Joining… '
      form.setAttribute('aria-busy', 'true')
      for (const item of forms) {
        item.elements.firstname.readOnly = item.elements.email.readOnly = true
        item.querySelector('button').disabled = true
      }
      try {
        const response = await fetch(form.action, {
          method:'POST', credentials:'omit', redirect:'error', referrerPolicy:'strict-origin',
          headers:{Accept:'application/json'}, body, signal:controller.signal
        })
        const result = await response.json()
        const queued = response.status === 202 && result.pending === true
        if (!queued && !(response.status === 200 && result.ok === true)) {
          if ([400, 422, 429].includes(response.status) && result.message) {
            status.textContent = result.message
            return
          }
          throw new Error('Unconfirmed signup')
        }
        for (const item of forms) {
          const notice = item.nextElementSibling
          if (queued) {
            notice.querySelector('strong').textContent = 'I’ve got your request.'
            notice.querySelector('p').textContent = 'I’ll keep trying to add you for the next 24 hours. If you don’t hear from me by then, email contact@chasepremone.com.'
            for (const p of notice.querySelectorAll('p ~ p')) p.remove()
          }
          item.reset()
          item.hidden = true
          notice.hidden = false
        }
        const notice = form.nextElementSibling
        notice.focus({preventScroll:true})
        notice.scrollIntoView({block:'nearest',behavior:'auto'})
      } catch {
        const backup = document.createElement('a')
        backup.href = form.action
        backup.textContent = 'open the backup form'
        status.replaceChildren('I couldn’t confirm your signup. Try again or ', backup, '.')
      } finally {
        clearTimeout(timer)
        label.textContent = previous
        form.removeAttribute('aria-busy')
        for (const item of forms) {
          item.elements.firstname.readOnly = item.elements.email.readOnly = false
          item.querySelector('button').disabled = false
        }
        busy = false
      }
    })
  }
})()
