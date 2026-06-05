import {
    useEffect,
} from "react";
import {hydrateTabs} from "../../enteties/tab/model/events.ts";



/**
 * Инициирует восстановление вкладок
 * при старте приложения.
 */
export function TabsProvider({children}: React.PropsWithChildren) {
    useEffect(() => {
        hydrateTabs();
    }, []);

    return children;
}