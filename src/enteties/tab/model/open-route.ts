import { sample } from "effector";

import { $tabs } from "./store";

import {
    openRoute,
    tabsStateChanged,
} from "./events";

import type {
    TabsState,
} from "./types";

/**
 * Обновляет активную вкладку.
 *
 * @param state - текущее состояние вкладок.
 * @param title - новый заголовок вкладки.
 * @param path - новый маршрут вкладки.
 *
 * @returns Обновленное состояние вкладок.
 */
function replaceActiveTab(
    state: TabsState,
    title: string,
    path: string,
): TabsState {
    return {
        ...state,

        tabs: state.tabs.map((tab) =>
            tab.id === state.activeTabId
                ? {
                    ...tab,
                    title,
                    path,
                }
                : tab,
        ),
    };
}

/**
 * Обрабатывает переход по пункту меню.
 *
 * Реализует требования:
 *
 * - обновляется только активная вкладка;
 * - для маршрута "/" дублирование разрешено;
 * - для остальных маршрутов дублирование запрещено;
 * - если маршрут уже открыт,
 *   происходит переключение на существующую вкладку.
 */
sample({
    clock: openRoute,

    source: $tabs,

    fn: (state, route): TabsState => {
        /**
         * Для всех маршрутов кроме "/"
         * запрещаем создание дублей.
         */
        if (route.path !== "/") {
            const existedTab =
                state.tabs.find(
                    (tab) => tab.path === route.path,
                );

            /**
             * Маршрут уже открыт.
             *
             * Переключаемся на существующую вкладку.
             */
            if (existedTab) {
                return {
                    ...state,
                    activeTabId: existedTab.id,
                };
            }
        }

        /**
         * Обновляем текущую активную вкладку.
         */
        return replaceActiveTab(
            state,
            route.title,
            route.path,
        );
    },

    target: tabsStateChanged,
});