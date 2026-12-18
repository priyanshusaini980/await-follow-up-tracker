// Embedded in the web shell. Never reload automatically while someone is editing.
(function () {
  if (!('serviceWorker' in navigator)) return;
  var controlled = Boolean(navigator.serviceWorker.controller);
  var notice;
  function showNotice() {
    if (notice) return;
    notice = document.createElement('section');
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-label', 'Await update available');
    notice.style.cssText = 'position:fixed;top:12px;right:12px;z-index:99999;max-width:calc(100vw - 24px);box-sizing:border-box;background:#173e2b;color:#fff8e9;border:1px solid #8bb69a;border-radius:14px;padding:14px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 4px 16px #0003';
    var message = document.createElement('p');
    message.textContent = 'An Await update is ready. Save any edits before reloading.';
    message.style.cssText = 'margin:0 0 10px';
    var actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
    function button(label, action) {
      var element = document.createElement('button');
      element.type = 'button';
      element.textContent = label;
      element.style.cssText = 'min-height:44px;padding:8px 14px;border:1px solid #b6d6bf;border-radius:10px;background:#f3eddf;color:#173e2b;font:600 14px system-ui,sans-serif;cursor:pointer';
      element.addEventListener('click', action);
      actions.appendChild(element);
    }
    button('Reload Await', function () { location.reload(); });
    button('Later', function () { notice.remove(); notice = null; });
    notice.append(message, actions);
    document.body.appendChild(notice);
  }
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (controlled) showNotice();
    controlled = true;
  });
  window.addEventListener('load', function () {
    navigator.serviceWorker.register(__AWAIT_WORKER_URL__, { scope: __AWAIT_SCOPE__, updateViaCache: 'none' })
      .then(function (registration) {
        var lastCheck = Date.now();
        function check() {
          if (!navigator.onLine || Date.now() - lastCheck < 60000) return;
          lastCheck = Date.now();
          registration.update().catch(function () {});
        }
        document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
        setInterval(check, 60 * 60 * 1000);
      }).catch(function () {});
  });
})();
