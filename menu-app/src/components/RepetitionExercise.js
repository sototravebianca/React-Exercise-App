import React, { useState} from "react";

export default function RepetitionExercise({ name, goHome }) {
    const [count, setCount] = useState(0);


return (
    <div>
        <h2>{name}</h2>
        <h3>Repetitions: {count}</h3>
        <button onClick={() => setCount(count + 1)}>
            Add Rep
        </button>
        
        <button onClick={() => setCount(0)} style={{ margin: 5 }}>
        Reset
      </button>

      <br />

      <button onClick={goHome} style={{ marginTop: 15 }}>
        Return to Home
      </button>
    </div>
);
}