import React from "react";
import { useNavigate } from "react-router-dom";
import "./Match.css";
import photo from "../../assets/maya.jpeg";

export default function Match4() {
  const navigate = useNavigate();

  return (
    <div className="match-page">
      <div className="profile-card">
        <img src={photo} alt="profil" className="profile-photo" />

        <div className="profile-info">
          <h2>Maya, 31</h2>
          <p>📍 À 7 km</p>

          <h3>🔥 MES DRAPEAUX ROUGES</h3>
          <ul className="redflags">
            <li>Avoir une obsession foot</li>
            <li>Envoyer “???” après 2 min</li>
            <li>Prendre 40 photos par minute</li>
            <li>Oublier les anniversaires</li>
          </ul>

          <div className="buttons">
            <button className="btn nope" onClick={() => navigate("/match")}>
              NOPE
            </button>
            <button className="btn match" onClick={() => navigate("/match-popup-maya")}>MATCH</button>
          </div>
        </div>
      </div>
    </div>
  );
}