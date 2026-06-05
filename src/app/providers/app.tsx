import {TabsProvider} from "./tabs-provider.ts";
import {RouterProvider} from "react-router-dom";
import {router} from "./router.tsx";

export function App() {
    return (
        <TabsProvider>
            <RouterProvider router={router} />
        </TabsProvider>
    );
}