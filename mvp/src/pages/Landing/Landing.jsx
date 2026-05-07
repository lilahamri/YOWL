import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="page-center">
      <div className="phone-frame">

        
        <div className="logo-card">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2c1.2 3.1-1 4.9-2.1 6.1C8.6 9.4 8 10.5 8 12a4 4 0 0 0 8 0c0-1.5-.6-2.6-1.9-3.9C13 6.9 10.8 5.1 12 2Z"
              stroke="white"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M12 11c.6 1.4-.5 2.2-1 2.8-.3.4-.5.8-.5 1.2a1.5 1.5 0 0 0 3 0c0-.4-.2-.8-.5-1.2-.5-.6-1.6-1.4-1-2.8Z"
              stroke="white"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        
        <h1 className="title">
          Red<span>Flag</span>
        </h1>

        
        <p className="subtitle">
          La seule app de dating basée sur ce que tu <span>détestes</span>
        </p>

        
        <div className="divider">
          <span className="line" />
          <span className="dot" />
          <span className="line" />
        </div>

        
        <button className="btn primary" onClick={() => navigate("/signup")}>
          S’INSCRIRE
        </button>

        
        <button className="btn secondary" onClick={() => navigate("/match")}>
          SE CONNECTER
        </button>

        <p className="conditions">
          En continuant, tu acceptes nos <br />
          <a className="conditions-link">Conditions d’utilisation</a>
        </p>

        <p className="system">● NEGATIVE DATING SYSTEM ●</p>
      </div>
    </div>
  );
}