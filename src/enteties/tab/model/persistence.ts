import { sample } from "effector";

import {
    hydrateTabs,
    tabsStateChanged,
} from "./events";

import {
    loadTabsFx,
    saveTabsFx,
} from "./effects";

/**
 * Загружаем состояние вкладок
 * при старте приложения.
 */
sample({
    clock: hydrateTabs,
    target: loadTabsFx,
});

/**
 * Сохраняем состояние после
 * любого изменения вкладок.
 */
sample({
    clock: tabsStateChanged,
    target: saveTabsFx,
});

/**
 * Если данных нет,
 * будет создано дефолтное состояние
 * на следующем шаге.
 */