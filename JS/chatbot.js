(function () {
  "use strict";

  const knowledgeBase = [
    {
      terms: ["hello", "hi", "hey"],
      answer: "Hi! I am Wally, Wallace's portfolio assistant. Ask me about skills, projects, services, availability, or contact details."
    },
    {
      terms: ["skill", "stack", "technology", "tech", "language", "tool"],
      answer: "Wallace works with HTML5, CSS3, JavaScript, responsive design, accessibility, animation, performance optimization, and data-driven interfaces.",
      link: ["skills.html", "View the skills page"]
    },
    {
      terms: ["project", "work", "portfolio", "built", "case study"],
      answer: "Featured work includes this portfolio, an e-commerce landing page, and interactive JavaScript applications with validation and polished user flows.",
      link: ["projects.html", "Explore projects"]
    },
    {
      terms: ["service", "offer", "help", "do you do"],
      answer: "Wallace helps with responsive websites, UI improvements, debugging, performance tuning, accessibility, and interactive front-end features."
    },
    {
      terms: ["contact", "email", "hire", "reach", "available", "collaborate"],
      answer: "The fastest way to start a conversation is the contact form. Share your goals, timeline, and what you need built.",
      link: ["contact.html", "Open contact form"]
    },
    {
      terms: ["about", "who", "background", "experience"],
      answer: "Wallace is a front-end developer and IT professional who combines clean code, visual design, and practical problem solving.",
      link: ["about.html", "Read about Wallace"]
    },
    {
      terms: ["price", "cost", "rate", "budget"],
      answer: "Project pricing depends on scope, complexity, and timeline. Send the brief through Contact for a tailored conversation."
    },
    {
      terms: ["blog", "article", "write", "learn"],
      answer: "The blog covers practical web development topics including responsive design, JavaScript quality, accessibility, and performance.",
      link: ["blog.html", "Read the blog"]
    },
    {
      terms: ["thank", "thanks"],
      answer: "You are welcome. I am here whenever you need a quick answer."
    }
  ];

  const quickQuestions = [
    ["Skills", "What technologies do you use?"],
    ["Projects", "What projects have you built?"],
    ["Services", "What services do you offer?"],
    ["Contact", "How can I contact you?"]
  ];

  function findAnswer(message) {
    const normalized = message.toLowerCase();
    return knowledgeBase.find((entry) => entry.terms.some((term) => normalized.includes(term))) || {
      answer: "I do not have that answer yet. Try asking about skills, projects, services, or contact details.",
      link: ["faq.html", "Browse frequently asked questions"]
    };
  }

  function addMessage(container, text, type, link) {
    const message = document.createElement("div");
    message.className = `chatbot-message chatbot-message-${type}`;
    message.textContent = text;
    if (link) {
      const anchor = document.createElement("a");
      anchor.href = link[0];
      anchor.textContent = link[1];
      message.appendChild(document.createTextNode(" "));
      message.appendChild(anchor);
    }
    container.appendChild(message);
    container.scrollTop = container.scrollHeight;
  }

  function initChatbot() {
    if (document.getElementById("portfolioChatbot")) return;

    const root = document.createElement("aside");
    root.id = "portfolioChatbot";
    root.className = "portfolio-chatbot";
    root.innerHTML = `
      <div class="chatbot-panel" hidden>
        <div class="chatbot-heading">
          <div><strong>Wally AI</strong><span>Portfolio assistant</span></div>
          <button class="chatbot-close" type="button" aria-label="Close assistant">&times;</button>
        </div>
        <div class="chatbot-messages" aria-live="polite"></div>
        <div class="chatbot-quick-replies"></div>
        <form class="chatbot-form">
          <label class="sr-only" for="chatbotQuestion">Ask a question</label>
          <input id="chatbotQuestion" type="text" placeholder="Ask about the portfolio..." autocomplete="off">
          <button type="submit" aria-label="Send question">Send</button>
        </form>
      </div>
      <button class="chatbot-launcher" type="button" aria-expanded="false" aria-controls="portfolioChatbot" aria-label="Open Wally AI assistant">AI</button>
    `;
    document.body.appendChild(root);

    const panel = root.querySelector(".chatbot-panel");
    const launcher = root.querySelector(".chatbot-launcher");
    const close = root.querySelector(".chatbot-close");
    const messages = root.querySelector(".chatbot-messages");
    const form = root.querySelector(".chatbot-form");
    const input = root.querySelector("#chatbotQuestion");
    const quickReplies = root.querySelector(".chatbot-quick-replies");

    addMessage(messages, "Hi! Ask me a frequent question about Wallace's work.", "bot");

    quickQuestions.forEach(([label, question]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => answerQuestion(question));
      quickReplies.appendChild(button);
    });

    function openChat() {
      panel.hidden = false;
      launcher.setAttribute("aria-expanded", "true");
      input.focus();
    }

    function closeChat() {
      panel.hidden = true;
      launcher.setAttribute("aria-expanded", "false");
    }

    function answerQuestion(question) {
      const response = findAnswer(question);
      addMessage(messages, question, "user");
      window.setTimeout(() => addMessage(messages, response.answer, "bot", response.link), 250);
    }

    launcher.addEventListener("click", () => (panel.hidden ? openChat() : closeChat()));
    close.addEventListener("click", closeChat);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const question = input.value.trim();
      if (!question) return;
      input.value = "";
      answerQuestion(question);
    });
  }

  document.addEventListener("DOMContentLoaded", initChatbot);
})();
