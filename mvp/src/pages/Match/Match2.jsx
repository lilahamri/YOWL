import React from "react";
import { useNavigate } from "react-router-dom";
import "./Match.css";
import photo from "../../assets/emma.jpeg";

export default function Match2() {
  const navigate = useNavigate();

  return (
    <div className="match-page">
      <div className="profile-card">
        <img src={photo} alt="profil" className="profile-photo" />

        <div className="profile-info">
          <h2>Emma, 24</h2>
          <p>📍 À 5 km</p>

          <h3>🔥 MES DRAPEAUX ROUGES</h3>
          <ul className="redflags">
            <li>Raconter sa vie sur Snapchat</li>
            <li>Mettre 3h à répondre</li>
            <li>Détester les chiens</li>
            <li>Dire “on se capte”</li>
          </ul>

          <div className="buttons">
            <button className="btn nope" onClick={() => navigate("/match3")}>
              NOPE
            </button>
            <button className="btn match" onClick={() => navigate("/match-popup-emma")}>MATCH</button>
          </div>
        </div>
      </div>
    </div>
  );
}