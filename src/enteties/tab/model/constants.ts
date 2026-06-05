import { v4 as uuid } from "uuid";
import type { Tab } from "./types";

/**
 * Заголовок стартовой вкладки.
 */
export const DEFAULT_TAB_TITLE = "Начальная страница";

/**
 * Маршрут стартовой вкладки.
 */
export const DEFAULT_TAB_PATH = "/";

/**
 * Создает новую вкладку со значениями по умолчанию.
 *
 * @remarks
 * Используется в следующих сценариях:
 *
 * - первый запуск приложения;
 * - создание новой вкладки через кнопку "+" ;
 * - восстановление некорректной вкладки после reload.
 *
 * @returns Конфигурация новой вкладки.
 */
export const createDefaultTab = (): Tab => ({
    id: uuid(),
    title: DEFAULT_TAB_TITLE,
    path: DEFAULT_TAB_PATH,
});