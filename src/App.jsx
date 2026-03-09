import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Infolista from "./infolista";
import Linkkilista from "./Linkkilista";
import Kayttajakortti from "./Kayttajakortti";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

function App() {
  console.log("Onpa React Jännää");

  const luku1 = 2;
  const luku2 = 2;
  const summa = luku1 + luku2;
  const teksti = `${summa} = ${luku1} + ${luku2}`;

  const tiedot = ["React", "JavaScript", "CSS"];

  const linkit = [
    { id: 1, nimi: "Google", url: "https://google.com" },
    { id: 2, nimi: "React", url: "https://react.dev" },
  ];

  return (
    <div>
      <h1>Hello World</h1>

      <p>Summa on: {summa}</p>

      <p>
        huomaatko muuttujien käyttössä jotain erilaista verrattuna tavalliseen
        Javascriptiin? {teksti}
      </p>

      <Infolista taulukko={tiedot} />

      <Linkkilista lista={linkit} />

      <Kayttajakortti nimi="Ville" lista={["React", "JavaScript", "CSS"]} />
    </div>
  );
}

export default App;
