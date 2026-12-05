import { createContext, useContext } from "react";

/**
 * The app shell's top bar, where a page renders its header (PageHeader
 * portals into it). Null outside a shell, where PageHeader renders in place.
 */
export const HeaderSlot = createContext<HTMLElement | null>(null);

export const useHeaderSlot = () => useContext(HeaderSlot);
