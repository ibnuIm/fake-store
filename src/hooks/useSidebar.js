import { useAtomValue, useSetAtom } from "jotai";
import { sidebarAtom, closeSidebarAtom, toggleSidebarAtom } from "../jotai/sidebarAtoms.js";

export const useSidebar = () => {
  const isOpen = useAtomValue(sidebarAtom);
  const close = useSetAtom(closeSidebarAtom);
  const toggle = useSetAtom(toggleSidebarAtom);

  return { isOpen, close, toggle };
};
