import { type ReactNode, useState } from "react";
import type { SpeedType } from "../utils/types";
import { SpeedContext } from "./SpeedContext";

export const SpeedContextProvider = ({ children } : { children: ReactNode }) => {
    const [speed, setSpeed] = useState<SpeedType>(0.5);

    return (
        <SpeedContext.Provider value={{ speed, setSpeed }}>
            {children}
        </SpeedContext.Provider>
    );
}