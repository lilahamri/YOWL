import React from "react";
import { useNavigate } from "react-router-dom";
import "./MatchPopup.css";
import sarah from "../../assets/sarah.jpeg";

export default function MatchPopupSarah() {
  const navigate = useNavigate();

  return (
    <div className="match-popup-page">
      <div className="match-popup-card">

        <h1 className="match-title">C'EST UN</h1>
        <h2 className="match-subtitle">MATCH !</h2>

        <div className="match-photos">
          <img src={sarah} className="photo-left" alt="sarah" />
          <div className="match-icon">⚡</div>
          <div className="photo-circle">
            <span className="photo-name">Sarah</span>
          </div>
        </div>

        <div className="match-box">
          <p className="match-box-title">VOUS DÉTESTEZ TOUS LES DEUX</p>
          <p className="match-box-flag">🔥 Pizza à l’ananas</p>
        </div>

        <button className="btn-discuss"onClick={() => navigate("/chat-sarah")}>COMMENCER À DISCUTER</button>
   

        <p className="continue-text" onClick={() => navigate("/match2")}>
          CONTINUER À SWIPER →
        </p>
      </div>
    </div>
  );
}