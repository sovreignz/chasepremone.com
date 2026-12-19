(() => {
  const endpoint = 'https://studio-of-one-prompts.premonec.workers.dev/challenge-waitlist'
  const forms = [...document.querySelectorAll('form.signup')]
  let loading, pending = false
  function showPrivacy() {
    if (location.hash === '#waitlist-privacy') {
      const policy = document.getElementById('waitlist-privacy')
      if (policy) policy.open = true
    }
  }
  showPrivacy()
  window.addEventListener('hashchange', showPrivacy)

  function loadVerification() {
    if (window.turnstile?.render) return Promise.resolve()
    if (!loading) loading = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      const fail = () => {
        script.remove()
        loading = null
        reject(new Error('Verification unavailable'))
      }
      const timeout = setTimeout(fail, 15000)
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.onload = () => { clearTimeout(timeout); resolve() }
      script.onerror = () => { clearTimeout(timeout); fail() }
      document.head.append(script)
    })
    return loading
  }

  async function join(form, fields) {
    await loadVerification()
    const box = form.querySelector('.verification')
    let widget, timer
    try {
      const token = await new Promise((resolve, reject) => {
        timer = setTimeout(reject, 110000)
        widget = window.turnstile.render(box, {
          sitekey: '0x4AAAAAAG3EaS9vmxWhy3Xu', action: 'challenge_waitlist',
          theme: 'dark', appearance: 'interaction-only', size: box.clientWidth < 300 ? 'compact' : 'flexible',
          callback: resolve, 'timeout-callback': reject, 'expired-callback': reject,
          'error-callback': () => { reject(); return true }, retry: 'never'
        })
      })
      const response = await fetch(endpoint, {
        method: 'POST', credentials: 'omit', redirect: 'error', referrerPolicy: 'strict-origin',
        signal: AbortSignal.timeout(32000),
        body: new URLSearchParams({email: fields.get('email').trim(), consent: fields.get('consent'),
          placement: form.dataset.placement, 'cf-turnstile-response': token})
      })
      return response.ok && (await response.json()).ok === true
    } finally {
      clearTimeout(timer)
      if (widget != null) window.turnstile.remove(widget)
    }
  }

  for (const form of forms) {
    form.addEventListener('submit', async event => {
      event.preventDefault()
      if (pending || form.hidden || !form.reportValidity()) return
      pending = true
      const status = form.querySelector('.signupError')
      const button = form.querySelector('button')
      const fields = new FormData(form)
      status.replaceChildren()
      form.setAttribute('aria-busy', 'true')
      button.disabled = true
      form.elements.email.readOnly = true
      form.elements.consent.disabled = true
      const label = button.firstChild
      const previous = label.textContent
      label.textContent = 'Joining… '
      try {
        if (!await join(form, fields)) throw new Error()
        for (const item of forms) {
          item.reset()
          item.hidden = true
          item.nextElementSibling.hidden = false
        }
        const notice = form.nextElementSibling
        notice.focus({preventScroll: true})
        notice.scrollIntoView({block: 'nearest', behavior: 'instant'})
      } catch {
        const fallback = document.createElement('a')
        fallback.href = 'https://stats.sender.net/forms/dGZ5j3/view'
        fallback.textContent = 'use the backup form'
        status.replaceChildren('I couldn’t confirm your signup. Try again or ', fallback, '.')
      } finally {
        form.removeAttribute('aria-busy')
        pending = false
        label.textContent = previous
        button.disabled = false
        form.elements.email.readOnly = false
        form.elements.consent.disabled = false
      }
    })
    form.hidden = false
  }
})()
