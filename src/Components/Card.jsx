import React from "react";
import CardUi from "./CardUi";

const Card = ({ Task, deleteHandler }) => {
    return (
        <div className="h-screen overflow-scroll scrollbar-hide border-l border-zinc-200 p-4 flex flex-col gap-2 w-1/2">
            <h1 className="text-2xl font-bold mb-4 text-zinc-900">
                Your Tasks
            </h1>
            {Task.length === 0
                ? (
                    <p className="text-zinc-600">
                        No tasks available. Please add a task.
                    </p>
                )
                : (
                    Task.map((task) => (
                        <CardUi
                            key={task.id}
                            id={task.id} 
                            name={task.name}
                            description={task.description}
                            deleteHandler={deleteHandler}
                        />
                    ))
                )}
        </div>
    );
};

export default Card;
