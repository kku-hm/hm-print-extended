/* Read-only snapshot of the visible WebUI table. */
window.HMPrintSVRender = function(w) {
  var table = document.getElementById('sysvarsListTable');
  if (!table) { w.close(); alert('Systemvariablenliste nicht gefunden.'); return; }
  function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function visible(el) {
    while (el && el.nodeType === 1) {
      var st = window.getComputedStyle ? window.getComputedStyle(el,null) : el.currentStyle;
      if (el.hidden || (st && (st.display === 'none' || st.visibility === 'hidden'))) return false;
      el = el.parentNode;
    } return true;
  }
  var rows = table.rows, html = '', count = 0;
  for (var i=0;i<rows.length;i++) {
    var r=rows[i];
    if (!/^sysvar\d+$/.test(r.id) || r.cells.length !== 4 || !visible(r)) continue;
    html += '<tr>';
    for (var j=0;j<4;j++) {
      var c=r.cells[j], value=typeof c.innerText === 'string' ? c.innerText : c.textContent;
      html += '<td>'+esc(value || '')+'</td>';
    }
    html += '</tr>'; count++;
  }
  var d=w.document;
  d.open();
  d.write('<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Systemvariablen</title><style>@page{size:A4 portrait;margin:12mm}body{font:12px Arial,sans-serif;color:#000;background:#fff;margin:12px}h1{font-size:20px}table{width:100%;max-width:100%;box-sizing:border-box;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #999;padding:5px;text-align:left;vertical-align:top;white-space:pre-wrap;overflow-wrap:break-word;word-wrap:break-word}thead{display:table-header-group}tr{page-break-inside:avoid}th{background:#eee}@media print{button{display:none}html,body{margin:0;padding:0;width:auto}table{width:calc(100% - 2mm);max-width:calc(100% - 2mm)}}.hmPrintNotice{font:12px Arial,sans-serif;color:#111;background:#f5f5f5;border:1px solid #aaa;padding:8px;margin:8px 0}.hmPrintNotice p{margin:4px 0 0}@media print{.hmPrintNotice{display:none!important}}</style></head><body><div class="hmPrintNotice"><strong>Drucken / als PDF speichern</strong><p>Bitte das Men&uuml; des Browsers zum Drucken w&auml;hlen</p></div><h1>Systemvariablen</h1><p>Erstellt: '+esc(new Date().toLocaleString('de-DE'))+' | Anzahl: '+count+'</p><table><colgroup><col style="width:25%"><col style="width:35%"><col style="width:22%"><col style="width:18%"></colgroup><thead><tr><th>Name</th><th>Beschreibung</th><th>Letzte &Auml;nderung</th><th>Status</th></tr></thead><tbody>'+html+'</tbody></table>'+(count?'':'<p>Keine passenden Systemvariablen.</p>')+'</body></html>');
  d.close();
};
