#!/bin/sh
page=${1:-/www/config/ic_deviceparameters.cgi}
[ -f "$page" ] || exit 1
marker=HMPRINT_PARAMETERS_29
count=$(grep -c "$marker" "$page")
tmp="$page.hmprint_tmp.$$"
trap 'rm -f "$tmp"' EXIT
trap 'exit 1' HUP INT TERM
if [ "$2" = uninstall ]; then
 [ "$count" = 0 ] && exit 0
 [ "$count" = 1 ] || exit 1
 cp -p "$page" "$tmp" && sed '/HMPRINT_PARAMETERS_29/d' "$page" > "$tmp" && mv -f "$tmp" "$page"
 exit $?
fi
if [ "$count" = 1 ]; then
  grep 'HMPRINT_PARAMETERS_29' "$page" | grep -q 'v=2.9.5' && exit 0
  tmp="$page.hmprint_tmp.$$"
  cp -p "$page" "$tmp" && sed '/HMPRINT_PARAMETERS_29/s/v=2\.9\.1/v=2.9.5/' "$page" > "$tmp" && mv -f "$tmp" "$page"
  exit $?
fi
[ "$count" = 0 ] || exit 1
[ "$(grep -c "id='footerButtonOK'" "$page")" = 1 ] || exit 1
cp -p "$page" "$tmp" || exit 1
LC_ALL=C awk '{print} /id=\047footerButtonOK\047/ {print "      puts \"  s += \\\"<td style=\047text-align:center; vertical-align:middle;\047><div class=\047FooterButton\047 onclick=\047var w=window.open(String(),String.fromCharCode(95,98,108,97,110,107)); if(!w) return; var j=document.createElement(String.fromCharCode(115,99,114,105,112,116)); j.src=&quot;/addons/print/parameters-print.js?v=2.9.5&quot;; j.onload=function(){try{window.HMPrintParameters(w);}catch(e){w.close();alert(e.message);}j.parentNode.removeChild(j);}; j.onerror=function(){w.close();alert(&quot;Druckfunktion konnte nicht geladen werden.&quot;);j.parentNode.removeChild(j);}; document.head.appendChild(j);\047>Drucken</div></td>\\\"; /* HMPRINT_PARAMETERS_29 */\""}' "$page" > "$tmp" || exit 1
[ "$(grep -c "$marker" "$tmp")" = 1 ] || exit 1
mv -f "$tmp" "$page"
