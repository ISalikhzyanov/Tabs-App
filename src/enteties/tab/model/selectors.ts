import { combine } from "effector";

import { $tabs } from "./store";

/**
 * Активная вкладка.
 */
export const $activeTab =
    combine(
        $tabs,
        (state) =>
            state.tabs.find(
                (tab) =>
                    tab.id ===
                    state.activeTabId,
            ) ?? null,
    );

/**
 * Индекс активной вкладки.
 */
export const $activeTabIndex =
    combine(
        $tabs,
        (state) =>
            state.tabs.findIndex(
                (tab) =>
                    tab.id ===
                    state.activeTabId,
            ),
    );