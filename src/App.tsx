import { useState } from "react";

function App() {
  const [contador, setContador] = useState(0);

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        maxWidth: "600px",
        margin: "60px auto",
        padding: "0 20px",
      }}
    >
      <h1>Mi primera app</h1>
      <p>Haz clic en el botón:</p>
      <button onClick={() => setContador(contador + 1)}>
        Me hiciste clic {contador} veces
      </button>
    </div>
  );
}

export default App;
