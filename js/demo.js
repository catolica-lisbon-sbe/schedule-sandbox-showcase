/* Schedule Sandbox · demo version: its own saved data (never mixed with the real Sandbox on the same
 * address), and the example draft, put in place on the first visit and by "Restore the example draft". */
(function () {
  'use strict';
  var site = window.Site, seed = window.DEMO_SEED;
  site.keyPrefix = site.keyPrefix.replace(/^scheduleSandbox/, 'scheduleSandboxDemo');
  site.demo = true;
  var key = site.key('student.v1'), seen = site.key('demoSeed');
  function put() {
    try { localStorage.setItem(key, JSON.stringify(seed.state)); localStorage.setItem(seen, seed.version); } catch (e) { /* ignore */ }
  }
  try { if (seed && localStorage.getItem(seen) !== seed.version) put(); } catch (e) { /* ignore */ }
  document.addEventListener('click', function (ev) {
    if (ev.target && ev.target.id === 'demo-restore') { put(); location.reload(); }
  });
})();
