import { atom } from "jotai";

export const sidebarAtom = atom(false);
export const openSidebarAtom = atom(null, (_, set) => {
  set(sidebarAtom, true);
});

export const closeSidebarAtom = atom(null, (_, set) => {
  set(sidebarAtom, false);
});

export const toggleSidebarAtom = atom(null, (get, set) => {
  set(sidebarAtom, !get(sidebarAtom));
});
