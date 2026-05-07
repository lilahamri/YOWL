import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Step.css";

export default function Step3() {
  const navigate = useNavigate();

  const hatesList = [
    "Pizza à l’ananas", "Applaudir dans l’avion", "Culture influenceur", "Crypto Bros",
    "Gens du matin", "Petite conversation", "Réunions inutiles",
    "Marcheurs lents", "Mastication bruyante", "Films Marvel",
    "Dire “Adultère”", "Embouteillages", "Café froid", "Spoilers",
  ];

  const [selected, setSelected] = useState([]);

  const toggleHate = (item) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((h) => h !== item));
    } else {
      if (selected.length < 10) setSelected([...selected, item]);
    }
  };

  const canContinue = selected.length >= 3;

  return (
    <div className="step-page">
      <div className="step-frame">

        <div className="step-header">
          <p className="step-progress-text">ÉTAPE 3/3</p>
          <div className="step-progress-bar">
            <div className="bar bar-100"></div>
          </div>
          <p className="step-percent">100%</p>
        </div>


        <div className="step-icon-fire">
          <i>🔥</i>
        </div>


        <h1 className="step-title">TES HAINES</h1>
        <p className="step-sub">Choisis 3 à 10 drapeaux rouges</p>
        <p className="step-counter">{selected.length}/10 sélectionnés</p>


        <div className="hate-grid">
          {hatesList.map((h, i) => (
            <button
              key={i}
              className={selected.includes(h) ? "hate-btn active" : "hate-btn"}
              onClick={() => toggleHate(h)}
            >
              {h}
            </button>
          ))}
        </div>


        <button
          className={canContinue ? "btn primary" : "btn disabled"}
          disabled={!canContinue}
          onClick={() => {
            if (canContinue) navigate("/match");
          }}
        >
          COMMENCER À HAÏR →
        </button>

        <button className="btn back" onClick={() => navigate("/signup/step2")}>
          RETOUR
        </button>

      </div>
    </div>
  );
}