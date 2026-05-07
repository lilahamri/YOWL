import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Step.css";

export default function Step2() {
  const navigate = useNavigate();


  const [gender, setGender] = useState(null);    
  const [searchFor, setSearchFor] = useState(null); 

  return (
    <div className="step-page">
      <div className="step-frame">

        <div className="step-header">
          <p className="step-progress-text">ÉTAPE 2/3</p>
          <div className="step-progress-bar">
            <div className="bar bar-67"></div>
          </div>
          <p className="step-percent">67%</p>
        </div>

        <div className="step-icon-heart">
          <i>❤️</i>
        </div>


        <h1 className="step-title">TES PRÉFÉRENCES</h1>
        <p className="step-sub">Qui veux‑tu détester ?</p>


        <p className="section-title">JE SUIS</p>
        <div className="choice-row">
          {["HOMME", "FEMME", "AUTRE"].map((item) => (
            <button
              key={item}
              className={`choice-btn ${gender === item ? "selected" : ""}`}
              onClick={() => setGender(item)}
            >
              {item}
            </button>
          ))}
        </div>


        <p className="section-title">JE CHERCHE</p>
        <div className="choice-row">
          {["HOMMES", "FEMMES", "TOUS", "AUTRE"].map((item) => (
            <button
              key={item}
              className={`choice-btn ${searchFor === item ? "selected" : ""}`}
              onClick={() => setSearchFor(item)}
            >
              {item}
            </button>
          ))}
        </div>


        <p className="section-title">TRANCHE D’ÂGE</p>
        <div className="input-row">
          <input type="number" placeholder="Min" />
          <input type="number" placeholder="Max" />
        </div>

        <p className="section-title">DISTANCE MAXIMALE (KM)</p>
        <input className="single-input" type="number" placeholder="50 km" />


        <button
          className="btn primary"
          onClick={() => {
            console.log("JE SUIS :", gender);
            console.log("JE CHERCHE :", searchFor);
            navigate("/signup/step3");
          }}
        >
          SUIVANT →
        </button>


        <button
          className="btn back"
          onClick={() => navigate("/signup/step1")}
        >
          RETOUR
        </button>

      </div>
    </div>
  );
}