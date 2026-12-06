export function createDialogue() {
  const d = {
    name: "",
    text: "",
    until: 0,
    sticky: false,
  };
  d.show = function (name, text, seconds, sticky) {
    d.name = name;
    d.text = text;
    d.until = performance.now() / 1000 + (seconds || 6);
    d.sticky = !!sticky;
  };
  d.showSticky = function (name, text) {
    d.show(name, text, 9999, true);
  };
  d.clear = function () {
    d.text = "";
    d.name = "";
    d.sticky = false;
  };
  d.visible = function () {
    if (!d.text) return false;
    if (d.sticky) return true;
    return performance.now() / 1000 < d.until;
  };
  d.dismiss = function () {
    if (!d.sticky) d.clear();
  };
  return d;
}
