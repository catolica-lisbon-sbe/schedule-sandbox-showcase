/* Schedule Sandbox · demo version: its own saved data, never mixed with the real Sandbox on the same address.
 * The demo starts empty, like the real one (owner, 19 Dec 2026). */
(function () {
  'use strict';
  var site = window.Site;
  site.keyPrefix = site.keyPrefix.replace(/^scheduleSandbox/, 'scheduleSandboxDemo2');   // new keys: earlier visits saved the old example draft
  site.demo = true;
})();
