import React, { useState, useRef } from "react";

export default function DurationExercise({ name, goHome }) {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);

    const formatTime = (totalSeconds) => {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;

        const paddedMins = String(mins).padStart(2, "0");
        const paddedSecs = String(secs).padStart(2, "0");

         return `${paddedMins}:${paddedSecs}`;
    };

    const startTimer = () => {
        if (isRunning) return;

        setIsRunning(true);
        intervalRef.current= setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);
    };

    const stopTimer = () => {
        clearInterval(intervalRef.current);
        setIsRunning(false);
    };

    const resetTimer = () => {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        setSeconds(0);
    };

   return (
    <div>
      <h2>{name}</h2>
      <h3>{formatTime(seconds)}</h3>

      {!isRunning && <button onClick={startTimer}>Start</button>}
      {isRunning && <button onClick={stopTimer}>Stop</button>}
      <button onClick={resetTimer} style={{ margin: 5 }}>
        Reset
      </button>

      <br />

      <button onClick={goHome} style={{ marginTop: 15 }}>
        Return to Home
      </button>
    </div>
    );
}