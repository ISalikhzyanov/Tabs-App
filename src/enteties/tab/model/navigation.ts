import { sample } from "effector";

import { $activeTab } from "./selectors";

import {
    navigateRequested,
} from "./navigation.events";

/**
 * Синхронизирует активную вкладку
 * с системой маршрутизации.
 */
sample({
    clock: $activeTab,

    filter: Boolean,

    fn: (tab) => tab.path,

    target: navigateRequested,
});