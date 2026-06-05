import type { TabsState } from "./types";

/**
 * Ключ хранения вкладок.
 */
export const TABS_STORAGE_KEY =
    "app.tabs";

/**
 * Сохраняет состояние вкладок.
 *
 * @param state - состояние вкладок.
 */
export function saveTabsState(
    state: TabsState,
): void {
    localStorage.setItem(
        TABS_STORAGE_KEY,
        JSON.stringify(state),
    );
}

/**
 * Загружает состояние вкладок.
 *
 * @returns сохраненное состояние либо null.
 */
export function loadTabsState():
    | TabsState
    | null {
    try {
        const raw =
            localStorage.getItem(
                TABS_STORAGE_KEY,
            );

        return raw
            ? JSON.parse(raw)
            : null;
    } catch {
        return null;
    }
}