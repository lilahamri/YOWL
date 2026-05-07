import React from "react";
import { useNavigate } from "react-router-dom";
import "./Match.css";
import photo from "../../assets/lina.jpeg";

export default function Match3() {
  const navigate = useNavigate();

  return (
    <div className="match-page">
      <div className="profile-card">
        <img src={photo} alt="profil" className="profile-photo" />

        <div className="profile-info">
          <h2>Lina, 29</h2>
          <p>📍 À 1 km</p>

          <h3>🔥 MES DRAPEAUX ROUGES</h3>
          <ul className="redflags">
            <li>Parler pendant les films</li>
            <li>Écrire en caps lock</li>
            <li>Faire du bruit en mangeant</li>
            <li>Capricorne ascendant Capricorne</li>
          </ul>

          <div className="buttons">
            <button className="btn nope" onClick={() => navigate("/match4")}>
              NOPE
            </button>
            <button className="btn match" onClick={() => navigate("/match-popup-lina")}>MATCH</button>
          </div>
        </div>
      </div>
    </div>
  );
}