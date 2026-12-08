import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bot,
  Send,
  X,
  Trash2,
  Sparkles,
  ArrowUpRight,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEcosystem } from '@/context/EcosystemContext';
import { useVoiceRecognition } from '@/hooks/useVoiceRecognition';
import { playUiTone, speakElegant, stopSpeaking } from '@/utils/soundFx';
import { cn } from '@/utils/cn';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actionLink?: { label: string; to: string };
}

const SUGGESTED_QUESTIONS = [
  'What is AI Developer Society?',
  'How can I join?',
  'What domains are available?',
  'What events are upcoming?',
  'How can I participate in hackathons?',
  'How do I submit a project?',
  'Where can I find learning resources?',
];

export const AdsAiAssistant: React.FC = () => {
  const { websiteConfig, domains, events, visitorPrefs, pushToast, effectiveAnimationsEnabled } =
    useEcosystem();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: `Hello! I am ADS AI ASSISTANT (structured prototype mode). Ask me about ${websiteConfig.societyName}, our 9 technical domains, upcoming hackathons, project submissions, or joining the society.`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) {
      stopSpeaking();
      setSpeaking(false);
    }
  }, [open]);

  const generateMockReply = (query: string): Omit<ChatMessage, 'id' | 'sender'> => {
    const q = query.toLowerCase();
    if (q.includes('what is') || q.includes('society') || q.includes('about')) {
      return {
        text: `${websiteConfig.societyName} (${websiteConfig.shortName}) is a campus innovation & engineering ecosystem built around "${websiteConfig.tagline}". We connect students across 9 technical guilds to ship real AI systems, open-source software, and research.`,
        actionLink: { label: 'Explore About Us', to: '/about' },
      };
    }
    if (q.includes('join') || q.includes('recruit') || q.includes('apply') || q.includes('member')) {
      return {
        text: 'You can apply through our Recruitment Portal! Pick your preferred technical domain, attach your GitHub or portfolio samples, and track review stages from Submitted to Interview Scheduled.',
        actionLink: { label: 'Open Recruitment Portal', to: '/recruitment' },
      };
    }
    if (q.includes('domain') || q.includes('guild') || q.includes('track')) {
      return {
        text: `We operate ${domains.length} specialized guilds: ${domains
          .map((d) => d.name)
          .join(', ')}. Each guild has beginner-to-advanced roadmaps and dedicated mentors.`,
        actionLink: { label: 'Browse All 9 Domains', to: '/domains' },
      };
    }
    if (q.includes('hackathon')) {
      return {
        text: 'Our flagship 36-hour hackathon is NeuralHack 2026 (Dec 19). Register solo or form a team of 2–4 inside the Community Team Formation board!',
        actionLink: { label: 'View NeuralHack 2026', to: '/events/neuralhack-2026' },
      };
    }
    if (q.includes('event') || q.includes('workshop') || q.includes('upcoming')) {
      const upcoming = events.filter((e) => e.status === 'Upcoming' || e.status === 'Ongoing');
      return {
        text: `There are currently ${upcoming.length} upcoming/ongoing events, including ${upcoming
          .slice(0, 2)
          .map((e) => e.title)
          .join(' and ')}.`,
        actionLink: { label: 'Explore Event Calendar', to: '/events' },
      };
    }
    if (q.includes('project') || q.includes('submit')) {
      return {
        text: 'Sign in with a Student Demo account and head to Student Dashboard -> Project Submission. Submissions move through Submitted -> Under Review -> Approved -> Published in the public Showcase.',
        actionLink: { label: 'View Project Showcase', to: '/projects' },
      };
    }
    if (q.includes('resource') || q.includes('learn') || q.includes('roadmap')) {
      return {
        text: 'Visit our Resources & Learning Hub for curated tutorials across 10 categories plus interactive career roadmaps (AI/ML, Frontend, Backend, Full-Stack, Data Science, UI/UX) with progress tracking.',
        actionLink: { label: 'Open Learning Hub', to: '/resources' },
      };
    }
    if (q.includes('certificate') || q.includes('verify')) {
      return {
        text: 'You can verify any issued demo certificate (try ADS-2026-NH-0042) on our public Certificate Verification page.',
        actionLink: { label: 'Verify a Certificate', to: '/verify-certificate' },
      };
    }
    return {
      text: 'I operate in structured mock-response mode for the frontend milestone. Try asking about joining ADS, our 9 technical domains, upcoming hackathons, project submissions, or learning resources!',
    };
  };

  const handleSend = (text: string, spokenInput = false) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    playUiTone('tap', visitorPrefs.soundEffectsEnabled);

    const userMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const reply = generateMockReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-a-${Date.now()}`,
          sender: 'assistant',
          ...reply,
        },
      ]);
      setTyping(false);

      if (voiceOutputEnabled || spokenInput) {
        speakElegant(reply.text, {
          onStart: () => setSpeaking(true),
          onEnd: () => setSpeaking(false),
        });
      }
    }, 420);
  };

  const { supported: micSupported, listening, start: startMic, stop: stopMic } =
    useVoiceRecognition((transcript) => {
      handleSend(transcript, true);
    });

  const handleToggleMic = () => {
    if (listening) {
      stopMic();
      return;
    }
    if (!micSupported) {
      pushToast(
        'Voice input unavailable',
        'Your browser does not support Web Speech Recognition. Try Chrome or Edge, or type below.',
        'info'
      );
      return;
    }
    playUiTone('listen', visitorPrefs.soundEffectsEnabled);
    stopSpeaking();
    startMic();
  };

  const clearConversation = () => {
    stopSpeaking();
    setSpeaking(false);
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'assistant',
        text: 'Conversation cleared. How can ADS AI ASSISTANT help you navigate the ecosystem?',
      },
    ]);
  };

  return (
    <>
      {/* Floating Assistant Trigger */}
      <button
        type="button"
        onClick={() => {
          playUiTone('tap', visitorPrefs.soundEffectsEnabled);
          setOpen((o) => !o);
        }}
        aria-label={open ? 'Close ADS AI Assistant' : 'Open ADS AI Assistant'}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-accent-gradient px-4 py-3 text-xs font-semibold text-white shadow-glow transition hover:brightness-110"
      >
        <Sparkles className={cn('h-4 w-4', speaking && 'animate-spin')} />
        <span>{speaking ? 'SPEAKING...' : 'ADS AI ASSISTANT'}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.section
            initial={effectiveAnimationsEnabled ? { opacity: 0, y: 18, scale: 0.96 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={effectiveAnimationsEnabled ? { opacity: 0, y: 14, scale: 0.96 } : undefined}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            aria-label="ADS AI Assistant"
            className="fixed bottom-20 right-5 z-50 flex h-[540px] max-h-[78vh] w-[calc(100vw-2.5rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-navy-900"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-navy-950">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-accent-gradient text-white">
                  <Bot className="h-4 w-4" />
                  {speaking && (
                    <span className="absolute -inset-1 animate-ping rounded-xl border border-neon-400/60" />
                  )}
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                    ADS AI ASSISTANT
                  </h3>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                    {listening
                      ? '● Listening to your voice...'
                      : speaking
                      ? '● Speaking response...'
                      : '● Voice & Text Ready (Demo)'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    if (speaking) {
                      stopSpeaking();
                      setSpeaking(false);
                    }
                    setVoiceOutputEnabled((v) => !v);
                  }}
                  aria-label={voiceOutputEnabled ? 'Mute AI voice replies' : 'Enable AI voice replies'}
                  title={voiceOutputEnabled ? 'Voice Replies: ON' : 'Voice Replies: OFF'}
                  className={cn(
                    'rounded-lg p-1.5 transition',
                    voiceOutputEnabled
                      ? 'text-electric-600 hover:bg-electric-500/10 dark:text-neon-400'
                      : 'text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/10'
                  )}
                >
                  {voiceOutputEnabled ? (
                    <Volume2 className="h-4 w-4" />
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={clearConversation}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-white/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

          {/* Message History */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex flex-col gap-1.5',
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                )}
              >
                <div
                  className={cn(
                    'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed',
                    msg.sender === 'user'
                      ? 'bg-electric-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-800 dark:border-white/10 dark:bg-navy-800 dark:text-slate-200'
                  )}
                >
                  {msg.text}
                </div>
                {msg.actionLink && (
                  <button
                    type="button"
                    onClick={() => {
                      navigate(msg.actionLink!.to);
                      setOpen(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-electric-500/30 bg-electric-500/10 px-2.5 py-1 text-[11px] font-semibold text-electric-600 transition hover:bg-electric-500/20 dark:text-neon-400"
                  >
                    {msg.actionLink.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}

            {typing && (
              <div className="inline-flex items-center gap-1 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-white/10 dark:bg-navy-800">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-electric-500" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neon-400 [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-500 [animation-delay:300ms]" />
              </div>
            )}
          </div>

          {/* Suggested Questions */}
          <div className="border-t border-slate-200 bg-slate-50/70 px-3 py-2 dark:border-white/10 dark:bg-navy-950/60">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="flex-shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:border-electric-500 hover:text-electric-600 dark:border-white/10 dark:bg-navy-800 dark:text-slate-300 dark:hover:border-neon-400"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-white/10"
            >
              <button
                type="button"
                onClick={handleToggleMic}
                aria-label={listening ? 'Stop voice input' : 'Speak to ADS AI Assistant'}
                title={listening ? 'Listening... Click to stop' : 'Speak your question'}
                className={cn(
                  'relative inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border transition',
                  listening
                    ? 'border-rose-500 bg-rose-500/15 text-rose-500'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-electric-500 dark:border-white/10 dark:bg-navy-800 dark:text-slate-200'
                )}
              >
                {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={listening ? 'Listening...' : 'Ask or tap mic to speak...'}
                aria-label="Message ADS AI Assistant"
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-electric-500 focus:outline-none dark:border-white/10 dark:bg-navy-800 dark:text-white"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-gradient text-white transition hover:brightness-110"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};
