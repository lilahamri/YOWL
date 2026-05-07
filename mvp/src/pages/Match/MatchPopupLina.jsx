import React from "react";
import { useNavigate } from "react-router-dom";
import "./MatchPopup.css";
import lina from "../../assets/lina.jpeg";

export default function MatchPopupLina() {
  const navigate = useNavigate();

  return (
    <div className="match-popup-page">
      <div className="match-popup-card">

        <h1 className="match-title">C'EST UN</h1>
        <h2 className="match-subtitle">MATCH !</h2>

        <div className="match-photos">
          <img src={lina} className="photo-left" alt="lina" />
          <div className="match-icon">⚡</div>
          <div className="photo-circle">
            <span className="photo-name">Lina</span>
          </div>
        </div>

        <div className="match-box">
          <p className="match-box-title">VOUS DÉTESTEZ TOUS LES DEUX</p>
          <p className="match-box-flag">🔥 Parler pendant les films</p>
        </div>

        <button className="btn-discuss" onClick={() => navigate("/chat-lina")}>COMMENCER À DISCUTER</button>
        <p className="continue-text" onClick={() => navigate("/match4")}>
          CONTINUER À SWIPER →
        </p>
      </div>
    </div>
  );
}