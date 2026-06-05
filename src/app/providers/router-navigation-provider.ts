import {
    useEffect,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import {
    createWatch,
} from "effector";
import {navigateRequested} from "../../enteties/tab/model/navigation.events.ts";


/**
 * Выполняет навигацию,
 * инициированную доменной моделью.
 */
export function RouterNavigationProvider() {
    const navigate =
        useNavigate();

    useEffect(() => {
        const unwatch =
            createWatch({
                unit: navigateRequested,

                fn: (path) => {
                    navigate(path);
                },
            });

        return () => {
            unwatch();
        };
    }, [navigate]);

    return null;
}