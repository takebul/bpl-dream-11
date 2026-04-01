import React, { useState } from "react";
import { FaFlag, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const Card = ({
  player,
  setCoin,
  coin,
  selectedPlayers,
  setSelectedPlayers,
}) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleChoosePlayer = () => {
    let newCoin = coin - player.price;

    if (newCoin >= 0) {
      setCoin(coin - player.price);
    } else {
      toast.error("Not enough coin to purchase this player");
      return;
    }

    toast.success(`${player.playerName} is selected`);
    setIsSelected(true);
    setSelectedPlayers([...selectedPlayers, player]);
  };

  return (
    <div className="card bg-base-100 shadow-sm">
      <figure>
        <img
          className="h-95 w-full"
          src={player.playerImg}
          alt={player.playerName}
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <FaUser />
          {player.playerName}
        </h2>

        <div className="flex justify-between items-center gap-2">
          <FaFlag />
          <p>{player.playerCountry}</p>
          <button className="btn">{player.playerType}</button>
        </div>

        <div className="divider"></div>

        <h2 className="font-bold">({player.rating})</h2>

        <div className="flex justify-between font-bold">
          <p>{player.battingStyle}</p>
          <p className="text-right">{player.bowlingStyle}</p>
        </div>

        <div className="card-actions justify-between items-center">
          <p className="font-semibold">Price: ${player.price}</p>
          <button
            onClick={handleChoosePlayer}
            disabled={isSelected}
            className="btn"
          >
            {isSelected ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
