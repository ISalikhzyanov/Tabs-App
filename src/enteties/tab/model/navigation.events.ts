import { createEvent } from "effector";

/**
 * Запрос на переход по маршруту.
 *
 * Домен вкладок не знает,
 * кто именно выполнит переход.
 */
export const navigateRequested =
    createEvent<string>();