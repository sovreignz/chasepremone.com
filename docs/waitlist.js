// Apply our page theme inside each Sender embed. Sender owns validation,
// group membership, the success state and the plan-specific attribution.
const waitlistTheme = `
  main.sender-main {
    background: #101110 !important;
    border: 1px solid #ffffff30 !important;
    border-radius: 17px !important;
    color: #f8f7f2 !important;
    box-shadow: 0 10px 30px #0002;
  }
  main.sender-main > .sender-block-container { padding: 18px !important; box-sizing:border-box !important; width:100% !important; }
  .sender-main .sender-container-content-inner:has(> [data-fb-input="email"]) {
    display: grid !important; width:100% !important;
    grid-template-columns: minmax(0,1fr) auto;
    gap: 14px 10px !important;
    align-items: start !important;
  }
  .sender-main [data-fb-input="email"] { min-width: 0; }
  .sender-main .fb-field__label {
    position: absolute;
    width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);
  }
  .sender-main input[type="email"] {
    color: #faf9f4 !important; background: #20211f !important;
    border: 1px solid #ffffff38 !important; border-radius: 30px !important;
    height: 50px !important; padding-inline: 18px !important;
    font: 450 16px/1.3 Inter, sans-serif !important;
    letter-spacing: -.02em; color-scheme: dark;
  }
  .sender-main input[type="email"]::placeholder { color: #bcbdb8 !important; opacity:1; }
  .sender-main input[type="email"]:focus { border-color: #ff955b !important; }
  .sender-main [data-fb-input="consent"] { grid-column: 1/-1; }
  .sender-main .fb-choice { align-items: flex-start !important; gap: 10px !important; padding: 0 5px; }
  .sender-main .fb-choice span,.sender-main .fb-choice a {
    color: #deded8 !important; font: 440 13px/1.45 Inter,sans-serif !important;
    letter-spacing: -.01em !important;
  }
  .sender-main .fb-choice a { text-decoration: underline; text-underline-offset: 2px; }
  .sender-main input[type="checkbox"] {
    appearance: auto !important; accent-color: #ff652b;
    width: 18px !important; height: 18px !important; flex: 0 0 18px;
    color-scheme: dark; cursor:pointer; margin: 1px 0 0 !important;
  }
  .sender-main input[type="checkbox"]::before,.sender-main input[type="checkbox"]::after {content:none !important}
  .sender-main [data-fb-action="submit"] { display:block !important; grid-area: 1 / 2; }
  .sender-main .sender-block-button {
    display: flex !important; align-items: center; justify-content: center;
    width: 100% !important; min-height: 50px; box-sizing: border-box;
    background: #ff652b !important; border-radius: 40px !important;
    padding: 0 21px !important; color: #141411 !important; white-space:nowrap;
  }
  .sender-main .sender-block-button:hover { background:#ff8453 !important; }
  .sender-main .sender-block-button p { font: 620 15px/1.3 Inter,sans-serif !important; letter-spacing: -.025em; }
  .sender-main .fb-field__error { color: #ffa57e !important; }
  .sender-main :focus-visible { outline: 2px solid #ff915a !important; outline-offset: 3px; }
  .sender-main:not(:has(input)) :is(h1,h2,h3,p,span){color:#faf9f4 !important}
  .fbr--embedded { container-type:inline-size; }
  @container (max-width: 412px) {
    main.sender-main > .sender-block-container {padding: 15px !important;}
    .sender-main .sender-container-content-inner:has(> [data-fb-input="email"]) {
      grid-template-columns: minmax(0,1fr); gap: 13px !important;
    }
    .sender-main [data-fb-action="submit"] {grid-area: auto;}
    .sender-main .sender-block__core_button {width:100% !important;}
  }
`
function styleSignup(slot) {
  const root = slot.firstElementChild?.shadowRoot
  if (!root || root.querySelector('style[data-challenge]')) return
  const theme = document.createElement('style')
  theme.dataset.challenge = ''
  theme.textContent = waitlistTheme
  if (slot.closest('.offer')) {
    theme.textContent += `
      main.sender-main {background:transparent !important; border:none !important; box-shadow:none !important}
      main.sender-main > .sender-block-container {padding:0 !important}
    `
  }
  root.append(theme)
}
document.querySelectorAll('.waitlist .sender-form-field').forEach(slot => {
  new MutationObserver(() => styleSignup(slot)).observe(slot, { childList: true })
})
function showPrivacy() {
  if (location.hash === '#waitlist-privacy') document.getElementById('waitlist-privacy').open = true
}
showPrivacy()
window.addEventListener('hashchange', showPrivacy)

// Sender's public installation snippet.
window.sender = window.sender || function () {
  (sender.q = sender.q || []).push(arguments)
}
sender.l = Date.now()
sender.on = function (event, callback) {
  sender.listeners = sender.listeners || {}
  ;(sender.listeners[event] = sender.listeners[event] || []).push(callback)
}
sender('09f0f1437c7186')
const senderScript = document.createElement('script')
senderScript.src = 'https://cdn.sender.net/accounts_resources/universal.js'
senderScript.async = true
document.head.append(senderScript)
