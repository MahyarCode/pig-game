import { createContext } from "react";

type Player = {
	id: number;
	name: string;
	totalScore: number;
};

interface playerContext {
	players: Player[];
	activePlayerIndex: 0 | 1;
	currentScore: number;
	gameOver: boolean;
	winnerId: number | null;

	roll: () => void;
	hold: () => void;
	restart: () => void;
}

export const GameContext = createContext<playerContext | undefined>(undefined);
