import React, { useState } from "react";
import { InputTextarea } from "primereact/inputtextarea";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { Card } from "primereact/card";
import axios from "axios";
import "./App.css";

const roles = [
  { label: "HR", value: "HR" },
  { label: "Legal", value: "Legal" },
  { label: "L1", value: "L1" },
  { label: "L2", value: "L2" },
];

function App() {
  const [role, setRole] = useState("HR");
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message) return;
    const userMsg = { sender: "You", text: message };
    setChatHistory([...chatHistory, userMsg]);
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        role,
        message,
      });
      const botMsg = { sender: role, text: res.data.reply };
      setChatHistory((prev) => [...prev, botMsg]);
    } catch (err) {
      const botMsg = { sender: "Bot", text: "Backend not reachable" };
      setChatHistory((prev) => [...prev, botMsg]);
    }

    setMessage("");
    setLoading(false);
  };

  return (
    <div className="app-container">
      <Card className="chat-card">
        <h1>Chatbot</h1>
        <Dropdown
          value={role}
          options={roles}
          onChange={(e) => setRole(e.value)}
          className="role-dropdown"
        />
        <div className="chat-window">
          {chatHistory.map((c, idx) => (
            <div key={idx} className={`chat-message ${c.sender === "You" ? "user-msg" : "bot-msg"}`}>
              <b>{c.sender}:</b> {c.text}
            </div>
          ))}
          {loading && <div className="chat-message bot-msg">Typing...</div>}
        </div>
        <InputTextarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder="Type your message..."
          className="message-input"
        />
        <Button
          label="Send"
          icon="pi pi-send"
          onClick={sendMessage}
          className="send-btn"
        />
      </Card>
    </div>
  );
}

export default App;
