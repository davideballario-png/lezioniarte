/* Persone come noi: note del docente solo in modalità Docente; domanda conclusiva del laboratorio. */
(function () {
  function modo() {
    var s = !!(window.ARTE && window.ARTE.studente());
    [].forEach.call(document.querySelectorAll('main .solo-docente'), function (e) { e.hidden = s; });
  }
  modo();
  document.addEventListener('change', function (e) { if (e.target.id === 'modo') setTimeout(modo, 0); });
  addEventListener('storage', modo);
  var b = document.getElementById('cnFine');
  if (b) b.onclick = function () {
    document.getElementById('cnConsegna').hidden = true;
    var f = document.getElementById('cnDomanda'); f.hidden = false; f.focus();
  };
})();
