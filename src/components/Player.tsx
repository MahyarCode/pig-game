import { motion } from "framer-motion";
import { useContext } from "react";
import { GameContext } from "./store/Context";
import type { Player } from "./store/Context";

const Player: React.FC<{ playerId: string }> = ({ playerId }) => {
	const ctx = useContext(GameContext);
	if (!ctx) return;

	const { players, currentScore, activePlayerIndex, gameOver, winnerId } = ctx;

	const activePlayerId: string = players[activePlayerIndex].id;
	const isActive = playerId === activePlayerId;

	const playerIndex = players.findIndex((player: Player) => player.id === playerId);

	const { name, totalScore } = players[playerIndex];

	let isWinnerPlayer: boolean | undefined = undefined;
	if (winnerId && gameOver) {
		isWinnerPlayer = true;
	}

	return (
		<>
			<motion.div
				animate={{
					backgroundColor:
						isWinnerPlayer && isActive ? "#90EE90" : isActive ? `#f0a3b1` : `#b7828c`,
				}}
				transition={{ duration: 0.35, ease: "easeInOut" }}
				className={`grid grid-rows-3 grid-cols-1 justify-center`}
			>
				<h1 className={`mt-18 text-4xl text-center`}>{name}</h1>
				<p className={`text-7xl text-center`}>{totalScore}</p>
				<div className={`grid grid-cols-5 grid-rows-4`}>
					<motion.div
						animate={{
							backgroundColor: isActive ? `#C7365F` : `#86334a`,
						}}
						transition={{ duration: 0.35, ease: "easeInOut" }}
						className={`col-start-2 col-span-3 w-full row-start-1 row-span-2 box-border rounded-xl shadow-2xl`}
					>
						<motion.p
							animate={{ color: isActive ? `#ffff` : `#808080` }}
							transition={{ duration: 0.35, ease: "easeInOut" }}
							className={`${isActive ? "text-white" : "text-mist-300"} text-center text-sm mt-2 mb-2`}
						>
							CURRENT
						</motion.p>
						<motion.p
							animate={{ color: isActive ? `#ffff` : `#808080` }}
							transition={{ duration: 0.35, ease: "easeInOut" }}
							className={`${isActive ? "text-white" : "text-mist-300"} text-center text-4xl`}
						>
							{isActive ? currentScore : 0}
						</motion.p>
					</motion.div>
				</div>
			</motion.div>
		</>
	);
};

export default Player;
