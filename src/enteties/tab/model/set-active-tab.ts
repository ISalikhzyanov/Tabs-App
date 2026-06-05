import { sample } from "effector";

import { $tabs } from "./store";

import {
    setActiveTab,
    tabsStateChanged,
} from "./events";

import type {
    TabsState,
} from "./types";

/**
 * Переключает активную вкладку.
 */
sample({
    clock: setActiveTab,

    source: $tabs,

    fn: (
        state,
        tabId,
    ): TabsState => {
        const tabExists =
            state.tabs.some(
                (tab) =>
                    tab.id === tabId,
            );

        /**
         * Защита от некорректного id.
         */
        if (!tabExists) {
            return state;
        }

        /**
         * Защита от лишних обновлений.
         */
        if (
            state.activeTabId === tabId
        ) {
            return state;
        }

        return {
            ...state,
            activeTabId: tabId,
        };
    },

    target: tabsStateChanged,
});