  const chatWindow = document.getElementById('chatWindow');
  const userInput = document.getElementById('userInput');
  const sendBtn = document.getElementById('sendBtn');

  // Different AI replies
  const aiReplies = [
    "Got it! I can help you filter candidates. What role are you hiring for?",
    "Sure! Tell me the skills you are looking for in a candidate.",
    "Okay! Are you hiring for a remote or on-site position?",
    "Interesting! I can show you the top profiles for this role.",
    "Let's find the best talent for your team. Which department is this for?"
  ];

  function appendMessage(text, isUser) {
    const wrapper = document.createElement('div');
    wrapper.className = 'message ' + (isUser ? 'user' : 'ai');
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    if (!isUser) {
      const emoji = document.createElement('div');
      emoji.className = 'emoji';
      emoji.textContent = '🤖';
      bubble.appendChild(emoji);
    }
    const content = document.createElement('div');
    content.className = 'text';
    content.textContent = text;
    bubble.appendChild(content);
    wrapper.appendChild(bubble);
    chatWindow.appendChild(wrapper);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  function getRandomReply() {
    return aiReplies[Math.floor(Math.random() * aiReplies.length)];
  }

  sendBtn.addEventListener('click', () => {
    const val = userInput.value.trim();
    if (!val) return;

    // User message
    appendMessage(val, true);
    userInput.value = '';

    // AI reply after short delay
    setTimeout(() => {
      appendMessage(getRandomReply(), false);
    }, 700);
  });

  userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendBtn.click();
  });


   const prev = document.querySelector('.nav-btn.prev');
  const next = document.querySelector('.nav-btn.next');
  const container = document.getElementById('cardsContainer');

  prev.addEventListener('click', () => {
    container.scrollBy({ left: -280, behavior: 'smooth' });
  });
  next.addEventListener('click', () => {
    container.scrollBy({ left: 280, behavior: 'smooth' });
  });

  