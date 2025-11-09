import React from "react";

const CardUi = ({ id, name, description, deleteHandler }) => {
  return (
    <div className="relative border border-zinc-200 rounded-md p-4 mb-4">
      <h2 className="text-lg font-semibold text-zinc-800">{name}</h2>
      <p className="text-sm text-zinc-600">{description}</p>

      <span
        onClick={() => deleteHandler(id)} // ✅ Pass id
        className="absolute top-0 right-2 text-red-800 cursor-pointer"
      >
        <i className="ri-close-line"></i>
      </span>
    </div>
  );
};


export default CardUi;
