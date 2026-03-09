import React from "react";
import Tervehdys from "./Tervehdys";
import Infolista from "./infolista";

function Kayttajakortti(props) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <Tervehdys nimi={props.nimi} />
      <Infolista taulukko={props.lista} />
    </div>
  );
}

export default Kayttajakortti;
