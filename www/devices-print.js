(function(){
window.HMPrintDevicesRender=function(w){
 var t=document.getElementById('DeviceListTable'); if(!t||!t.tHead) throw Error('Ger\u00e4teliste nicht gefunden');
 function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
 function visible(e){while(e&&e.nodeType===1){var s=window.getComputedStyle(e);if(e.hidden||s.display==='none'||s.visibility==='hidden')return false;e=e.parentNode;}return true;}
 function cells(r){var a=[];for(var i=0;i<r.cells.length;i++){var c=r.cells[i];if(c.rowSpan!==1)throw Error('Unbekannte Tabellenstruktur');for(var j=0;j<c.colSpan;j++)a.push(c);}return a;}
 var h=cells(t.tHead.rows[0]), tree=h.length===17, flat=h.length===13;
 if(!tree&&!flat)throw Error('Unbekannte Spaltenstruktur');
 var ix=tree?[1,4,6,7,8,9,10,11,12,13,14,15]:[0,1,3,4,5,6,7,8,9,10,11];
 var keys=tree?['thName','thTypeDescriptor','thDescriptor','thSerialNumber','thInterfaceCategory','thTransmitMode','thFuncs','thRooms','lblRSSI','lblVisible','lblUsable','lblRecorded']:['thName','thTypeDescriptor','thDescriptor','thSerialNumber','thInterfaceCategory','thTransmitMode','thFuncs','thRooms','lblVisible','lblUsable','lblRecorded'];
 var names=['Name','Ger\u00e4tetyp','Bezeichnung','Seriennummer /\nAdresse','Interface /\nKategorie','\u00dcbertragungs-\nmodus','Gewerke','R\u00e4ume'];if(tree)names.push('Status / RSSI');names.push('Sichtbar','Bedienbar','Protokolliert');
 for(var k=0;k<ix.length;k++){var hc=h[ix[k]], im=hc.querySelector('img[name]');if((hc.getAttribute('name')||(im&&im.getAttribute('name')))!==keys[k])throw Error('Unbekannte Spalten\u00fcberschrift');}
 var html='',count=0,devices=0;
 for(var b=0;b<t.tBodies.length;b++)for(var n=0;n<t.tBodies[b].rows.length;n++){
 var r=t.tBodies[b].rows[n];if(!visible(r)||!/^DeviceListRow(?:_|\s|$)/.test(r.className)||!r.id)continue;
 var a=cells(r);if(a.length!==h.length)throw Error('Unbekannte Datenzeile');
 var level=0;if(tree){while(level<3&&/DeviceListCell_Invisible/.test(a[level].className))level++;if(level<1)throw Error("Unbekannte Baumzeile");if(level===1)devices++;}
 html+='<tr'+(tree&&level===1?' class="device"':'')+'>';
 for(var p=0;p<ix.length;p++){var c=a[p===0&&tree?level:ix[p]], q=c.querySelector('input[type=checkbox]'),v=q?(q.checked?'Ja':'Nein'):(c.innerText||'').trim();if(p===7)v=v.replace(/Badezimmer|Kinderzimmer|Schlafzimmer|Wohnzimmer|Esszimmer|Arbeitszimmer|Gaestezimmer|G\u00e4stezimmer|Hauswirtschaftsraum/g,function(s){var breaks={'Badezimmer':'Bade\u00adzimmer','Kinderzimmer':'Kinder\u00adzimmer','Schlafzimmer':'Schlaf\u00adzimmer','Wohnzimmer':'Wohn\u00adzimmer','Esszimmer':'Ess\u00adzimmer','Arbeitszimmer':'Arbeits\u00adzimmer','Gaestezimmer':'Gaeste\u00adzimmer','G\u00e4stezimmer':'G\u00e4ste\u00adzimmer','Hauswirtschaftsraum':'Haus\u00adwirt\u00adschafts\u00adraum'};return breaks[s];});html+='<td'+''+'>'+esc(v)+'</td>';}
 html+='</tr>';count++;
 }
 var widths=tree?[15,8,11,12,8,8,6,6,9,5,5,7]:[16,9,13,13,9,8,7,8,5,5,7];
 var d=w.document;d.open();d.write('<!doctype html><html lang="de"><head><meta charset="utf-8"><title>'+ (tree?'Ger&auml;teliste':'Kanalliste')+'</title><style>@page{size:A4 landscape;margin:10mm}body{font:10px Arial,sans-serif;color:#000;background:#fff}h1{font-size:20px}table{width:100%;border-collapse:collapse;table-layout:fixed}td,th{border:1px solid #999;padding:3px;vertical-align:top;text-align:left;white-space:pre-wrap;overflow-wrap:break-word}td:first-child{padding-left:3px;overflow-wrap:normal;word-break:normal;hyphens:auto}td:nth-child(8){overflow-wrap:normal;word-break:normal;-webkit-hyphens:auto;hyphens:auto}td:nth-child(n+5){text-align:center}th,.device{background:#eee}th{text-align:center;vertical-align:middle;font-size:9px;overflow-wrap:normal;word-break:normal;hyphens:none}thead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}@media print{button,.noPrint{display:none}}.hmPrintNotice{font:12px Arial,sans-serif;color:#111;background:#f5f5f5;border:1px solid #aaa;padding:8px;margin:8px 0}.hmPrintNotice p{margin:4px 0 0}@media print{.hmPrintNotice{display:none!important}}</style></head><body><div class="hmPrintNotice"><strong>Drucken / als PDF speichern</strong><p>Bitte das Men&uuml; des Browsers zum Drucken w&auml;hlen</p></div><h1>'+ (tree?'Ger\u00e4teliste':'Kanalliste')+'</h1><p>Erstellt: '+esc(new Date().toLocaleString('de-DE'))+' | Zeilen: '+count+(tree?' | Ger\u00e4te: '+devices:'')+'</p><table><colgroup>'+widths.map(function(x){return '<col style="width:'+x+'%">';}).join('')+'</colgroup><thead><tr>'+names.map(function(x){return '<th>'+esc(x)+'</th>';}).join('')+'</tr></thead><tbody>'+html+'</tbody></table>'+(count?'':'<p>Keine passenden Eintr\u00e4ge.</p>')+'</body></html>');d.close();w.opener=null;
};})();
