import * as React from "react";

function Tervehdys({ nimi }) {
  console.log(`Nimi: ${nimi}`); //Selaimen konsoliin tulostuu Nimi: Ville
  return <p>Hei {nimi}!</p>;
}

export default Tervehdys;
