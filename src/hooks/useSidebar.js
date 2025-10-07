import { useAtomValue, useSetAtom } from "jotai";
import { sidebarAtom, openSidebarAtom, closeSidebarAtom, toggleSidebarAtom } from "../jotai/sidebarAtoms.js";

export const useSidebar = () => {
  const isOpen = useAtomValue(sidebarAtom);
  const open = useSetAtom(openSidebarAtom);
  const close = useSetAtom(closeSidebarAtom);
  const toggle = useSetAtom(toggleSidebarAtom);

  return { isOpen, open, close, toggle };
};
