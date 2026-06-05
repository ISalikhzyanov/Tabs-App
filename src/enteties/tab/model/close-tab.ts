import { sample } from "effector";

import { $tabs } from "./store";

import {
    closeTab,
    tabsStateChanged,
} from "./events";

import type {
    Tab,
    TabsState,
} from "./types";

/**
 * Возвращает вкладку, которая должна стать активной
 * после удаления текущей.
 */
function getNextActiveTab(
    tabs: Tab[],
    removedIndex: number,
): Tab | null {
    return (
        tabs[removedIndex - 1] ??
        tabs[removedIndex] ??
        null
    );
}

sample({
    clock: closeTab,

    source: $tabs,

    fn: (
        state,
        tabId,
    ): TabsState => {
        /**
         * Последнюю вкладку закрывать запрещено.
         */
        if (state.tabs.length === 1) {
            return state;
        }

        const removedIndex =
            state.tabs.findIndex(
                (tab) => tab.id === tabId,
            );

        if (removedIndex === -1) {
            return state;
        }

        const nextTabs =
            state.tabs.filter(
                (tab) => tab.id !== tabId,
            );

        /**
         * Закрывается неактивная вкладка.
         */
        if (
            state.activeTabId !== tabId
        ) {
            return {
                ...state,
                tabs: nextTabs,
            };
        }

        const nextActiveTab =
            getNextActiveTab(
                nextTabs,
                removedIndex,
            );

        return {
            tabs: nextTabs,
            activeTabId:
                nextActiveTab?.id ??
                nextTabs[0].id,
        };
    },

    target: tabsStateChanged,
});