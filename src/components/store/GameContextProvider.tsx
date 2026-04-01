import React, { useCallback, useState, type ReactNode } from "react";
import type { Player, playerContext } from "./Context";
import { GameContext } from "./Context";

const GameContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [players, setPlayers] = useState<Player[]>([
		{ id: "p1", name: "Player 1", totalScore: 0 },
		{ id: "p2", name: "Player 2", totalScore: 0 },
	]);
	const [activePlayerIndex, setActivePlayerIndex] = useState<0 | 1>(0);
	const [currentScore, setCurrentScore] = useState<number>(0);
	const [randomNumber, setRandomNumber] = useState<number>(0);
	const [gameOver, setGameOver] = useState<boolean>(false);
	const [winnerId, setWinnerId] = useState<string | null>(null);

	const roll = useCallback(() => {
		const generatedNumber = Math.floor(Math.random() * 6) + 1;

		if (generatedNumber === 1) {
			setCurrentScore(0);
			setActivePlayerIndex((prev) => (prev === 0 ? 1 : 0));
			setRandomNumber(0);
		} else {
			setCurrentScore((prev) => prev + generatedNumber);
			setRandomNumber(generatedNumber);
		}
	}, []);

	const hold = useCallback(() => {
		const playersTemp = [...players];
		playersTemp[activePlayerIndex].totalScore += currentScore;

		if (playersTemp[activePlayerIndex].totalScore >= 20) {
			setWinnerId(playersTemp[activePlayerIndex].id);
			setGameOver(true);
			setRandomNumber(0);
		} else {
			setPlayers(playersTemp);
			setActivePlayerIndex((prev) => (prev === 0 ? 1 : 0));
			setCurrentScore(0);
		}
	}, [players, currentScore, activePlayerIndex]);

	const reset = useCallback(() => {
		const playersTemp = [...players];
		playersTemp.map((player) => (player.totalScore = 0));

		setPlayers(playersTemp);
		setCurrentScore(0);
		setActivePlayerIndex(0);
		setRandomNumber(0);
		setGameOver(false);
		setWinnerId(null);
	}, [players]);

	const ctx: playerContext = {
		players,
		activePlayerIndex,
		randomNumber,
		currentScore,
		gameOver,
		winnerId,
		roll,
		hold,
		reset,
	};

	return <GameContext.Provider value={ctx}>{children}</GameContext.Provider>;
};

export default GameContextProvider;
