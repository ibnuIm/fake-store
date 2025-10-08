import { atom } from "jotai";

export const sidebarAtom = atom(false);

export const closeSidebarAtom = atom(null, (_, set) => {
  set(sidebarAtom, false);
});

export const toggleSidebarAtom = atom(null, (get, set) => {
  set(sidebarAtom, !get(sidebarAtom));
});
