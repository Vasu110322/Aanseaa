import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Box,
  Typography,
  IconButton,
  TextField,

  Chip,
  Paper,
  InputAdornment,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import { motion, AnimatePresence } from 'framer-motion';
import aiAvatar from '../assets/ai-chatbot-avatar.png';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

interface ChatbotProps {
  isOpen?: boolean;
  setIsOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}

// Logic to generate replies
const getAIResponse = (input: string): string => {
  const text = input.toLowerCase();

  if (text.includes('service') || text.includes('what do you do') || text.includes('offer') || text.includes('capabilities')) {
    if (text.includes('ai') || text.includes('smart') || text.includes('model')) {
      return "We specialize in custom artificial intelligence solutions! We integrate generative AI models, NLP, predictive analytics, and computer vision systems into your software. We can help you automate workflows, build custom chatbots, or process complex data patterns.";
    }
    return "At Aanseaa, we offer high-end engineering services:\n• Custom App Development\n• Mobile & Web App Engineering\n• Data Services & Analytics\n• IoT Systems Development\n• DevOps and Cloud Operations\n• IT Staff Augmentation\n\nIs there a specific service you'd like to discuss?";
  }

  if (text.includes('ai') || text.includes('smart') || text.includes('intelligence') || text.includes('generative')) {
    return "AI is at the core of what we do. We build intelligent business solutions using generative LLMs, natural language search, recommendation algorithms, and machine learning pipelines to solve complex business needs.";
  }

  if (text.includes('start') || text.includes('project') || text.includes('hire you') || text.includes('contact') || text.includes('email') || text.includes('phone') || text.includes('talk')) {
    return "Getting started is simple! You can:\n• Click the 'Talk to us' button in the navbar\n• Visit our Contact page to drop a line\n• Email us at info@aanseaa.com\n\nOur technical team typically responds within 24 hours to schedule a free exploration call.";
  }

  if (text.includes('hire') || text.includes('job') || text.includes('career') || text.includes('join') || text.includes('work')) {
    return "We're always looking for talented engineers and tech enthusiasts! You can view open roles on our Careers page, or submit your resume directly to careers@aanseaa.com. We'd love to look at your profile!";
  }

  if (text.includes('product') || text.includes('saas') || text.includes('software')) {
    return "We develop bespoke proprietary software products and custom SaaS dashboards tailored for industrial automation, enterprise management, and workflows. Let us know if you want to see our active product case studies!";
  }

  if (text.includes('hello') || text.includes('hi') || text.includes('hey') || text.includes('greetings')) {
    return "Hi there! How is your day going? Let me know what questions you have about Aanseaa's technologies or services.";
  }

  return "Thank you for reaching out! I'm the Aanseaa AI Assistant. I can tell you about our AI services, development expertise, job opportunities, or how to contact our team. What would you like to know?";
};

const Chatbot: React.FC<ChatbotProps> = ({ isOpen: propIsOpen, setIsOpen: propSetIsOpen }) => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  const [localIsOpen, setLocalIsOpen] = useState(false);
  const isOpen = propIsOpen !== undefined ? propIsOpen : localIsOpen;
  const setIsOpen = propSetIsOpen !== undefined ? propSetIsOpen : setLocalIsOpen;
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! 👋 I'm the Aanseaa AI Assistant. How can I help you transform your business today?",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [viewportHeight, setViewportHeight] = useState<number | string>('100%');
  const [viewportWidth, setViewportWidth] = useState<number | string>('100%');
  const [viewportTop, setViewportTop] = useState<number>(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      const mobile = window.innerWidth < 600; // xs vs sm breakpoint
      setIsMobile(mobile);

      if (mobile && window.visualViewport) {
        setViewportHeight(window.visualViewport.height);
        setViewportWidth(window.visualViewport.width);
        setViewportTop(window.visualViewport.offsetTop);
      } else {
        setViewportHeight('100%');
        setViewportWidth('100%');
        setViewportTop(0);
      }
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
      window.visualViewport.addEventListener('scroll', handleResize);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleResize);
        window.visualViewport.removeEventListener('scroll', handleResize);
      }
    };
  }, [isOpen]);

  const heightStyle = typeof viewportHeight === 'number' ? `${viewportHeight}px` : viewportHeight;
  const widthStyle = typeof viewportWidth === 'number' ? `${viewportWidth}px` : viewportWidth;
  const topStyle = typeof viewportTop === 'number' ? `${viewportTop}px` : viewportTop;

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  // Prompt suggestions
  const quickPrompts = [
    { label: 'What services do you offer?', text: 'What services do you offer?' },
    { label: 'How to start a project?', text: 'How do I start a project with Aanseaa?' },
    { label: 'Tell me about your AI tech.', text: 'Tell me about your AI capabilities.' },
    { label: 'Are you hiring?', text: 'Are you currently hiring?' },
  ];

  const handleSend = useCallback((text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      sender: 'user',
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const aiReplyText = getAIResponse(text);
      const aiMessage: Message = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1200);
  }, []);

  return (
    <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1300, fontFamily: 'inherit' }}>
      {/* Styles for bouncing animation */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes chatbot-bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }
      `}} />

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <Paper
            component={motion.div}
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            elevation={0}
            sx={{
              position: 'fixed',
              bottom: { xs: isMobile ? 'auto' : 0, sm: 24 },
              right: { xs: isMobile ? 'auto' : 0, sm: 24 },
              left: { xs: isMobile ? 0 : 'auto', sm: 'auto' },
              top: { xs: isMobile ? topStyle : 'auto', sm: 'auto' },
              width: { xs: isMobile ? widthStyle : 'calc(100% - 48px)', sm: 340 },
              height: { xs: isMobile ? heightStyle : 450, sm: 450 },
              borderRadius: { xs: 0, sm: '24px' },
              border: {
                xs: isMobile ? 'none' : `1px solid ${isLight ? 'rgba(124, 58, 237, 0.16)' : 'rgba(255, 255, 255, 0.08)'}`,
                sm: `1px solid ${isLight ? 'rgba(124, 58, 237, 0.16)' : 'rgba(255, 255, 255, 0.08)'}`
              },
              backgroundColor: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(12, 12, 16, 0.88)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              boxShadow: isLight
                ? '0 24px 64px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(124, 58, 237, 0.04)'
                : '0 24px 64px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.04)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <Box
              sx={{
                px: 2.5,
                py: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: `1px solid ${isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)'}`,
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.04) 0%, rgba(79, 70, 229, 0.04) 100%)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  component="img"
                  src={aiAvatar}
                  alt="AI Avatar"
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                  }}
                />
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2, color: 'text.primary' }}>
                    Aanseaa AI
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.25 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#28C840' }} />
                    <Typography sx={{ fontSize: '0.68rem', color: 'text.secondary', fontWeight: 550 }}>
                      Active
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <IconButton onClick={() => setIsOpen(false)} size="small" sx={{ color: 'text.secondary' }}>
                <CloseIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>

            {/* Conversation Messages */}
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                px: 2.5,
                py: 2.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              {messages.map((msg) => {
                const isAI = msg.sender === 'ai';
                return (
                  <Box
                    key={msg.id}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: isAI ? 'flex-start' : 'flex-end',
                      maxWidth: '85%',
                      alignSelf: isAI ? 'flex-start' : 'flex-end',
                    }}
                  >
                    <Box
                      sx={{
                        p: 1.75,
                        borderRadius: isAI ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
                        background: isAI
                          ? (isLight ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.05)')
                          : 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
                        color: isAI ? 'text.primary' : '#FFFFFF',
                        border: isAI
                          ? `1px solid ${isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.06)'}`
                          : 'none',
                        boxShadow: isAI ? 'none' : '0 4px 12px rgba(124, 58, 237, 0.15)',
                      }}
                    >
                      <Typography sx={{ fontSize: '0.84rem', lineHeight: 1.5, whiteSpace: 'pre-line', color: 'inherit' }}>
                        {msg.text}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontSize: '0.64rem', color: 'text.secondary', mt: 0.5, px: 0.5 }}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                  </Box>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <Box sx={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
                  <Box
                    sx={{
                      p: 1.75,
                      borderRadius: '16px 16px 16px 4px',
                      backgroundColor: isLight ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.05)',
                      border: `1px solid ${isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.06)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      width: 50,
                      justifyContent: 'center',
                    }}
                  >
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: isLight ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.4)', animation: 'chatbot-bounce 1.4s infinite ease-in-out both', animationDelay: '-0.32s' }} />
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: isLight ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.4)', animation: 'chatbot-bounce 1.4s infinite ease-in-out both', animationDelay: '-0.16s' }} />
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: isLight ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.4)', animation: 'chatbot-bounce 1.4s infinite ease-in-out both' }} />
                  </Box>
                </Box>
              )}
              <div ref={messagesEndRef} />
            </Box>

            {/* Quick Prompts Container */}
            <Box
              sx={{
                px: 2.5,
                pb: 1.5,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1,
                borderTop: `1px solid ${isLight ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.04)'}`,
                pt: 1.5,
              }}
            >
              {quickPrompts.map((prompt) => (
                <Chip
                  key={prompt.label}
                  label={prompt.label}
                  onClick={() => handleSend(prompt.text)}
                  disabled={isTyping}
                  clickable
                  sx={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    height: 28,
                    backgroundColor: isLight ? 'rgba(124, 58, 237, 0.05)' : 'rgba(255, 255, 255, 0.04)',
                    border: `1px solid ${isLight ? 'rgba(124, 58, 237, 0.1)' : 'rgba(255, 255, 255, 0.06)'}`,
                    color: isLight ? '#7C3AED' : '#a78bfa',
                    '&:hover': {
                      backgroundColor: isLight ? 'rgba(124, 58, 237, 0.1)' : 'rgba(255, 255, 255, 0.08)',
                      borderColor: '#7C3AED',
                    },
                    '&:active': {
                      transform: 'scale(0.96)',
                    },
                    transition: 'all 0.2s',
                  }}
                />
              ))}
            </Box>

            {/* Input Bar */}
            <Box
              sx={{
                px: 2.5,
                pb: { xs: 'calc(16px + env(safe-area-inset-bottom))', sm: 2.5 },
                background: 'transparent',
              }}
            >
              <TextField
                inputRef={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSend(inputText);
                  }
                }}
                disabled={isTyping}
                placeholder={isTyping ? "AI is replying..." : "Ask me anything..."}
                fullWidth
                size="small"
                variant="outlined"
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => handleSend(inputText)}
                          disabled={isTyping || !inputText.trim()}
                          sx={{
                            color: '#7C3AED',
                            '&:hover': {
                              backgroundColor: 'rgba(124, 58, 237, 0.08)',
                            },
                          }}
                        >
                          <SendIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '16px',
                    fontSize: '0.84rem',
                    backgroundColor: isLight ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.02)',
                    backdropFilter: 'blur(8px)',
                    '& fieldset': {
                      borderColor: isLight ? 'rgba(124, 58, 237, 0.12)' : 'rgba(255,255,255,0.08)',
                    },
                    '&:hover fieldset': {
                      borderColor: '#7C3AED',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#7C3AED',
                      borderWidth: '1.5px',
                    },
                  },
                }}
              />
            </Box>
          </Paper>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default Chatbot;
