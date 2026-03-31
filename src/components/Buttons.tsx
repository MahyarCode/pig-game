import React from "react";
import { AnimatePresence, motion } from "framer-motion";

const Buttons: React.FC<{
	hold: () => void;
	roll: () => void;
	dice: number;
	reset: () => void;
}> = ({ hold, roll, dice, reset }) => {
	return (
		<>
			<div className="absolute w-full h-full grid items-center justify-center grid-rows-10">
				<button onClick={reset} className="bg-white/50 rounded-4xl p-1 text-xl row-start-0">
					♻️ New Game
				</button>
				<AnimatePresence>
					{dice !== 0 && dice !== 1 && (
						<motion.div
							initial={{ opacity: 0, scale: 0.5 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.5 }}
							transition={{ duration: 0.3, ease: "easeInOut" }}
							className="row-start-4 grid justify-center"
						>
							{/* FIXME fix the picture */}
							<img src={`/dice-1.png`} className="h-30 rounded-2xl " />
						</motion.div>
					)}
				</AnimatePresence>

				<button onClick={roll} className="bg-white/50 rounded-4xl p-1 text-xl row-start-6">
					🎲 Roll
				</button>
				<button onClick={hold} className="bg-white/50 rounded-4xl p-1 text-xl row-start-7">
					↔️ Hold
				</button>
			</div>
		</>
	);
};

export default Buttons;
