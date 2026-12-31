/* ==========================================================================
   AI ASSISTANT CHATBOT — API-Key Ready + Smart Local Fallback
   --------------------------------------------------------------------------
   HOW TO ENABLE LIVE AI RESPONSES:
   1. Paste your OpenAI / Groq / OpenRouter API key into `CHATBOT_CONFIG.apiKey`.
   2. Update `endpoint` and `model` if using Groq or another OpenAI-compatible API.
      - OpenAI: https://api.openai.com/v1/chat/completions  (model: "gpt-4o-mini")
      - Groq:   https://api.groq.com/openai/v1/chat/completions (model: "llama-3.1-8b-instant")
   3. While `apiKey` is empty, the assistant automatically runs in smart local
      fallback mode with accurate answers about Rohan Bhandari.
   ========================================================================== */

const CHATBOT_CONFIG = {
  apiKey: "",
  endpoint: "https://api.openai.com/v1/chat/completions",
  model: "gpt-4o-mini",
  systemPrompt:
    "You are Rohan's AI Assistant on the personal portfolio of Rohan Bhandari, an AI/ML Intern and Machine Learning Developer. Answer concisely, warmly, and accurately about his skills (Python, Scikit-Learn, TensorFlow/PyTorch, Pandas, NumPy, SQL, FastAPI/Flask, HTML/CSS/JS), his featured project (Student Salary Prediction System — an end-to-end ML regression pipeline), his AI/ML internship, and how to contact him.",
  profile: {
    name: "Rohan Bhandari",
    role: "AI/ML Intern & Machine Learning Developer",
    email: "bhandarirohan379@gmail.com",
    availability: "Open to AI/ML internships, junior ML roles, and data-driven projects."
  }
};

(function () {
  'use strict';

  const root = document.querySelector('[data-chatbot]');
  if (!root) return;

  const panel = root.querySelector('[data-chat-panel]');
  const toggleBtn = root.querySelector('[data-chat-toggle]');
  const closeBtn = root.querySelector('[data-chat-close]');
  const messagesEl = root.querySelector('[data-chat-messages]');
  const chipsEl = root.querySelector('[data-chat-chips]');
  const form = root.querySelector('[data-chat-form]');
  const input = root.querySelector('[data-chat-input]');
  const modeEl = root.querySelector('[data-chat-mode]');
  const externalOpenBtns = document.querySelectorAll('[data-chat-open]');

  const history = [];
  let isOpen = false;
  let isBusy = false;

  const hasLiveKey = () => Boolean(CHATBOT_CONFIG.apiKey && CHATBOT_CONFIG.apiKey.trim());

  if (modeEl) {
    modeEl.textContent = hasLiveKey() ? 'Online · Live AI' : 'Online · Smart Mode';
  }

  /* ---------- UI Helpers ---------- */
  function appendMessage(role, text) {
    const div = document.createElement('div');
    div.className = `msg msg--${role}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'msg msg--bot typing';
    div.setAttribute('aria-label', 'Assistant is typing');
    div.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function openChat() {
    if (isOpen) return;
    isOpen = true;
    root.classList.add('is-open');
    panel.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.setAttribute('aria-label', 'Close AI assistant chat');
    if (messagesEl.children.length === 0) {
      appendMessage(
        'bot',
        `Hi! I'm Rohan's AI Assistant. Ask me about Rohan's ML skills, his Student Salary Prediction System, or how to get in touch.`
      );
    }
    setTimeout(() => input.focus(), 60);
  }

  function closeChat() {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove('is-open');
    panel.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Open AI assistant chat');
  }

  /* ---------- Smart Local Fallback Engine ---------- */
  function getLocalReply(rawText) {
    const q = rawText.toLowerCase();

    if (/(salary|prediction|project|regression|featured|model work|work)/.test(q)) {
      return (
        "Rohan's featured project is the Student Salary Prediction System — an end-to-end machine learning regression pipeline built with Python, Scikit-Learn, Pandas, and NumPy.\n\n" +
        "It engineers features from academic performance, skills, internships, and specialization, compares multiple regression algorithms using 5-fold cross-validation (R² & RMSE), and wraps the best model in an interactive prediction workflow."
      );
    }

    if (/(skill|stack|tech|python|library|libraries|framework|ml|ai|tool)/.test(q)) {
      return (
        "Rohan's core toolkit spans three areas:\n" +
        "• Machine Learning & AI: Scikit-Learn, TensorFlow/PyTorch, Supervised & Unsupervised Learning, Feature Engineering, Model Evaluation.\n" +
        "• Programming & Data: Python, SQL, Pandas, NumPy, Matplotlib/Seaborn, Git & GitHub.\n" +
        "• Deployment & Web: FastAPI, Flask, REST APIs, HTML5, CSS3, JavaScript."
      );
    }

    if (/(contact|email|hire|reach|linkedin|github|kaggle|opportunity|intern)/.test(q)) {
      return (
        `Rohan is currently ${CHATBOT_CONFIG.profile.availability}\n\n` +
        `You can reach him directly at ${CHATBOT_CONFIG.profile.email}, use the Contact form on this page, or connect via GitHub, LinkedIn, Kaggle, and X in the Contact section.`
      );
    }

    if (/(who|about|rohan|background|experience|education|journey)/.test(q)) {
      return (
        "Rohan Bhandari is an AI/ML Intern & Machine Learning Developer focused on turning raw data into reliable predictive models. He combines strong data preprocessing and feature engineering with clean Python engineering and API deployment."
      );
    }

    if (/(hi|hello|hey|namaste|greetings)/.test(q)) {
      return "Hello! Ask me anything about Rohan's ML projects, technical stack, internship journey, or how to reach him.";
    }

    return (
      "Great question! I can tell you about Rohan's ML & Python skills, how his Student Salary Prediction System works, his internship experience, or how to contact him. Try one of the quick prompts below!"
    );
  }

  /* ---------- Live API Fetch (OpenAI / Groq compatible) ---------- */
  async function fetchLiveReply(userText) {
    const messages = [
      { role: 'system', content: CHATBOT_CONFIG.systemPrompt },
      ...history.slice(-8),
      { role: 'user', content: userText }
    ];

    const res = await fetch(CHATBOT_CONFIG.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${CHATBOT_CONFIG.apiKey.trim()}`
      },
      body: JSON.stringify({
        model: CHATBOT_CONFIG.model,
        messages,
        temperature: 0.6,
        max_tokens: 300
      })
    });

    if (!res.ok) {
      throw new Error(`API error (${res.status})`);
    }
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error('Empty API response');
    return reply;
  }

  /* ---------- Message Flow ---------- */
  async function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;

    isBusy = true;
    appendMessage('user', trimmed);
    history.push({ role: 'user', content: trimmed });
    input.value = '';

    const typingNode = showTyping();

    try {
      let reply;
      if (hasLiveKey()) {
        reply = await fetchLiveReply(trimmed);
      } else {
        await new Promise((r) => setTimeout(r, 420));
        reply = getLocalReply(trimmed);
      }
      typingNode.remove();
      appendMessage('bot', reply);
      history.push({ role: 'assistant', content: reply });
    } catch {
      typingNode.remove();
      const fallback = getLocalReply(trimmed);
      appendMessage('bot', fallback);
      history.push({ role: 'assistant', content: fallback });
    } finally {
      isBusy = false;
    }
  }

  /* ---------- Events ---------- */
  toggleBtn.addEventListener('click', () => (isOpen ? closeChat() : openChat()));
  if (closeBtn) closeBtn.addEventListener('click', closeChat);

  externalOpenBtns.forEach((btn) => {
    btn.addEventListener('click', () => openChat());
  });

  if (chipsEl) {
    chipsEl.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip-btn');
      if (!chip) return;
      sendMessage(chip.textContent || '');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeChat();
  });
})();
