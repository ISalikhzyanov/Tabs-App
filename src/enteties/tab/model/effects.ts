import { createEffect } from "effector";

import {
    loadTabsState,
    saveTabsState,
} from "./storage";

/**
 * Загружает состояние вкладок
 * из localStorage.
 */
export const loadTabsFx =
    createEffect(
        loadTabsState,
    );

/**
 * Сохраняет состояние вкладок
 * в localStorage.
 */
export const saveTabsFx =
    createEffect(
        saveTabsState,
    );