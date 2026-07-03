async function sendMessage() {
    const input = document.getElementById('chat-input').value;
  
    const res = await fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: input })
    });
  
    const data = await res.json();
    const chatbox = document.getElementById('chatbox');
    chatbox.innerHTML += `<p><b>You:</b> ${input}</p>`;
    chatbox.innerHTML += `<p><b>Bot:</b> ${data.reply}</p>`;
    document.getElementById('chat-input').value = '';
  }
  