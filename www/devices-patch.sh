#!/bin/sh
page="${1:-/www/webui/webui.js}"
[ -f "$page" ] || exit 1
marker='HMPRINT_DEVICES_28'
tmp="$page.hmprint_tmp.$$"
trap 'rm -f "$tmp"' EXIT
trap 'exit 1' HUP INT TERM
count=$(grep -c "$marker" "$page")
if [ "$2" = uninstall ]; then
 [ "$count" = 0 ] && exit 0
 [ "$count" = 1 ] || exit 1
 cp -p "$page" "$tmp" && LC_ALL=C sed '/HMPRINT_DEVICES_28/d' "$page" > "$tmp" && mv -f "$tmp" "$page"
 exit $?
fi
if [ "$count" = 1 ]; then
  grep 'HMPRINT_DEVICES_28' "$page" | grep -q 'v=2.9.5' && exit 0
  grep 'HMPRINT_DEVICES_28' "$page" | grep -Eq 'v=2\.(8\.[123]|9\.[23])' || exit 1
  cp -p "$page" "$tmp" || exit 1
  LC_ALL=C sed '/HMPRINT_DEVICES_28/s/v=2\.8\.[123]/v=2.9.5/; /HMPRINT_DEVICES_28/s/v=2\.9\.[23]/v=2.9.5/; /HMPRINT_DEVICES_28/ { /hpButton.style.textAlign/! s/hpCell.appendChild(hpButton);/hpCell.style.textAlign = "center"; hpCell.style.verticalAlign = "middle"; hpButton.style.textAlign = "center"; hpCell.appendChild(hpButton);/; }' "$page" > "$tmp" || exit 1
  grep 'HMPRINT_DEVICES_28' "$tmp" | grep -q 'hpButton.style.textAlign' || exit 1
  mv -f "$tmp" "$page"
  exit $?
fi
[ "$count" = 0 ] || exit 1
[ "$(grep -c "eQ3.HomeMatic.Event.fire({type: 'DeviceListPageLoaded'});" "$page")" = 1 ] || exit 1
grep -q 'DEVICELIST_TREE_JST' "$page" && grep -q 'DEVICELIST_FLAT_JST' "$page" || exit 1
cp -p "$page" "$tmp" || exit 1
LC_ALL=C awk '/eQ3.HomeMatic.Event.fire\(\{type: \047DeviceListPageLoaded\047\}\);/ { print "    /* HMPRINT_DEVICES_28 */ try { var hpFooter = document.getElementById(\047footer\047); var hpRow = hpFooter && hpFooter.querySelector(\047table tr\047); if (hpRow && !document.getElementById(\047hmPrintDevicesButton\047)) { var hpCell = hpRow.insertCell(-1); var hpButton = document.createElement(\047div\047); hpButton.id = \047hmPrintDevicesButton\047; hpButton.className = \047FooterButton\047; hpButton.textContent = \047Drucken\047; hpButton.onclick = function() { var w = window.open(\047\047,\047_blank\047); if (!w) { alert(\047Bitte Pop-ups erlauben.\047); return; } var s = document.createElement(\047script\047); s.src = \047/addons/print/devices-print.js?v=2.9.5\047; s.onload = function() { try { window.HMPrintDevicesRender(w); } catch(e) { w.close(); alert(\047Druckfehler: \047+e.message); } s.parentNode.removeChild(s); }; s.onerror = function() { w.close(); alert(\047Druckfunktion konnte nicht geladen werden.\047); s.parentNode.removeChild(s); }; document.head.appendChild(s); }; hpCell.style.textAlign = \047center\047; hpCell.style.verticalAlign = \047middle\047; hpButton.style.textAlign = \047center\047; hpCell.appendChild(hpButton); } } catch(hpError) { if(window.console) console.warn(hpError); }" } {print}' "$page" > "$tmp" || exit 1
[ "$(grep -c "$marker" "$tmp")" = 1 ] || exit 1
cp -p "$page" "$page.hmprint_devices_org" || exit 1
mv -f "$tmp" "$page"
