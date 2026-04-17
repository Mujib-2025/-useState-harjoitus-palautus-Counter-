import React, { StrictMode, useState } from "react";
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

  const [count, setCount] = useState(0);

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

      {}
      <h1>Laskuri</h1>

      <LaskuriNaytto count={count} />

      <KasvatusPainike onClick={() => setCount(count + 1)} />
      <VahennysPainike onClick={() => setCount(count - 1)} />
      <NollausPainike onClick={() => setCount(0)} />
      <TuplaKasvatusPainike onClick={() => setCount(count + 2)} />
    </div>
  );
}

function LaskuriNaytto({ count }) {
  return <h2>Count: {count}</h2>;
}

function KasvatusPainike({ onClick }) {
  return <button onClick={onClick}>kasvatus</button>;
}

function VahennysPainike({ onClick }) {
  return <button onClick={onClick}>vähennys</button>;
}

function NollausPainike({ onClick }) {
  return <button onClick={onClick}>Nollaus</button>;
}

function TuplaKasvatusPainike({ onClick }) {
  return <button onClick={onClick}>tuplaKasvatus</button>;
}

export default App;
