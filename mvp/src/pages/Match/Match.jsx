import React from "react";
import { useNavigate } from "react-router-dom";
import "./Match.css";
import photo from "../../assets/sarah.jpeg";

export default function Match() {
  const navigate = useNavigate();

  return (
    <div className="match-page">
      <div className="profile-card">
        <img src={photo} alt="profil" className="profile-photo" />

        <div className="profile-info">
          <h2>Sarah, 27</h2>
          <p>📍 À 3 km</p>

          <h3>🔥 MES DRAPEAUX ROUGES</h3>
          <ul className="redflags">
            <li>Pizza à l’ananas</li>
            <li>Marcheurs lents</li>
            <li>Applaudir dans l’avion</li>
            <li>Mastication bruyante</li>
          </ul>

          <div className="buttons">
            <button className="btn nope" onClick={() => navigate("/match2")}>
              NOPE
            </button>
            <button className="btn match" onClick={() => navigate("/match-popup-sarah")}>
              MATCH
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}