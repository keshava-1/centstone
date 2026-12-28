import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Send, X } from 'lucide-react';
import chatbotFaqs from '@data/chatbot.json';
import { MAX_CHATBOT_LENGTH } from '@/utils/formHelpers.js';

const CATEGORIES = ['Company', 'Services', 'Job seekers', 'Employers', 'Contact'];

const GREETING_TEXT = "Hi! Ask me about Centstone's jobs, hiring services or offices.";

const FALLBACK_TEXT =
  "Sorry, I don't have an answer for that. Please email hr@centstone.com, call (332) 255-7171, or use our Contact page.";

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'am', 'was', 'were', 'be', 'been', 'being',
  'do', 'does', 'did', 'can', 'could', 'would', 'should', 'will', 'shall', 'may', 'might',
  'to', 'of', 'in', 'on', 'at', 'for', 'from', 'by', 'with', 'about', 'into', 'through',
  'or', 'and', 'but', 'if', 'as', 'that', 'this', 'these', 'those', 'there', 'here',
  'i', 'me', 'my', 'mine', 'you', 'your', 'yours', 'we', 'our', 'ours', 'us',
  'they', 'their', 'them', 'it', 'its', 'what', 'which', 'who', 'whom', 'where',
  'when', 'why', 'how', 'have', 'has', 'had', 'not', 'no', 'yes', 'so', 'up', 'out',
  'all', 'any', 'some', 'much', 'many', 'more', 'most', 'very', 'just', 'also', 'please', 'tell', 'give',
]);

const GREETING_WORDS = new Set(['hi', 'hello', 'hey', 'greetings', 'hola', 'morning', 'afternoon', 'evening']);
const THANKS_WORDS = new Set(['thanks', 'thank', 'ty', 'thx', 'appreciate', 'cheers']);

const RESTRICTED_WORDS = new Set([
  'salary', 'salaries', 'pay', 'wage', 'wages', 'compensation', 'hourly', 'rate',
  'visa', 'visas', 'sponsorship', 'sponsor', 'h1b', 'opt', 'cpt', 'greencard',
  'fee', 'fees', 'charge', 'charges', 'pricing', 'cost',
  'guarantee', 'guarantees', 'guaranteed',
]);

const LINK_LABELS = {
  '/': 'Home',
  '/industries': 'Industries',
  '/our-clients': 'Our Clients',
  '/services': 'Services',
  '/services/contract-hiring': 'Contract Hiring',
  '/services/contract-to-direct': 'Contract-to-Direct',
  '/services/direct-hiring': 'Direct Hiring',
  '/jobs': 'Job Seekers',
  '/careers': 'Careers',
  '/employers': 'Employers',
  '/contact': 'Contact',
};

const MIN_SCORE = 3;

export function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getWords(normalizedText) {
  if (!normalizedText) return [];
  return normalizedText.split(' ').filter(Boolean);
}

export function getContentWords(normalizedText) {
  return getWords(normalizedText).filter((w) => !STOP_WORDS.has(w));
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWholePhrase(normalizedText, phrase) {
  const normPhrase = normalizeText(phrase);
  if (!normPhrase) return false;
  const pattern = new RegExp(`(?:^|\\s)${escapeRegExp(normPhrase)}(?:\\s|$)`);
  return pattern.test(normalizedText);
}

export function matchFaq(input, faqs = chatbotFaqs) {
  const normalized = normalizeText(input);
  const allWords = getWords(normalized);
  const contentWords = getContentWords(normalized);

  if (allWords.length === 0) {
    return { type: 'fallback' };
  }

  // Check polite greetings / thanks when the message has no other FAQ intent
  const nonGreeting = contentWords.filter((w) => !GREETING_WORDS.has(w) && w !== 'good');
  if (contentWords.some((w) => GREETING_WORDS.has(w)) && nonGreeting.length === 0) {
    return {
      type: 'polite',
      text: "Hello! How can I help you with Centstone's jobs, hiring services, or offices?",
    };
  }

  const nonThanks = contentWords.filter((w) => !THANKS_WORDS.has(w));
  if (contentWords.some((w) => THANKS_WORDS.has(w)) && nonThanks.length === 0) {
    return {
      type: 'polite',
      text: "You're welcome! Let me know if you have any other questions about Centstone.",
    };
  }

  // Never guess on salary, visas, fees, or job guarantees
  if (allWords.some((w) => RESTRICTED_WORDS.has(w))) {
    return { type: 'fallback' };
  }

  let bestItem = null;
  let bestScore = 0;

  for (const item of faqs) {
    let score = 0;
    const userWordSet = new Set(allWords);
    const userContentSet = new Set(contentWords);

    for (const kw of item.keywords || []) {
      const normKw = normalizeText(kw);
      if (!normKw) continue;
      if (normKw.includes(' ')) {
        if (hasWholePhrase(normalized, normKw)) {
          score += 6;
        }
      } else if (userWordSet.has(normKw)) {
        score += 3;
      }
    }

    const questionWords = getContentWords(normalizeText(item.question));
    const matchedQWords = new Set();
    for (const qw of questionWords) {
      if (userContentSet.has(qw) && !matchedQWords.has(qw)) {
        matchedQWords.add(qw);
        score += 2;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  }

  if (!bestItem || bestScore < MIN_SCORE) {
    return { type: 'fallback' };
  }

  return { type: 'faq', item: bestItem, score: bestScore };
}

function getRelatedQuestions(currentItem, faqs = chatbotFaqs) {
  const sameCategory = faqs.filter(
    (f) => f.id !== currentItem.id && f.category === currentItem.category
  );
  const others = faqs.filter(
    (f) => f.id !== currentItem.id && f.category !== currentItem.category
  );
  return [...sameCategory, ...others].slice(0, 3);
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showTopics, setShowTopics] = useState(true);
  const [messages, setMessages] = useState([
    {
      id: 'greeting',
      sender: 'bot',
      text: GREETING_TEXT,
    },
  ]);

  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const endOfMessagesRef = useRef(null);
  const typingTimerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => launcherRef.current?.focus(), 0);
  };

  const appendBotReply = (userText, directItem = null) => {
    const userMsg = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: userText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setShowTopics(false);
    setIsTyping(true);

    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);

    typingTimerRef.current = setTimeout(() => {
      const result = directItem
        ? { type: 'faq', item: directItem }
        : matchFaq(userText);

      let botMsg;
      if (result.type === 'faq') {
        const { item } = result;
        botMsg = {
          id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'bot',
          text: item.answer,
          link: item.link,
          linkLabel: LINK_LABELS[item.link] || 'View page',
          related: getRelatedQuestions(item),
        };
      } else if (result.type === 'polite') {
        botMsg = {
          id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'bot',
          text: result.text,
        };
      } else {
        botMsg = {
          id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'bot',
          text: FALLBACK_TEXT,
          link: '/contact',
          linkLabel: 'Contact',
        };
      }

      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
    }, 260);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim().slice(0, MAX_CHATBOT_LENGTH);
    if (!trimmed || isTyping) return;
    setInputValue('');
    appendBotReply(trimmed);
  };

  const handleChipClick = (item) => {
    if (isTyping) return;
    appendBotReply(item.question, item);
  };

  return (
    <>
      {/* Launcher Button (positioned above Netlify badge if present) */}
      {!isOpen && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Centstone Help chat"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          className="fixed bottom-12 right-5 sm:bottom-14 sm:right-6 z-50 w-14 h-14 rounded-full bg-[#F2101C] text-white shadow-lg hover:bg-[#D00D17] active:scale-95 transition-all duration-200 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
        >
          <MessageCircle className="w-6 h-6" aria-hidden="true" />
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <section
          role="dialog"
          aria-modal="true"
          aria-label="Centstone Help"
          className="fixed bottom-12 right-4 left-4 sm:left-auto sm:bottom-14 sm:right-6 z-50 sm:w-[380px] h-[min(72dvh,520px)] sm:h-[580px] sm:max-h-[calc(100vh-5rem)] bg-white rounded-2xl shadow-2xl border border-[#EAEAEA] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <header className="bg-[#141414] text-white px-4 py-3.5 flex items-center justify-between shrink-0 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F2101C]" aria-hidden="true" />
              <h2 className="font-sans text-[15px] font-semibold tracking-tight text-white">
                Centstone Help
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close Centstone Help"
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </header>

          {/* Messages & Topics */}
          <div
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#F7F7F7]"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-[#141414] text-white rounded-br-sm'
                      : 'bg-white text-[#252A32] border border-[#EAEAEA] rounded-bl-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.link && (
                    <div className="mt-2.5">
                      <Link
                        to={msg.link}
                        onClick={() => {
                          if (window.innerWidth < 640) setIsOpen(false);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F2101C] text-white text-[13px] font-semibold hover:bg-[#D00D17] transition-colors"
                      >
                        <span>{msg.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>

                {msg.related && msg.related.length > 0 && (
                  <div className="mt-2 flex flex-col items-start gap-1.5 max-w-[90%]">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#525c6a] px-1">
                      Related questions
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.related.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => handleChipClick(rel)}
                          className="text-left text-[12px] font-medium px-2.5 py-1.5 rounded-xl bg-white border border-[#D6D6D6] text-[#141414] hover:border-[#F2101C] hover:text-[#F2101C] transition-colors"
                        >
                          {rel.question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start" aria-label="Centstone Help is typing">
                <div className="bg-white border border-[#EAEAEA] rounded-2xl rounded-bl-sm px-3.5 py-2.5 shadow-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#141414]/60 animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#141414]/60 animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#141414]/60 animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {/* Categorized Question Chips */}
            {showTopics ? (
              <div className="pt-2 space-y-3" aria-label="Suggested questions by category">
                {CATEGORIES.map((category) => {
                  const items = chatbotFaqs.filter((f) => f.category === category);
                  if (items.length === 0) return null;
                  return (
                    <div key={category}>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#525c6a] mb-1.5 px-0.5">
                        {category}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {items.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleChipClick(item)}
                            className="text-left text-[12.5px] font-medium px-2.5 py-1.5 rounded-xl bg-white border border-[#D6D6D6] text-[#141414] hover:border-[#F2101C] hover:text-[#F2101C] transition-colors"
                          >
                            {item.question}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowTopics(true)}
                  className="text-[12px] font-semibold text-[#141414] hover:text-[#F2101C] underline underline-offset-2"
                >
                  Browse all topics
                </button>
              </div>
            )}

            <div ref={endOfMessagesRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#EAEAEA] flex items-center gap-2 shrink-0"
          >
            <label htmlFor="chatbot-input" className="sr-only">
              Ask a question about Centstone
            </label>
            <input
              ref={inputRef}
              id="chatbot-input"
              type="text"
              value={inputValue}
              maxLength={MAX_CHATBOT_LENGTH}
              onChange={(e) => setInputValue(e.target.value.slice(0, MAX_CHATBOT_LENGTH))}
              placeholder="Ask a question..."
              autoComplete="off"
              className="flex-1 min-w-0 px-3.5 py-2 text-[14px] text-[#252A32] bg-[#F7F7F7] border border-[#EAEAEA] rounded-xl focus:outline-none focus:border-[#141414] focus:bg-white transition-colors"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-[#F2101C] text-white hover:bg-[#D00D17] disabled:opacity-45 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
