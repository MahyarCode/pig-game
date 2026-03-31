import React, { type ReactNode } from "react";
import { useState } from "react";
import { GameContext } from "./Context";

const GameContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	return <GameContext.Provider>{children}</GameContext.Provider>;
};

export default GameContextProvider;
