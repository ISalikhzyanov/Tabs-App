import { Outlet } from "react-router-dom";
import {TabsBar} from "../../tabs/ui/tabs-bar.tsx";
import {RouterNavigationProvider} from "../../../../app/providers/router-navigation-provider.ts";

export function AppLayout() {
    return (
        <>
            <RouterNavigationProvider />
            <div className="flex h-screen flex-col">
                <TabsBar />

                <main className="flex-1 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </>
    );
}