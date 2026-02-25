import React, { useState } from "react";
import DurationExercise from "./components/DurationExercise";
import RepetitionExercise from "./components/RepetitionExercise";

export default function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    { name: "Push Ups", type: "repetition" },
    { name: "Squats", type: "repetition" },
    { name: "Plank", type: "duration" },
    { name: "Wall Sit", type: "duration" }
  ];

  return (
    <div 
    style={{ 
      paddingTop: 40,
      textAlign: "center",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
     }}
     >
      <h1>Exercise Menu</h1>

      {/* MENU */}
      {!selectedExercise &&
      exercises.map((exercise) => (
        <button
        key={exercises.name}
        onClick={() => setSelectedExercise(exercise)}
        style={{ margin: 10, padding: 10}}
        >
          {exercise.name}
        </button>
      ))}

          {/* REPETITION EXERCISE */}
          {selectedExercise?.type === "repetition" && (
            <RepetitionExercise
            name={selectedExercise.name}
            goHome={() => setSelectedExercise(null)}
            />
          )}

          {/* DURATION EXERCISE*/}
          {selectedExercise?.type === "duration" && (
            <DurationExercise
            name={selectedExercise.name}
            goHome={() => setSelectedExercise(null)}
            />
          )}
        </div>
  );
}