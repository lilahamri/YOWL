import React from "react";
import { useNavigate } from "react-router-dom";
import "./Step.css";

export default function Step1() {
  const navigate = useNavigate();

  return (
    <div className="step-page">
      <div className="step-frame">

        <div className="step-header">
          <p className="step-progress-text">ÉTAPE 1/3</p>
          <div className="step-progress-bar">
            <div className="bar bar-33"></div>
          </div>
          <p className="step-percent">33%</p>
        </div>


        <div className="step-icon">
          <i>👤</i>
        </div>


        <h1 className="step-title">QUI ES‑TU ?</h1>
        <p className="step-sub">Commence par les bases</p>

        <div className="input-group">
          <label>PRÉNOM</label>
          <input type="text" placeholder="Ton prénom" />
        </div>

        <div className="input-group">
          <label>ÂGE</label>
          <select>
            <option>18+</option>
          </select>
        </div>

        <div className="input-group">
          <label>VILLE</label>
          <input type="text" placeholder="Paris, France" />
        </div>


        <button className="btn primary" onClick={() => navigate("/signup/step2")}>
          SUIVANT →
        </button>

      </div>
    </div>
  );
}