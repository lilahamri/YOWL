import React from "react";
import { useNavigate } from "react-router-dom";
import "./MatchPopup.css";
import maya from "../../assets/maya.jpeg";

export default function MatchPopupMaya() {
  const navigate = useNavigate();

  return (
    <div className="match-popup-page">
      <div className="match-popup-card">

        <h1 className="match-title">C'EST UN</h1>
        <h2 className="match-subtitle">MATCH !</h2>

        <div className="match-photos">
          <img src={maya} className="photo-left" alt="maya" />
          <div className="match-icon">⚡</div>
          <div className="photo-circle">
            <span className="photo-name">Maya</span>
          </div>
        </div>

        <div className="match-box">
          <p className="match-box-title">VOUS DÉTESTEZ TOUS LES DEUX</p>
          <p className="match-box-flag">🔥 Oublier les anniversaires</p>
        </div>

        <button className="btn-discuss" onClick={() => navigate("/chat-maya")}>COMMENCER À DISCUTER</button>
        <p className="continue-text" onClick={() => navigate("/match")}>
          CONTINUER À SWIPER →
        </p>
      </div>
    </div>
  );
}