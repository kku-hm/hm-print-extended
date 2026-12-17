#!/bin/sh
page=${1:-/www/config/ic_deviceFirmwareOverview.cgi}
marker=HMPRINT_FIRMWARE_297
[ -f "$page" ] || { [ "$2" = uninstall ] && exit 0; exit 1; }
count=$(grep -c "$marker" "$page")
tmp="$page.hmprint_tmp.$$"
trap 'rm -f "$tmp"' EXIT
trap 'exit 1' HUP INT TERM
if [ "$2" = uninstall ]; then
 [ "$count" = 0 ] && exit 0
 [ "$count" = 1 ] || exit 1
 cp -p "$page" "$tmp" && sed '/HMPRINT_FIRMWARE_297/d' "$page" > "$tmp" && mv -f "$tmp" "$page"
 exit $?
fi
[ "$count" = 1 ] && exit 0
[ "$count" = 0 ] || exit 1
[ "$(grep -c 'onclick=.*WebUI.enter(DeviceFirmware);' "$page")" = 1 ] || exit 1
cp -p "$page" "$tmp" || exit 1
LC_ALL=C awk '{print} /onclick=.*WebUI.enter\(DeviceFirmware\);/ {while ((getline line < "/dev/stdin") > 0) print line}' "$page" > "$tmp" <<'HMPRINT_EOF'
          append footerHtml "<td style='text-align:center; vertical-align:middle;'><div class='FooterButton' onclick='var w=window.open(String(),String.fromCharCode(95,98,108,97,110,107)); if(!w) return; var j=document.createElement(String.fromCharCode(115,99,114,105,112,116)); j.src=&quot;/addons/print/firmware-print.js?v=2.9.7&quot;; j.onload=function(){try{window.HMPrintFirmware(w);}catch(e){w.close();alert(e.message);}j.parentNode.removeChild(j);}; j.onerror=function(){w.close();alert(&quot;Druckfunktion konnte nicht geladen werden.&quot;);j.parentNode.removeChild(j);}; document.head.appendChild(j);'>Drucken</div></td>" ; # HMPRINT_FIRMWARE_297
HMPRINT_EOF
[ "$(grep -c "$marker" "$tmp")" = 1 ] || exit 1
mv -f "$tmp" "$page"
