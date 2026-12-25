// Fills in the newest version, size and download link for each platform from GitHub, so the pages never go stale.
// Each platform uses its own newest release, because a Windows build doesn't come out with every Android one.
fetch('https://api.github.com/repos/magma-studios/shaftexchange/releases?per_page=30')
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (rels) {
    if (!rels) return;
    function num(tag) { return (/^v(\d+)\.(\d+)\.(\d+)/.exec(tag || '') || []).slice(1).map(Number); }
    rels = rels.filter(function (r) { return !r.draft && !r.prerelease && num(r.tag_name).length === 3; }).sort(function (a, b) {
      var x = num(a.tag_name), y = num(b.tag_name);
      return y[0] - x[0] || y[1] - x[1] || y[2] - x[2];
    });
    function each(sel, fn) { document.querySelectorAll(sel).forEach(fn); }
    function show(name, cls, version) {
      for (var i = 0; i < rels.length; i++) {
        var file = (rels[i].assets || []).filter(function (a) { return a.name === name; })[0];
        if (!file) continue;
        var ver = version(rels[i]);
        each('.' + cls + '-ver', function (e) { e.textContent = ver; });
        each('.' + cls + '-size', function (e) { e.textContent = Math.round(file.size / 1e6) + ' MB'; });
        each('a[href$="/' + name + '"]', function (e) { e.href = 'https://github.com/MAGMA-STUDIOS/shaftexchange/releases/download/' + rels[i].tag_name + '/' + name; });
        return;
      }
    }
    function tagVer(rel) { return rel.tag_name.replace(/-b\d+$/, ''); }
    show('TheShaftExchange.apk', 'apk', tagVer);
    // The Windows build can be older than the release it is attached to; the release notes say so.
    show('TheShaftExchange_Windows.zip', 'win', function (rel) { return (/Windows download is (v\d+(?:\.\d+)+)/i.exec(rel.body || '') || [])[1] || tagVer(rel); });
  })
  .catch(function () {});
