import React from "react";
import Player from "./Player";
import Buttons from "./Buttons";
import GameContextProvider from "./store/GameContextProvider";

const Game: React.FC = () => {
	return (
		<>
			<div className={`grid grid-cols-8 grid-rows-10 h-screen`}>
				<div className={`col-start-2 col-span-6 row-start-2 row-span-8`}>
					<div
						className={`relative grid grid-cols-2 h-full w-full font-nunito rounded-2xl`}
					>
						<GameContextProvider>
							<Player playerId="p1" />
							<Buttons />
							<Player playerId="p2" />
						</GameContextProvider>
					</div>
				</div>
			</div>
		</>
	);
};

export default Game;
