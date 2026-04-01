import { createContext } from "react";

export type Player = {
	id: string;
	name: string;
	totalScore: number;
};

export interface playerContext {
	players: Player[];
	activePlayerIndex: 0 | 1;
	randomNumber: number;
	currentScore: number;
	gameOver: boolean;
	winnerId: string | null;

	roll: () => void;
	hold: () => void;
	reset: () => void;
}

export const GameContext = createContext<playerContext | undefined>(undefined);
