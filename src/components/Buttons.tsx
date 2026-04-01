import React, { useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GameContext } from "./store/Context";

const Buttons: React.FC = () => {
	const gameCTX = useContext(GameContext);

	if (!gameCTX) return;

	const { gameOver } = gameCTX;

	console.log(gameCTX.players);

	return (
		<>
			<div className="absolute w-full h-full grid items-center justify-center grid-rows-10">
				<button
					onClick={gameCTX.reset}
					className="bg-white/50 rounded-4xl p-1 text-xl row-start-0"
				>
					♻️ New Game
				</button>
				<AnimatePresence>
					{gameCTX.randomNumber !== 0 && gameCTX.randomNumber !== 1 && (
						<motion.div
							initial={{ opacity: 0, scale: 0.5 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.5 }}
							transition={{ duration: 0.3, ease: "easeInOut" }}
							className="row-start-4 grid justify-center"
						>
							<img
								src={`/dice-${gameCTX.randomNumber}.png`}
								className="h-30 rounded-2xl "
							/>
						</motion.div>
					)}
				</AnimatePresence>

				<button
					onClick={gameCTX.roll}
					disabled={gameOver}
					className={`${gameOver ? "text-transparent" : "bg-white/50"} rounded-4xl p-1 text-xl row-start-6`}
				>
					🎲 Roll
				</button>
				<button
					onClick={gameCTX.hold}
					disabled={gameOver}
					className={`${gameOver ? "text-transparent" : "bg-white/50 "} rounded-4xl p-1 text-xl row-start-7`}
				>
					↔️ Hold
				</button>
			</div>
		</>
	);
};

export default Buttons;
