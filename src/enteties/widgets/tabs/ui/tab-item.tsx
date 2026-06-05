

import { useUnit } from "effector-react";
import type {Tab} from "../../../tab/model/types.ts";
import {closeTab} from "../../../tab/model/events.ts";


type Props = {
    data: Tab;
    closable: boolean;
};

/**
 * Шаблон вкладки DevExtreme Tabs.
 */
export function TabItem({data, closable}: Props) {
    const close =
        useUnit(closeTab);

    return (
        <div className="flex items-center gap-2">
      <span className="truncate">
        {data.title}
      </span>

            {closable && (
                <button
                    type="button"
                    onClick={(event) => {
                        event.stopPropagation();

                        close(data.id);
                    }}
                >
                    ×
                </button>
            )}
        </div>
    );
}