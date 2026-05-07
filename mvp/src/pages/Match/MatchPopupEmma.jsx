import React from "react";
import { useNavigate } from "react-router-dom";
import "./MatchPopup.css";
import emma from "../../assets/emma.jpeg";

export default function MatchPopupEmma() {
  const navigate = useNavigate();

  return (
    <div className="match-popup-page">
      <div className="match-popup-card">

        <h1 className="match-title">C'EST UN</h1>
        <h2 className="match-subtitle">MATCH !</h2>

        <div className="match-photos">
          <img src={emma} className="photo-left" alt="emma" />
          <div className="match-icon">⚡</div>
          <div className="photo-circle">
            <span className="photo-name">Emma</span>
          </div>
        </div>

        <div className="match-box">
          <p className="match-box-title">VOUS DÉTESTEZ TOUS LES DEUX</p>
          <p className="match-box-flag">🔥 Raconter sa vie sur Snapchat</p>
        </div>

        <button className="btn-discuss" onClick={() => navigate("/chat-emma")}>COMMENCER À DISCUTER</button>
        <p className="continue-text" onClick={() => navigate("/match3")}>
          CONTINUER À SWIPER →
        </p>
      </div>
    </div>
  );
}