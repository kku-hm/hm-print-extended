window.HMPrintFirmware = function(w) {
  var table=document.getElementById('devFwOverview');
  if(!table) throw new Error('Firmware\u00fcbersicht nicht gefunden.');
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function visible(e){while(e && e.nodeType===1){var s=window.getComputedStyle(e);if(e.hidden || s.display==='none' || s.visibility==='hidden')return false;e=e.parentNode;}return true;}
  var html='', count=0, cols=[0,1,2,3,4,5,6];
  for(var i=0;i<table.rows.length;i++){
    var r=table.rows[i];
    if(r.cells.length!==7 || r.cells[0].tagName!=='TD' || r.cells[0].getAttribute('name')!=='NAME' || !visible(r))continue;
    html+='<tr>'; count++;
    for(var j=0;j<cols.length;j++){var c=r.cells[cols[j]];if(cols[j]===2){var img=c.querySelector('img');html+='<td>'+(img && img.src ? '<img class="devicePic" src="'+esc(img.src)+'" alt="">' : '')+'</td>';}else{html+='<td>'+esc(c.innerText || '')+'</td>';}}
    html+='</tr>';
  }
  var d=w.document;d.open();d.write('<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Ger\u00e4te-Firmware\u00fcbersicht</title><style>@page{size:A4 landscape;margin:12mm}body{font:12px Arial,sans-serif;color:#000;background:#fff;margin:12px}h1{font-size:20px}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #999;padding:5px;vertical-align:middle;white-space:pre-line;overflow-wrap:break-word;hyphens:auto}td{text-align:center}td:first-child{text-align:left}.devicePic{max-width:100%;max-height:14mm;width:auto;height:auto;vertical-align:middle}th{background:#eee}thead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}.hmPrintNotice{background:#f5f5f5;border:1px solid #aaa;padding:8px;margin:8px 0}@media print{.hmPrintNotice{display:none!important}body{margin:0}table{width:calc(100% - 2mm)}}</style></head><body><div class="hmPrintNotice"><strong>Drucken / als PDF speichern</strong><p>Bitte das Men\u00fc des Browsers zum Drucken w\u00e4hlen</p></div><h1>Ger\u00e4te-Firmware\u00fcbersicht</h1><p>Erstellt: '+esc(new Date().toLocaleString('de-DE'))+' | Ger\u00e4te: '+count+'</p><table><colgroup><col style="width:21%"><col style="width:15%"><col style="width:8%"><col style="width:18%"><col style="width:11%"><col style="width:13%"><col style="width:14%"></colgroup><thead><tr><th>Name</th><th>Typenbezeichnung</th><th>Bild</th><th>Seriennummer</th><th>Installierte<br>Firmware</th><th>Verf\u00fcgbare<br>Firmware</th><th>Aktion /<br>Updatestatus</th></tr></thead><tbody>'+html+'</tbody></table>'+(count?'':'<p>Keine passenden Ger\u00e4te.</p>')+'</body></html>');d.close();
};
