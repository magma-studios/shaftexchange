// Fills in the latest Android beta version and size from GitHub, so the page never goes stale.
fetch('https://api.github.com/repos/magma-studios/shaftexchange/releases/latest')
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (rel) {
    if (!rel) return;
    var apk = (rel.assets || []).filter(function (a) { return a.name === 'TheShaftExchange.apk'; })[0];
    var ver = (rel.tag_name || '').replace(/-b\d+$/, '');
    document.querySelectorAll('.apk-ver').forEach(function (e) { if (ver) e.textContent = ver; });
    // Windows builds don't come out with every release, so the page keeps its own link unless the latest release has one.
    var win = (rel.assets || []).filter(function (a) { return a.name === 'TheShaftExchange_Windows.zip'; })[0];
    if (win) {
      document.querySelectorAll('.win-link').forEach(function (e) { e.href = 'https://github.com/MAGMA-STUDIOS/shaftexchange/releases/download/' + rel.tag_name + '/' + win.name; });
      document.querySelectorAll('.win-size').forEach(function (e) { e.textContent = Math.round(win.size / 1e6) + ' MB'; });
      // The Windows build can be older than the release it is attached to; the release notes say so.
      var winVer = (/Windows download is (v\d+(?:\.\d+)+)/i.exec(rel.body || '') || [])[1] || ver;
      document.querySelectorAll('.win-ver').forEach(function (e) { if (winVer) e.textContent = winVer; });
    }
    if (apk) document.querySelectorAll('.apk-size').forEach(function (e) { e.textContent = Math.round(apk.size / 1e6) + ' MB'; });
  })
  .catch(function () {});
