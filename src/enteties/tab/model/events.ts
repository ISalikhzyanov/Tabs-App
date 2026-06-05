import { createEvent } from "effector";

import type { TabsState } from "./types";

/**
 * Создает новую вкладку.
 */
export const createTab = createEvent();

/**
 * Закрывает вкладку.
 */
export const closeTab = createEvent<string>();

/**
 * Активирует вкладку.
 */
export const setActiveTab = createEvent<string>();

/**
 * Обновляет активную вкладку.
 */
export const updateTab = createEvent<{
    title: string;
    path: string;
}>();

/**
 * Открывает маршрут через меню.
 */
export const openRoute = createEvent<{
    path: string;
    title: string;
}>();

/**
 * Восстанавливает состояние вкладок.
 */
export const restoreTabs =
    createEvent<TabsState>();

/**
 * Сохраняет состояние вкладок.
 */
export const persistTabs = createEvent();

/**
 * Внутреннее событие изменения состояния вкладок.
 *
 * @internal
 */
export const tabsStateChanged =
    createEvent<TabsState>();

/**
 * Запускает процесс восстановления вкладок.
 */
export const hydrateTabs =
    createEvent();

/**
 * Состояние вкладок успешно восстановлено.
 */
export const tabsHydrated =
    createEvent<TabsState>();