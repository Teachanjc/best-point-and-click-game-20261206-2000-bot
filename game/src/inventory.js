import { ITEM_NAMES } from "./config.js";

export function createInventory() {
  const inv = {
    items: ["key", "oil"],
    selected: null,
  };
  inv.has = function (id) {
    return inv.items.includes(id);
  };
  inv.add = function (id) {
    if (!inv.has(id)) inv.items.push(id);
  };
  inv.remove = function (id) {
    inv.items = inv.items.filter((x) => x !== id);
    if (inv.selected === id) inv.selected = null;
  };
  inv.toggle = function (id) {
    inv.selected = inv.selected === id ? null : id;
  };
  inv.slotAt = function (x, y) {
    if (y < 648 || y > 712) return null;
    for (let i = 0; i < inv.items.length; i++) {
      const sx = 470 + i * 110;
      if (x >= sx && x <= sx + 96) return inv.items[i];
    }
    return null;
  };
  inv.names = ITEM_NAMES;
  return inv;
}
