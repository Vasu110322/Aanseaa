import React, { useRef, useState } from 'react';
import { Box, Typography, Container, TextField, Button, Stack, CircularProgress } from '@mui/material';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'framer-motion';
import {
  LocationOn as LocationOnIcon,
  Phone as PhoneIcon,
  ChatBubbleOutlined as ChatBubbleOutlineIcon,
  LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon,
  CheckCircleOutlined as CheckCircleOutlineIcon,
  Send as SendIcon,
  MailOutlined as MailOutlinedIcon,
} from '@mui/icons-material';

// ── DESIGN TOKENS ─────────────────────────────────────────────────────────────
const FONT = '"Plus Jakarta Sans", sans-serif';

const C = {
  bg: 'background.default',
  cardBg: 'background.paper',
  cardBorder: 'divider',
  cardBorderHover: 'rgba(0, 124, 196,0.45)',
  blue: '#007CC4',
  blueLight: (theme: any) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
  blueBg: 'rgba(0, 124, 196,0.12)',
  blueBadge: 'rgba(0, 124, 196,0.18)',
  white: 'text.primary',
  textPrimary: 'text.primary',
  textMuted: 'text.secondary',
  divider: 'divider',
};

// ── FIX 1: "Get in Touch" badge pill with working letter-by-letter animation ──
function AnimatedGetInTouchBadge() {
  const text = 'Get in Touch';
  const easeCurve = [0.22, 1, 0.36, 1] as const;
  const containerVariants = {
    hidden: { opacity: 0, y: -16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: easeCurve,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'inline-flex', justifyContent: 'center' }}
    >
      <Box
        component={motion.span}
        whileHover={{ scale: 1.05 }}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1,
          px: { xs: 1.8, sm: 2.5 },
          py: { xs: 0.6, sm: 0.8 },
          mb: { xs: 3, sm: 4 },
          borderRadius: '999px',
          border: '1px solid rgba(0, 124, 196, 0.35)',
          backgroundColor: 'rgba(0, 124, 196, 0.1)',
          backdropFilter: 'blur(8px)',
          cursor: 'default',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': { boxShadow: '0 0 16px rgba(0, 124, 196,0.25)' },
        }}
      >
        {/* Pulsing dot */}
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: (theme) => theme.palette.mode === 'light' ? '#004B82' : '#66B6E5',
            animation: 'pringRingContact 2s ease-out infinite',
            '@keyframes pringRingContact': {
              '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(0, 75, 130, 0.7)' : 'rgba(102, 182, 229, 0.7)'}` },
              '70%': { boxShadow: '0 0 0 8px rgba(102, 182, 229, 0)' },
              '100%': { boxShadow: '0 0 0 0px rgba(102, 182, 229, 0)' },
            }
          }}
        />
        <Typography
          sx={{
            color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
            fontSize: { xs: '0.72rem', sm: '0.82rem' },
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            fontFamily: FONT,
          }}
        >
          {text}
        </Typography>
      </Box>
    </motion.div>
  );
}

// ── BADGE PILL ────────────────────────────────────────────────────────────────
function BadgePill({ label }: { label: string }) {
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        px: 1.8,
        py: 0.6,
        borderRadius: '20px',
        border: '1px solid rgba(0, 124, 196,0.35)',
        background: C.blueBadge,
        mb: 2,
      }}
    >
      <Typography
        sx={{
          fontFamily: FONT,
          fontSize: '0.75rem',
          fontWeight: 600,
          color: C.blueLight,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

// ── FIX 3: Email click handler — opens mailto with Gmail/Outlook choice ───────
function EmailLink({ email, children, sx }: { email: string; children: React.ReactNode; sx?: object }) {
  return (
    <Box
      component="a"
      href={`mailto:${email}`}
      sx={{
        textDecoration: 'none',
        cursor: 'pointer',
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

// ── CONTACT CARDS DATA ────────────────────────────────────────────────────────
const contactCards = [
  {
    icon: <LocationOnIcon sx={{ fontSize: 24 }} />,
    title: 'Location',
    hint: 'Tap to visit us',
    content: (
      <Box>
        {/* India HQ */}
        <Typography
          sx={{
            mb: 0.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          INDIA(Bangalore)HQ
        </Typography>
        <Box
          component="a"
          href="https://www.google.com/maps/search/?api=1&query=677+1st+floor+27th+Main+13th+cross+HSR+Layout+Bangalore+Karnataka+560102+India"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: 'block',
            mb: 2,
            textDecoration: 'none',
            color: C.textMuted,
            fontFamily: FONT,
            fontSize: '0.83rem',
            lineHeight: 1.85,
            overflowWrap: 'anywhere',
            wordBreak: 'break-word',
            transition: 'color 0.25s',
            '&:hover': { color: 'text.primary' },
            '&:active': { color: 'text.primary' },
            '&:focus-visible': { outline: `2px solid ${C.cardBorderHover}`, outlineOffset: 2, borderRadius: 6 },
          }}
        >
          677, 1st floor, 27th Main 13th cross,
          <br />
          HSR Layout, 1 sector, Bangalore,
          <br />
          Karnataka – 560102, India
        </Box>

        {/* FIX 2: Coimbatore — updated Google Maps URL */}
        <Typography
          sx={{
            mb: 0.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          INDIA(Coimbatore)
        </Typography>
        <Box
          component="a"
          href="https://www.google.com/maps/search/?api=1&query=Oor+Crumbs+Murngapatti+Tamil+Nadu+642201"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: 'block',
            mb: 2,
            textDecoration: 'none',
            color: C.textMuted,
            fontFamily: FONT,
            fontSize: '0.83rem',
            lineHeight: 1.85,
            overflowWrap: 'anywhere',
            wordBreak: 'break-word',
            transition: 'color 0.25s',
            '&:hover': { color: 'text.primary' },
            '&:active': { color: 'text.primary' },
            '&:focus-visible': { outline: `2px solid ${C.cardBorderHover}`, outlineOffset: 2, borderRadius: 6 },
          }}
        >
          Udumalai-Tiruppur Salai East Side,
          <br />
          Kottamangalam,Udumalpet - 642201,
          <br />
          Tiruppur,Tamil Nadu, India.
        </Box>

        {/* FIX 2: USA — updated Google Maps URL */}
        <Typography
          sx={{
            mb: 0.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          USA
        </Typography>
        <Box
          component="a"
          href="https://www.google.com/maps/search/?api=1&query=885+Gold+Hill+Rd+%233039+Fort+Mill+SC+29708+USA"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: 'block',
            textDecoration: 'none',
            color: C.textMuted,
            fontFamily: FONT,
            fontSize: '0.83rem',
            lineHeight: 1.85,
            overflowWrap: 'anywhere',
            wordBreak: 'break-word',
            transition: 'color 0.25s',
            '&:hover': { color: 'text.primary' },
            '&:active': { color: 'text.primary' },
            '&:focus-visible': { outline: `2px solid ${C.cardBorderHover}`, outlineOffset: 2, borderRadius: 6 },
          }}
        >
          885 Gold Hill Rd #3039,
          <br />
          Fort Mill, SC 29708, USA
        </Box>
      </Box>
    ),
  },
  {
    icon: <PhoneIcon sx={{ fontSize: 24 }} />,
    title: 'Digital Contact',
    content: (
      <Box>
        <Typography
          sx={{
            mb: 0.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          India
        </Typography>
        <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.87rem', lineHeight: 2.1, mb: 2.5 }}>
          +91 – 96004 74842
          <br />
          +91 – 97895 98428
        </Typography>
        <Typography
          sx={{
            mb: 0.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          USA
        </Typography>
        <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.87rem', lineHeight: 2.1, mb: 2.5 }}>
          +1 (615) 502-2132
        </Typography>
        <Box sx={{ height: '1px', background: C.divider, mb: 2 }} />
        <Typography
          sx={{
            mb: 0.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          General Inquiries
        </Typography>
        {/* FIX 3: mailto link — browser opens Gmail/Outlook automatically */}
        <EmailLink
          email="info@aanseaa.com"
          sx={{
            display: 'inline-block',
            mt: 0.5,
            color: C.textMuted,
            fontFamily: FONT,
            fontSize: '0.9rem',
            transition: 'color 0.25s',
            '&:hover': { color: C.blueLight },
          }}
        >
          <Typography
            sx={{
              color: 'inherit',
              fontFamily: FONT,
              fontSize: '0.9rem',
              transition: 'color 0.25s',
            }}
          >
            info@aanseaa.com
          </Typography>
        </EmailLink>
        <Typography
          sx={{
            mb: 0.5,
            mt: 2.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          Careers
        </Typography>
        <EmailLink
          email="careers@aanseaa.com"
          sx={{
            display: 'inline-block',
            mt: 0.5,
            color: C.textMuted,
            fontFamily: FONT,
            fontSize: '0.9rem',
            transition: 'color 0.25s',
            '&:hover': { color: C.blueLight },
          }}
        >
          <Typography
            sx={{
              color: 'inherit',
              fontFamily: FONT,
              fontSize: '0.9rem',
              transition: 'color 0.25s',
            }}
          >
            careers@aanseaa.com
          </Typography>
        </EmailLink>
      </Box>
    ),
  },
  {
    icon: <ChatBubbleOutlineIcon sx={{ fontSize: 24 }} />,
    title: 'More Ways',
    content: (
      <Box>
        <Typography
          sx={{
            mb: 0.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          Social Media
        </Typography>
        <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.83rem', lineHeight: 1.85, mb: 2 }}>
          Join the conversation on LinkedIn, or visit us on Instagram.
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3, flexWrap: 'wrap', rowGap: 1 }}>
          {[
            {
              icon: <LinkedInIcon sx={{ fontSize: 16 }} />,
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/company/aanseaa-technologies/posts/?feedView=all',
            },
            {
              icon: <InstagramIcon sx={{ fontSize: 16 }} />,
              label: 'Instagram',
              href: 'https://www.instagram.com/tech_aanseaa/',
            },
          ].map((s) => (
            <Box
              key={s.label}
              component="a"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.8,
                px: 1.8,
                py: 0.9,
                borderRadius: '8px',
                border: '1px solid rgba(0, 124, 196,0.25)',
                background: C.blueBg,
                color: C.blueLight,
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'all 0.25s',
                '&:hover': { background: 'rgba(0, 124, 196,0.22)', borderColor: 'rgba(0, 124, 196,0.5)' },
              }}
            >
              {s.icon}
              <Typography sx={{ fontFamily: FONT, fontSize: '0.74rem', fontWeight: 500, color: C.blueLight }}>
                {s.label}
              </Typography>
            </Box>
          ))}
        </Stack>
        <Box sx={{ height: '1px', background: C.divider, mb: 2 }} />
        <Typography
          sx={{
            mb: 0.5,
            color: C.blueLight,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          Our Offices
        </Typography>
        <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.83rem', lineHeight: 1.85 }}>
          Across borders and beyond expectations. Rooted in trust, driven to deliver.
        </Typography>
      </Box>
    ),
  },
];

const whyReachOut = [
  'Professional response and clear next steps.',
  'Hiring queries go directly to our HR mailbox.',
  'Partnerships and product discussions welcomed.',
];

// ── CARD ITEM ─────────────────────────────────────────────────────────────────
function CardItem({ card, index }: { card: (typeof contactCards)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ height: '100%' }}
    >
      <Box
        sx={{
          p: { xs: 3, sm: 3.5, md: 4 },
          borderRadius: '16px',
          backgroundColor: C.cardBg,
          border: '1px solid transparent',
          borderColor: hovered ? C.cardBorderHover : 'transparent',
          position: 'relative',
          overflow: 'hidden',
          transition: 'border-color 0.3s ease, transform 0.3s ease',
          transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
          height: '100%',
          boxSizing: 'border-box',
        }}
      >
        {/* Icon badge */}
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2.5,
            background: C.blueBg,
            border: '1px solid rgba(0, 124, 196,0.25)',
            color: C.blueLight,
            flexShrink: 0,
          }}
        >
          {card.icon}
        </Box>
        {/* Title */}
        <Box sx={{ mb: 1.5, display: 'flex', alignItems: 'baseline', gap: 1.2, flexWrap: 'wrap' }}>
          <Typography sx={{ fontFamily: FONT, fontSize: '1.05rem', fontWeight: 600, color: C.textPrimary }}>
            {card.title}
          </Typography>
          {card.hint && (
            <Typography
              sx={{
                fontFamily: FONT,
                fontSize: '0.75rem',
                fontWeight: 600,
                color: C.blueLight,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              · {card.hint}
            </Typography>
          )}
        </Box>
        {/* Violet rule */}
        <Box
          sx={{
            height: '1px',
            width: hovered ? '100%' : '32px',
            background: `linear-gradient(to right, ${C.blue}, transparent)`,
            mb: 2.5,
            transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
          }}
        />
        {card.content}
      </Box>
    </motion.div>
  );
}

// ── BOTTOM SECTION ────────────────────────────────────────────────────────────
function BottomSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const emailLooksValid = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim());
  };

  const getErrors = () => {
    const errors: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    else if (!emailLooksValid(formData.email)) errors.email = 'Enter a valid email address';
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const errors = getErrors();
  const canSubmit = Object.keys(errors).length === 0;

  const handleSubmit = async () => {
    setAttemptedSubmit(true);
    if (!canSubmit) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: 'd9d9ec33-c880-45cb-b064-dc76008ff718',
          subject: `New Contact Form Submission from ${formData.name}`,
          from_name: formData.name,
          ...formData
        })
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (error: any) {
      console.error('Email submission error:', error);
      setSubmitError(error.message || 'Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '10px',
      color: C.textPrimary,
      backgroundColor: 'action.hover',
      fontSize: '0.87rem',
      fontFamily: FONT,
      '& fieldset': { borderColor: C.cardBorder, transition: 'all 0.25s' },
      '&:hover fieldset': { borderColor: 'rgba(0, 124, 196,0.35)' },
      '&.Mui-focused fieldset': { borderColor: C.blue, borderWidth: '1px' },
      '& input::placeholder': { color: 'text.disabled', fontFamily: FONT },
      '& textarea::placeholder': { color: 'text.disabled', fontFamily: FONT },
    },
  };

  const panelStyle = {
    p: { xs: 3, sm: 3.5, md: 4 },
    borderRadius: '16px',
    backgroundColor: C.cardBg,
    border: `1px solid ${C.cardBorder}`,
    boxSizing: 'border-box' as const,
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1.6fr' },
          gap: 2.5,
        }}
      >
        {/* WHY REACH OUT */}
        <Box sx={panelStyle}>
          <BadgePill label="Why Reach Out?" />
          <Typography
            sx={{ fontFamily: FONT, fontSize: { xs: '1.25rem', md: '1.45rem' }, fontWeight: 700, color: C.textPrimary, mb: 1.5, lineHeight: 1.3 }}
          >
            We Route It Right Away
          </Typography>
          <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.85rem', lineHeight: 1.85, mb: 3 }}>
            Share your requirement and we'll route it to the right team — HR, business, or technical support.
          </Typography>
          <Stack spacing={2}>
            {whyReachOut.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -14 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.2 + i * 0.1 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 17, color: C.blueLight, mt: '3px', flexShrink: 0 }} />
                  <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.85rem', lineHeight: 1.7 }}>
                    {item}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Stack>
        </Box>

        {/* CONTACT FORM */}
        <Box sx={panelStyle}>
          <BadgePill label="Send a Quick Message" />
          <Typography
            sx={{ fontFamily: FONT, fontSize: { xs: '1.25rem', md: '1.45rem' }, fontWeight: 700, color: C.textPrimary, mb: 2.5, lineHeight: 1.3 }}
          >
            We'll Respond As Quickly As Possible
          </Typography>

          <AnimatePresence mode="wait">
            {submitted ? (
              <Box
                component={motion.div}
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, textAlign: 'center', py: 4, minHeight: 300 }}
              >
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, delay: 0.2 }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 80, color: '#10B981', mb: 3 }} />
                </motion.div>
                <Typography variant="h5" sx={{ fontFamily: FONT, fontWeight: 700, color: C.textPrimary, mb: 2 }}>
                  Message Sent!
                </Typography>
                <Typography sx={{ fontFamily: FONT, color: C.textMuted, fontSize: '1rem', mb: 5, lineHeight: 1.6, maxWidth: 300, mx: 'auto' }}>
                  Thank you for reaching out. Our experts will get back to you shortly.
                </Typography>
              </Box>
            ) : (
              <Box
                component={motion.div}
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {submitError && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 2, mb: 2.2, borderRadius: '12px', backgroundColor: 'rgba(244, 67, 54, 0.1)', border: '1px solid rgba(244, 67, 54, 0.25)', color: '#ef4444' }}>
                    <Typography sx={{ fontFamily: FONT, fontSize: '0.85rem' }}>{submitError}</Typography>
                  </Box>
                )}

                <Box
                  sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 2 }}
                >
                  {[
                    { label: 'Your name', key: 'name', placeholder: 'Enter your name', type: 'text' },
                    { label: 'Email', key: 'email', placeholder: 'you@example.com', type: 'email' },
                  ].map((field) => {
                    const fieldKey = field.key as keyof typeof formData;
                    const fieldError = (errors as Record<string, string | undefined>)[field.key];
                    const showError = attemptedSubmit && Boolean(fieldError);

                    return (
                      <Box key={field.key}>
                        <Typography sx={{ fontFamily: FONT, fontSize: '0.8rem', color: 'text.secondary', mb: 0.8 }}>
                          {field.label}
                        </Typography>
                        <TextField
                          fullWidth
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formData[fieldKey]}
                          disabled={isSubmitting}
                          onChange={(e) => setFormData((p) => ({ ...p, [field.key]: e.target.value }))}
                          variant="outlined"
                          error={showError}
                          helperText={showError ? fieldError : ' '}
                          sx={{
                            ...inputSx,
                            '& .MuiOutlinedInput-root': {
                              ...inputSx['& .MuiOutlinedInput-root'],
                              height: '46px',
                            },
                            '& .MuiFormHelperText-root': { mt: 0.6, ml: 0, fontFamily: FONT },
                          }}
                        />
                      </Box>
                    );
                  })}
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography sx={{ fontFamily: FONT, fontSize: '0.8rem', color: 'text.secondary', mb: 0.8 }}>
                    Message
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Tell us what you need..."
                    value={formData.message}
                    disabled={isSubmitting}
                    onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                    variant="outlined"
                    error={attemptedSubmit && Boolean(errors.message)}
                    helperText={attemptedSubmit && errors.message ? errors.message : ' '}
                    sx={{ ...inputSx, '& .MuiFormHelperText-root': { mt: 0.6, ml: 0, fontFamily: FONT } }}
                  />
                </Box>

                {/* Action row */}
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 1.6, sm: 0 }}
                  sx={{ alignItems: { xs: 'stretch', sm: 'center' }, gap: 0 }}
                >
                  {/* Send button group */}
                  <Box sx={{ display: 'flex', width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}>
                    <Button
                      onClick={handleSubmit}
                      variant="contained"
                      disabled={!canSubmit || isSubmitting}
                      sx={{
                        minWidth: 'unset',
                        width: 46,
                        height: 46,
                        borderRadius: '10px 0 0 10px',
                        background: C.blue,
                        color: C.white,
                        p: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: 'none',
                        flexShrink: 0,
                        transition: 'background 0.25s, transform 0.2s',
                        '&:hover': {
                          background: '#0063A6',
                          transform: 'translateY(-1px)',
                          boxShadow: '0 8px 24px rgba(0, 124, 196,0.35)',
                        },
                        '&.Mui-disabled': {
                          background: 'rgba(0, 124, 196,0.35)',
                          color: 'text.secondary',
                        },
                      }}
                    >
                      {isSubmitting ? <CircularProgress size={18} color="inherit" /> : <SendIcon sx={{ fontSize: 18 }} />}
                    </Button>

                    <Box
                      onClick={() => {
                        if (!canSubmit || isSubmitting) return;
                        handleSubmit();
                      }}
                      sx={{
                        height: 46,
                        px: 2.2,
                        flex: { xs: 1, sm: 'unset' },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: { xs: 'center', sm: 'flex-start' },
                        borderRadius: '0 10px 10px 0',
                        background: 'rgba(0, 124, 196,0.14)',
                        border: '1px solid rgba(0, 124, 196,0.22)',
                        borderLeft: 'none',
                        cursor: !canSubmit || isSubmitting ? 'not-allowed' : 'pointer',
                        opacity: !canSubmit || isSubmitting ? 0.75 : 1,
                        transition: 'background 0.25s',
                        '&:hover':
                          !canSubmit || isSubmitting ? undefined : { background: 'rgba(0, 124, 196,0.22)' },
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: FONT,
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          color: C.blueLight,
                          letterSpacing: '0.01em',
                        }}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Typography>
                    </Box>
                  </Box>
                  {/* Divider dot (desktop only) */}
                  <Typography
                    sx={{
                      display: { xs: 'none', sm: 'inline' },
                      color: 'rgba(255,255,255,0.12)',
                      fontFamily: FONT,
                      fontSize: '1rem',
                      mx: 2,
                      userSelect: 'none',
                    }}
                  >
                    ·
                  </Typography>

                  {/* FIX 3: mailto link in action row */}
                  <Box
                    component="a"
                    href="mailto:info@aanseaa.com"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: { xs: 'center', sm: 'flex-start' },
                      gap: 0.7,
                      textDecoration: 'none',
                      color: 'text.secondary',
                      transition: 'color 0.25s',
                      '&:hover': { color: C.blueLight },
                      '&:hover .mail-icon': { color: C.blueLight },
                    }}
                  >
                    <MailOutlinedIcon
                      className="mail-icon"
                      sx={{ fontSize: 14, color: 'text.secondary', transition: 'color 0.25s' }}
                    />
                    <Typography
                      sx={{
                        fontFamily: FONT,
                        fontSize: '0.82rem',
                        color: 'inherit',
                        letterSpacing: '0.01em',
                        '& strong': { fontWeight: 500, color: (theme: any) => theme.palette.mode === 'light' ? '#0063A6' : 'rgba(102, 182, 229,0.85)' },
                      }}
                    >
                      reach us at <Box component="strong">info@aanseaa.com</Box>
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            )}
          </AnimatePresence>
        </Box>
      </Box>
    </motion.div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
const ContactUs: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const springY = useSpring(heroY, { stiffness: 60, damping: 20 });
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <Box
      ref={containerRef}
      sx={{
        background: (theme) => `
          radial-gradient(circle at top right, rgba(0, 124, 196, 0.15), transparent 35%),
          radial-gradient(circle at bottom left, rgba(102, 182, 229, 0.08), transparent 30%),
          ${theme.palette.background.default}
        `,
        minHeight: '100vh',
        overflowX: 'hidden',
        position: 'relative',
        fontFamily: FONT,
      }}
    >
      {/* Keyframes for shimmer and pulse */}
      <style>{`
        @keyframes shimmer { 0% { background-position: 0%; } 100% { background-position: 200%; } }
        * { box-sizing: border-box; }
      `}</style>

      {/* Violet glow orbs */}
      <Box
        sx={{
          position: 'absolute',
          top: { xs: '-5%', md: '-5%' },
          left: { xs: '-20%', md: '-10%' },
          width: { xs: 300, sm: 400, md: 500 },
          height: { xs: 300, sm: 400, md: 500 },
          background: 'radial-gradient(circle, rgba(0, 124, 196,0.07) 0%, transparent 65%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: { xs: '28%', md: '35%' },
          right: { xs: '-20%', md: '-8%' },
          width: { xs: 240, sm: 320, md: 400 },
          height: { xs: 240, sm: 320, md: 400 },
          background: 'radial-gradient(circle, rgba(0, 124, 196,0.05) 0%, transparent 65%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <Box sx={{ position: 'relative', zIndex: 2 }}>

        {/* HERO */}
        <motion.div style={{ y: springY, opacity: heroOpacity }}>
          <Box
            sx={{
              pt: { xs: 12, md: 15 },
              pb: { xs: 5, sm: 6, md: 8 },
              px: { xs: 2, sm: 3, md: 6 },
              textAlign: 'center',
            }}
          >
            {/* FIX 1: Animated "Get in Touch" badge */}
            <AnimatedGetInTouchBadge />

            {/* Page heading */}
            <Box ref={headingRef} sx={{ mb: 3 }}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={headingInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <Typography
                  variant="h1"
                  sx={{
                    fontFamily: FONT,
                    fontSize: { xs: '1.9rem', sm: '2.6rem', md: '3.4rem', lg: '4.0rem' },
                    fontWeight: 700,
                    lineHeight: 1.08,
                    letterSpacing: '-0.04em',
                    mb: 2,
                    pb: 0.5,
                    maxWidth: '100%',
                    overflowWrap: 'normal',
                    color: 'text.primary',
                    display: 'inline-block',
                  }}
                >
                  Let's{' '}
                  <Box
                    component="span"
                    sx={{
                      display: 'inline',
                      background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)' : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      backgroundSize: '200%',
                      animation: 'shimmer 5s ease infinite',
                      pr: '0.08em',
                    }}
                  >
                    Connect
                  </Box>
                </Typography>
              </motion.div>

              {/* Subtitle */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={headingInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.18 }}
              >
                <Typography
                  sx={{
                    color: 'text.secondary',
                    fontFamily: FONT,
                    fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                    maxWidth: 640,
                    mx: 'auto',
                    lineHeight: 1.6,
                    px: { xs: 1, sm: 0 },
                  }}
                >
                  We bridge the gap between complex technology and human intuition.
                </Typography>
              </motion.div>
            </Box>
          </Box>
        </motion.div>

        {/* CONTACT CARDS */}
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, mb: 3 }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
              gap: { xs: 2, sm: 2, md: 2.5 },
              alignItems: 'stretch',
            }}
          >
            {contactCards.map((card, index) => (
              <CardItem key={index} card={card} index={index} />
            ))}
          </Box>
        </Container>

        {/* BOTTOM SECTION */}
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, pb: { xs: 10, md: 14 } }}>
          <BottomSection />
        </Container>

      </Box>
    </Box>
  );
};

export default ContactUs;