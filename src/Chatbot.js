import React, { useState } from "react";

function Chatbot() {
  const [active, setActive] = useState(false);

  return (
    <div className="chatbot-container">
      <div className="chatbot-toggle" onClick={() => setActive((a) => !a)}>
        💬
      </div>
      {active && (
        <div className="chatbot-window active">
          <div className="chat-close" onClick={() => setActive(false)}>
            &times;
          </div>
          <div>Chatbot content here...</div>
        </div>
      )}
    </div>
  );
}

export default Chatbot;