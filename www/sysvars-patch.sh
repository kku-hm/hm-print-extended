#!/bin/sh
# Patch only the installed WebUI, never ship a replacement page.
page="${1:-/www/rega/pages/tabs/control/sysvars.htm}"
backup="${page}.hmprint_org"
case "$2" in
uninstall)
  if [ -f "$backup" ] && grep -q 'HMPRINT_SV_BUTTON' "$page"; then
    mv -f "$backup" "$page" || exit 1
  fi
  exit 0 ;;
esac
[ -f "$page" ] || exit 1
if grep -q 'HMPRINT_SV_BUTTON' "$page"; then
  grep 'window.HMPrintSV = function' "$page" | grep -q 'v=2.9.5' && exit 0
  tmp="$page.hmprint_tmp.$$"
  cp -p "$page" "$tmp" && sed '/window.HMPrintSV = function/s/v=2\.7\.2/v=2.9.5/' "$page" > "$tmp" && mv -f "$tmp" "$page"
  exit $?
fi
[ ! -e "$backup" ] || { echo 'hm-print SV: unexpected backup; skipped' >&2; exit 1; }
grep -q 'sysvarsListTable' "$page" || exit 1
# Match the footer reset button, not the filter menu.
[ "$(grep -c 'FooterButton.*footerBtnResetFilter' "$page")" = 1 ] || exit 1
tmp="${page}.hmprint_tmp.$$"
trap 'rm -f "$tmp"' EXIT HUP INT TERM
cp -p "$page" "$tmp" || exit 1
awk '/FooterButton.*footerBtnResetFilter/ { print; print "    s += \"<td style=\047text-align:center; vertical-align:middle;\047><div class=\047FooterButton\047 onclick=\047window.HMPrintSV();\047>Drucken</div></td>\"; // HMPRINT_SV_BUTTON"; next } /setFooter\(s\);/ { print; print "  window.HMPrintSV = function() { var w = window.open(\047\047,\047_blank\047); if (!w) { alert(\047Bitte Pop-ups erlauben.\047); return; } var script = document.createElement(\047script\047); script.src = \047/addons/print/sysvars-print.js?v=2.9.5\047; script.onload = function() { if (typeof window.HMPrintSVRender === \047function\047) { try { window.HMPrintSVRender(w); } catch (e) { w.close(); alert(\047Druckfehler: \047 + e.message); } } else { w.close(); alert(\047Druckfunktion fehlt.\047); } }; script.onerror = function() { w.close(); alert(\047Druckfunktion konnte nicht geladen werden.\047); }; document.getElementsByTagName(\047head\047)[0].appendChild(script); };"; next } { print }' "$page" > "$tmp" || exit 1
[ "$(grep -c 'window.HMPrintSV = function()' "$tmp")" = 1 ] || exit 1
cp -p "$page" "$backup" || exit 1
mv -f "$tmp" "$page" || { rm -f "$backup"; exit 1; }
