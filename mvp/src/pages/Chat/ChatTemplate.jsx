import { useState } from "react";
import "./Chat.css";

export default function ChatTemplate({ name, image, firstMessage }) {
  const [messages, setMessages] = useState([
    { from: "her", text: firstMessage, time: "14:14" }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages(prev => [
      ...prev,
      { from: "me", text: input, time: "14:15" }
    ]);

    setInput("");
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-frame">

        <div className="chat-header">
          <img src={image} alt="" className="chat-avatar" />
          <div>
            <h3>{name}</h3>
            <span>En train de détester</span>
          </div>
        </div>


        <div className="chat-body">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`bubble ${msg.from === "me" ? "me" : "her"}`}
            >
              <p>{msg.text}</p>
              <span className="time">{msg.time}</span>
            </div>
          ))}
        </div>


        <div className="chat-input">
          <input
            type="text"
            placeholder="Écris ton message…"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button onClick={sendMessage}>➤</button>
        </div>

      </div>
    </div>
  );
}