(function () {
  const CHATBOT_URL = "http://127.0.0.1:8000";

  // Estilos
  const style = document.createElement("style");
  style.innerHTML = `
    #chatbot-btn {
      position: fixed; bottom: 24px; right: 24px;
      background: #2563eb; color: white;
      border: none; border-radius: 50%;
      width: 56px; height: 56px;
      font-size: 24px; cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      z-index: 9999;
    }
    #chatbot-box {
      display: none;
      position: fixed; bottom: 90px; right: 24px;
      width: 340px; height: 480px;
      background: white; border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.15);
      flex-direction: column;
      z-index: 9999; overflow: hidden;
    }
    #chatbot-header {
      background: #2563eb; color: white;
      padding: 16px; font-weight: bold; font-size: 15px;
    }
    #chatbot-messages {
      flex: 1; overflow-y: auto;
      padding: 16px; display: flex;
      flex-direction: column; gap: 8px;
    }
    .msg-user {
      align-self: flex-end; background: #2563eb;
      color: white; padding: 8px 12px;
      border-radius: 12px 12px 0 12px; max-width: 80%;
    }
    .msg-bot {
      align-self: flex-start; background: #f1f5f9;
      color: #1e293b; padding: 8px 12px;
      border-radius: 12px 12px 12px 0; max-width: 80%;
    }
    #chatbot-input-area {
      display: flex; padding: 12px; gap: 8px;
      border-top: 1px solid #e2e8f0;
    }
    #chatbot-input {
      flex: 1; padding: 8px 12px;
      border: 1px solid #e2e8f0; border-radius: 8px;
      outline: none; font-size: 14px;
    }
    #chatbot-send {
      background: #2563eb; color: white;
      border: none; border-radius: 8px;
      padding: 8px 14px; cursor: pointer;
      font-size: 14px;
    }
  `;
  document.head.appendChild(style);

  // HTML
  document.body.innerHTML += `
    <button id="chatbot-btn">💬</button>
    <div id="chatbot-box">
      <div id="chatbot-header">Asistente</div>
      <div id="chatbot-messages"></div>
      <div id="chatbot-input-area">
        <input id="chatbot-input" type="text" placeholder="Escribe un mensaje..." />
        <button id="chatbot-send">Enviar</button>
      </div>
    </div>
  `;

  // Lógica
  const btn = document.getElementById("chatbot-btn");
  const box = document.getElementById("chatbot-box");
  const input = document.getElementById("chatbot-input");
  const send = document.getElementById("chatbot-send");
  const messages = document.getElementById("chatbot-messages");
  let history = [];

  btn.onclick = () => {
    box.style.display = box.style.display === "flex" ? "none" : "flex";
  };

  function addMessage(role, text) {
    const div = document.createElement("div");
    div.className = role === "user" ? "msg-user" : "msg-bot";
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    addMessage("user", text);
    history.push({ role: "user", content: text });

    try {
      const res = await fetch(`${CHATBOT_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json();
      addMessage("assistant", data.response);
      history.push({ role: "assistant", content: data.response });
    } catch (e) {
      addMessage("assistant", "Error al conectar con el servidor.");
    }
  }

  send.onclick = sendMessage;
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
})();