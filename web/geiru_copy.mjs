/** Put text on the clipboard. True if it worked. Browsers only allow the first way on https or this computer. */
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* try the old way */ }
  const box = document.createElement("textarea");
  box.value = text; box.style.cssText = "position:fixed;opacity:0";
  document.body.append(box); box.select();
  try { return document.execCommand("copy"); } catch { return false; } finally { box.remove(); }
}
