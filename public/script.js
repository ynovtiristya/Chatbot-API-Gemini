const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// URL API backend
const API_URL = "http://localhost:3000/generate-text";

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // tampilkan pesan user
  appendMessage('user', userMessage);
  input.value = '';

  // tampilkan pesan "thinking..." sementara
  const thinkingMsg = appendMessage('bot', '🤖 Gemini is thinking...');

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt: userMessage })
    });

    const data = await res.json();

    // ganti pesan thinking dengan balasan AI
    updateMessage(thinkingMsg, data.response);

  } catch (err) {
    updateMessage(thinkingMsg, "⚠ Error: gagal menghubungi server");
  }
});

// fungsi menambah pesan ke chat
function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg; // return elemen untuk bisa di-update
}

// fungsi memperbarui pesan (untuk mengganti thinking -> response)
function updateMessage(element, newText) {
  element.textContent = newText;
  chatBox.scrollTop = chatBox.scrollHeight;
}
