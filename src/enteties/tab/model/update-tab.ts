import { sample } from "effector";

import { $tabs } from "./store";

import {
    updateTab,
    tabsStateChanged,
} from "./events";

import type {
    TabsState,
} from "./types";

/**
 * Обновляет данные активной вкладки.
 */
sample({
    clock: updateTab,

    source: $tabs,

    fn: (
        state,
        payload,
    ): TabsState => ({
        ...state,

        tabs: state.tabs.map(
            (tab) =>
                tab.id ===
                state.activeTabId
                    ? {
                        ...tab,
                        title:
                        payload.title,
                        path:
                        payload.path,
                    }
                    : tab,
        ),
    }),

    target: tabsStateChanged,
});