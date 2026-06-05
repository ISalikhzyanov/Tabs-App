import { sample } from "effector";

import { loadTabsFx } from "./effects";

import { tabsHydrated } from "./events";

import {
    createDefaultTab,
    DEFAULT_TAB_PATH,
    DEFAULT_TAB_TITLE,
} from "./constants";

import { ROUTES_REGISTRY } from "./routes-registry";

import type {
    Tab,
    TabsState,
} from "./types";

/**
 * Проверяет существование маршрута
 * в актуальной конфигурации приложения.
 *
 * @param path - маршрут вкладки.
 */
function isValidRoute(
    path: string,
): boolean {
    return ROUTES_REGISTRY.has(path);
}

/**
 * Заменяет некорректную вкладку
 * на стартовую страницу.
 *
 * Требование ТЗ:
 * если маршрут отсутствует в приложении,
 * вкладка должна быть заменена на "/".
 */
function normalizeTab(
    tab: Tab,
): Tab {
    if (isValidRoute(tab.path)) {
        return tab;
    }

    return {
        ...tab,
        title: DEFAULT_TAB_TITLE,
        path: DEFAULT_TAB_PATH,
    };
}

/**
 * Создает стартовое состояние.
 */
function createInitialState():
    TabsState {
    const tab =
        createDefaultTab();

    return {
        tabs: [tab],
        activeTabId: tab.id,
    };
}

/**
 * Проверяет корректность состояния,
 * загруженного из localStorage.
 */
function normalizeState(
    state: TabsState,
): TabsState {
    const tabs =
        state.tabs.map(
            normalizeTab,
        );

    /**
     * После нормализации список вкладок
     * не должен быть пустым.
     */
    if (!tabs.length) {
        return createInitialState();
    }

    const activeTabExists =
        tabs.some(
            (tab) =>
                tab.id ===
                state.activeTabId,
        );

    return {
        tabs,

        activeTabId:
            activeTabExists
                ? state.activeTabId
                : tabs[0].id,
    };
}

/**
 * Восстанавливает состояние вкладок
 * после загрузки из localStorage.
 */
sample({
    clock: loadTabsFx.doneData,

    fn: (state) => {
        if (!state) {
            return createInitialState();
        }

        return normalizeState(
            state,
        );
    },

    target: tabsHydrated,
});