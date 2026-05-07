import React from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="auth">
      <div className="auth-frame">

        <button className="back-btn" onClick={() => navigate("/")}>
          ← Retour
        </button>

        <div className="logo-card">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2c1.2 3.1-1 4.9-2.1 6.1C8.6 9.4 8 10.5 8 12a4 4 0 0 0 8 0c0-1.5-.6-2.6-1.9-3.9C13 6.9 10.8 5.1 12 2Z"
              stroke="white"
              strokeWidth="1.7"
            />
            <path
              d="M12 11c.6 1.4-.5 2.2-1 2.8-.3.4-.5.8-.5 1.2a1.5 1.5 0 0 0 3 0c0-.4-.2-.8-.5-1.2-.5-.6-1.6-1.4-1-2.8Z"
              stroke="white"
              strokeWidth="1.7"
            />
          </svg>
        </div>

        <h1 className="auth-title">Bon retour</h1>
        <p className="auth-sub">Connecte‑toi pour continuer à détester</p>

        <div className="input-group">
          <label>EMAIL</label>
          <input type="email" placeholder="ton@email.com" />
        </div>

        <div className="input-group">
          <label>MOT DE PASSE</label>
          <div className="password-wrapper">
            <input type="password" placeholder="•••••••" />
          </div>
        </div>

        <p className="forgot">Mot de passe oublié ?</p>


        <button className="btn primary" onClick={() => navigate("/match")}>
          SE CONNECTER
        </button>

        <p className="switch">
          Pas encore de compte ?{" "}
          <span onClick={() => navigate("/signup")}>S’inscrire</span>
        </p>

        <p className="secure">● SECURE AUTHENTICATION ●</p>

      </div>
    </div>
  );
}