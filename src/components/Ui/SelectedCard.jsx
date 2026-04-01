import { FaRegUser } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import React from "react";

const SelectedCard = ({ player, handleDeleteSelectedPlayer }) => {
  return (
    <div className="flex items-center gap-6 justify-between p-10 rounded-2xl border">
      <div className="flex items-center gap-6">
        <img
          src={player.playerImg}
          alt={player.playerName}
          className="h-20 w-auto rounded-md"
        />
        <div>
          <h2 className="flex items-center gap-2 font-semibold text-xl">
            <FaRegUser /> {player.playerName}
          </h2>
          <p className="font-semibold">{player.playerType}</p>
        </div>
      </div>
      <button onClick={() => handleDeleteSelectedPlayer(player)}>
        <MdDelete className="btn text-red-500" />
      </button>
    </div>
  );
};

export default SelectedCard;
