import { useUnit } from "effector-react";


import { TabItem } from "./tab-item";
import {$tabs} from "../../../tab/model/store.ts";
import {createTab, setActiveTab} from "../../../tab/model/events.ts";
import {$activeTabIndex} from "../../../tab/model/selectors.ts";
import {Tabs} from "devextreme-react";

/**
 * Панель вкладок приложения.
 */
export function TabsBar() {
    const tabsState =
        useUnit($tabs);

    const activeIndex =
        useUnit(
            $activeTabIndex,
        );

    const create =
        useUnit(createTab);

    const activate =
        useUnit(setActiveTab);

    return (
        <div className="flex items-center border-b">
            <div className="flex-1 overflow-hidden">
                <Tabs
                    items={
                        tabsState.tabs
                    }
                    keyExpr="id"
                    selectedIndex={
                        activeIndex
                    }
                    onItemClick={(
                        event,
                    ) => {
                        activate(
                            event.itemData!.id!,
                        );
                    }}
                    itemRender={(tab) => (
                        <TabItem
                            data={tab}
                            closable={
                                tabsState.tabs
                                    .length > 1
                            }
                        />
                    )}
                />
            </div>

            <button
                type="button"
                className="h-9 w-9 border-l text-lg"
                onClick={() => create()}
            >
                +
            </button>
        </div>
    );
}