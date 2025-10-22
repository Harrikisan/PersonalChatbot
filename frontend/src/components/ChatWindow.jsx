import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { chatWithPosemono } from '../services/api';

function ChatWindow({ role }) {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = { sender: 'You', text: message };
    setChat((prev) => [...prev, userMessage]);

    const data = await chatWithPosemono(role, message);
    const botMessage = { sender: role, text: data.reply };
    setChat((prev) => [...prev, botMessage]);
    setMessage('');
  };

  return (
    <div className="flex flex-column">
      <div
        className="p-3 mb-3 overflow-auto chat-box"
        style={{
          height: '320px',
          borderRadius: '10px',
          backgroundColor: '#1e1e2f',
          border: '1px solid #2c2c3b',
        }}
      >
        {chat.length === 0 ? (
          <p className="text-center text-500">Start chatting with {role}</p>
        ) : (
          chat.map((msg, i) => (
            <div
              key={i}
              className={`p-2 my-2 border-round max-w-20rem line-height-3 shadow-2 ${
                msg.sender === 'You'
                  ? 'ml-auto bg-blue-500 text-white'
                  : 'mr-auto bg-gray-800 text-300'
              }`}
            >
              <strong className="text-xs block mb-1 text-400">
                {msg.sender}
              </strong>
              <span>{msg.text}</span>
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2">
        <InputText
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 p-inputtext-sm bg-gray-900 text-white border-round"
        />
        <Button
          label="Send"
          icon="pi pi-send"
          onClick={handleSend}
          className="p-button-sm p-button-primary"
        />
      </div>
    </div>
  );
}

export default ChatWindow;
