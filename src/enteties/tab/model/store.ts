import { createStore } from "effector";

import { createDefaultTab } from "./constants";

import {
    restoreTabs, tabsHydrated,
    tabsStateChanged,
} from "./events";

import type { TabsState } from "./types";

const initialTab = createDefaultTab();

const initialState: TabsState = {
    tabs: [initialTab],
    activeTabId: initialTab.id,
};

/**
 * Source of Truth для механизма вкладок.
 */
export const $tabs =
    createStore<TabsState>(initialState)

        .on(
            tabsStateChanged,
            (_, state) => state,
        )

        .on(
            restoreTabs,
            (_, state) => state,
        )
        .on(
            tabsHydrated,
            (_, state) => state,
        )