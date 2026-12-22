// Fills in the latest Android beta version and size from GitHub, so the page never goes stale.
fetch('https://api.github.com/repos/magma-studios/shaftexchange/releases/latest')
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (rel) {
    if (!rel) return;
    var apk = (rel.assets || []).filter(function (a) { return a.name === 'TheShaftExchange.apk'; })[0];
    var ver = (rel.tag_name || '').replace(/-b\d+$/, '');
    document.querySelectorAll('.apk-ver').forEach(function (e) { if (ver) e.textContent = ver; });
    if (apk) document.querySelectorAll('.apk-size').forEach(function (e) { e.textContent = Math.round(apk.size / 1e6) + ' MB'; });
  })
  .catch(function () {});
