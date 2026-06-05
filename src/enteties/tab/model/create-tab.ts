import { sample } from "effector";

import {
    createTab,
    tabsStateChanged,
} from "./events";

import { createDefaultTab } from "./constants";

import { $tabs } from "./store";

/**
 * Создание вкладки.
 */
sample({
    clock: createTab,

    source: $tabs,

    fn: (state) => {
        const tab =
            createDefaultTab();

        return {
            tabs: [
                ...state.tabs,
                tab,
            ],
            activeTabId: tab.id,
        };
    },

    target: tabsStateChanged,
});