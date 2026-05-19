import React, { useRef, useState } from 'react';
import { Box, Typography, Container, TextField, Button, Stack } from '@mui/material';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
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
 
// ── DESIGN TOKENS — matches your site exactly ────────────────────────────────
const FONT = '"Inter", "Segoe UI", sans-serif';
 
const C = {
  bg: '#000000',
  cardBg: '#131313',
  cardBorder: 'rgba(255,255,255,0.07)',
  cardBorderHover: 'rgba(124,58,237,0.45)',
  violet: '#7c3aed',
  violetLight: '#a78bfa',
  violetBg: 'rgba(124,58,237,0.12)',
  violetBadge: 'rgba(124,58,237,0.18)',
  white: '#ffffff',
  textPrimary: '#f1f1f1',
  textMuted: 'rgba(200,200,210,0.5)',
  divider: 'rgba(255,255,255,0.07)',
};
 
// ── CONTACT CARDS DATA ────────────────────────────────────────────────────────
function BadgePill({ label }: { label: string }) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', px: 1.8, py: 0.6, borderRadius: '20px', border: '1px solid rgba(124,58,237,0.35)', background: C.violetBadge, mb: 2 }}>
      <Typography sx={{ fontFamily: FONT, fontSize: '0.65rem', fontWeight: 600, color: C.violetLight, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{label}</Typography>
    </Box>
  );
}
 
const contactCards = [
  {
    icon: <LocationOnIcon sx={{ fontSize: 24 }} />,
    title: 'Location',
    hint: 'Tap to visit us',
    content: (
      <Box>
        {/* India HQ */}
        <Typography sx={{ mb: 0.5, color: C.violetLight, fontFamily: FONT, fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>India HQ</Typography>
        <Box
          component="a"
          href="https://www.google.com/maps/search/?api=1&query=677+1st+floor+27th+Main+13th+cross+HSR+Layout+Bangalore+Karnataka+560102+India"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ display: 'block', mb: 2, textDecoration: 'none', color: C.textMuted, fontFamily: FONT, fontSize: '0.83rem', lineHeight: 1.85, transition: 'color 0.25s', '&:hover': { color: 'rgba(180,170,210,0.75)' } }}
        >
          677, 1st floor, 27th Main 13th cross,<br />HSR Layout, 1 sector, Bangalore,<br />Karnataka – 560102, India
        </Box>
 
        {/* Coimbatore */}
        <Typography sx={{ mb: 0.5, color: C.violetLight, fontFamily: FONT, fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Coimbatore</Typography>
        <Box
          component="a"
          href="https://www.google.com/maps/search/?api=1&query=2/165/1+Kottamangalam+Village+Udumalaipettai+Coimbatore+Tamil+Nadu+642201+India"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ display: 'block', mb: 2, textDecoration: 'none', color: C.textMuted, fontFamily: FONT, fontSize: '0.83rem', lineHeight: 1.85, transition: 'color 0.25s', '&:hover': { color: 'rgba(180,170,210,0.75)' } }}
        >
          2/165/1, Kottamangalam Village,<br />Udumalaipettai City, Coimbatore<br />Tamil Nadu – 642201, India
        </Box>
 
        {/* USA */}
        <Typography sx={{ mb: 0.5, color: C.violetLight, fontFamily: FONT, fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>USA</Typography>
        <Box
          component="a"
          href="https://www.google.com/maps/search/?api=1&query=885+Gold+Hill+Rd+%233039+Fort+Mill+SC+29708+USA"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ display: 'block', textDecoration: 'none', color: C.textMuted, fontFamily: FONT, fontSize: '0.83rem', lineHeight: 1.85, transition: 'color 0.25s', '&:hover': { color: 'rgba(180,170,210,0.75)' } }}
        >
          885 Gold Hill Rd #3039,<br />Fort Mill, SC 29708, USA
        </Box>
      </Box>
    ),
  },
  {
    icon: <PhoneIcon sx={{ fontSize: 24 }} />,
    title: 'Digital Contact',
    content: (
      <Box>
        <Typography sx={{ mb: 0.5, color: C.violetLight, fontFamily: FONT, fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>India</Typography>
        <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.87rem', lineHeight: 2.1, mb: 2.5 }}>
          +91 – 96004 74842<br />+91 – 97895 98428
        </Typography>
        <Typography sx={{ mb: 0.5, color: C.violetLight, fontFamily: FONT, fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>USA</Typography>
        <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.87rem', lineHeight: 2.1, mb: 2.5 }}>
          +1 (615) 502-2132
        </Typography>
        <Box sx={{ height: '1px', background: C.divider, mb: 2 }} />
        <Typography sx={{ mb: 0.5, color: C.violetLight, fontFamily: FONT, fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Send a Mail</Typography>
        <Typography sx={{ mt: 1.2, color: C.violetLight, fontFamily: FONT, fontSize: '0.9rem', cursor: 'pointer', transition: 'color 0.25s', '&:hover': { color: C.white } }}>
          info@aanseaa.com
        </Typography>
      </Box>
    ),
  },
  {
    icon: <ChatBubbleOutlineIcon sx={{ fontSize: 24 }} />,
    title: 'More Ways',
    content: (
      <Box>
        <Typography sx={{ mb: 0.5, color: C.violetLight, fontFamily: FONT, fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Social Media</Typography>
        <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.83rem', lineHeight: 1.85, mb: 2 }}>
          Join the conversation on LinkedIn, or visit us on Instagram.
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3 }}>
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
                border: '1px solid rgba(124,58,237,0.25)',
                background: C.violetBg,
                color: C.violetLight,
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'all 0.25s',
                '&:hover': { background: 'rgba(124,58,237,0.22)', borderColor: 'rgba(124,58,237,0.5)' },
              }}
            >
              {s.icon}
              <Typography sx={{ fontFamily: FONT, fontSize: '0.74rem', fontWeight: 500, color: C.violetLight }}>{s.label}</Typography>
            </Box>
          ))}
        </Stack>
        <Box sx={{ height: '1px', background: C.divider, mb: 2 }} />
        <Typography sx={{ mb: 0.5, color: C.violetLight, fontFamily: FONT, fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Our Offices</Typography>
        <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.83rem', lineHeight: 1.85 }}>
          3 office locations across 2 countries — Built across borders. Delivered without excuses.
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
function CardItem({ card, index }: { card: typeof contactCards[0]; index: number }) {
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
      <Box sx={{
        p: { xs: 3.5, md: 4 },
        borderRadius: '16px',
        backgroundColor: C.cardBg,
        border: `1px solid ${hovered ? 'rgba(124,58,237,0.45)' : C.cardBorder}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.3s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        height: '100%',
        // Subtle background glow sweep on hover
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 0% 0%, rgba(124,58,237,0.13) 0%, transparent 60%)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
          pointerEvents: 'none',
        },
      }}>
        {/* Icon badge — the animated element */}
        <Box sx={{ position: 'relative', width: 48, height: 48, mb: 2.5 }}>
          {/* Ripple rings on hover */}
          {hovered && (
            <>
              <Box sx={{
                position: 'absolute', inset: -6,
                borderRadius: '18px',
                border: `1.5px solid ${C.violetLight}`,
                opacity: 0,
                animation: 'iconRipple1 1.2s ease-out infinite',
                '@keyframes iconRipple1': {
                  '0%': { transform: 'scale(1)', opacity: 0.5 },
                  '100%': { transform: 'scale(1.55)', opacity: 0 },
                },
                pointerEvents: 'none',
              }} />
              <Box sx={{
                position: 'absolute', inset: -6,
                borderRadius: '18px',
                border: `1.5px solid ${C.violet}`,
                opacity: 0,
                animation: 'iconRipple2 1.2s ease-out 0.35s infinite',
                '@keyframes iconRipple2': {
                  '0%': { transform: 'scale(1)', opacity: 0.4 },
                  '100%': { transform: 'scale(1.7)', opacity: 0 },
                },
                pointerEvents: 'none',
              }} />
            </>
          )}
          {/* Icon box */}
          <Box sx={{
            width: 48, height: 48,
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: hovered
              ? `linear-gradient(135deg, ${C.violet}, #c084fc)`
              : C.violetBg,
            border: `1px solid ${hovered ? 'transparent' : 'rgba(124,58,237,0.25)'}`,
            color: '#fff',
            transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease',
            boxShadow: hovered ? `0 0 20px rgba(124,58,237,0.55), 0 0 40px rgba(124,58,237,0.25)` : 'none',
            transform: hovered ? 'scale(1.12) rotate(-4deg)' : 'scale(1) rotate(0deg)',
            position: 'relative',
            zIndex: 1,
          }}>
            <Box sx={{
              display: 'flex',
              color: hovered ? '#fff' : C.violetLight,
              transition: 'color 0.3s ease',
              '& svg': { fontSize: '24px !important' },
            }}>
              {card.icon}
            </Box>
          </Box>
        </Box>
        {/* Title */}
        <Box sx={{ mb: 1.5, display: 'flex', alignItems: 'baseline', gap: 1.2, flexWrap: 'wrap' }}>
          <Typography sx={{ fontFamily: FONT, fontSize: '1.05rem', fontWeight: 600, color: hovered ? '#fff' : C.textPrimary, transition: 'color 0.3s ease' }}>
            {card.title}
          </Typography>
          {card.hint && (
            <Typography sx={{ fontFamily: FONT, fontSize: '0.62rem', fontWeight: 500, color: 'rgba(167,139,250,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              · {card.hint}
            </Typography>
          )}
        </Box>
        {/* Violet rule */}
        <Box sx={{ height: '1px', width: hovered ? '100%' : '32px', background: `linear-gradient(to right, ${C.violet}, transparent)`, mb: 2.5, transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)' }} />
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
  const handleSubmit = () => { if (formData.name && formData.email) setSubmitted(true); };
 
  const inputSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '10px', color: C.textPrimary, backgroundColor: '#1a1a1a',
      fontSize: '0.87rem', fontFamily: FONT,
      '& fieldset': { borderColor: C.cardBorder, transition: 'all 0.25s' },
      '&:hover fieldset': { borderColor: 'rgba(124,58,237,0.35)' },
      '&.Mui-focused fieldset': { borderColor: C.violet, borderWidth: '1px' },
      '& input::placeholder': { color: 'rgba(200,200,210,0.22)', fontFamily: FONT },
      '& textarea::placeholder': { color: 'rgba(200,200,210,0.22)', fontFamily: FONT },
    },
  };
 
  const panelStyle = {
    p: { xs: 3.5, md: 4 },
    borderRadius: '16px',
    backgroundColor: C.cardBg,
    border: `1px solid ${C.cardBorder}`,
  };
 
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 36 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.6fr' }, gap: 2.5 }}>
 
        {/* WHY REACH OUT */}
        <Box sx={panelStyle}>
          <BadgePill label="Why Reach Out?" />
          <Typography sx={{ fontFamily: FONT, fontSize: '1.45rem', fontWeight: 700, color: C.textPrimary, mb: 1.5, lineHeight: 1.3 }}>
            We Route It Right Away
          </Typography>
          <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.85rem', lineHeight: 1.85, mb: 3 }}>
            Share your requirement and we'll route it to the right team — HR, business, or technical support.
          </Typography>
          <Stack spacing={2}>
            {whyReachOut.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -14 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.45, delay: 0.2 + i * 0.1 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 17, color: C.violetLight, mt: '3px', flexShrink: 0 }} />
                  <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.85rem', lineHeight: 1.7 }}>{item}</Typography>
                </Box>
              </motion.div>
            ))}
          </Stack>
        </Box>
 
        {/* CONTACT FORM */}
        <Box sx={panelStyle}>
          <BadgePill label="Send a Quick Message" />
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '260px' }}>
              <Box sx={{ width: 60, height: 60, borderRadius: '50%', background: C.violetBg, border: '1px solid rgba(124,58,237,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2.5 }}>
                <CheckCircleOutlineIcon sx={{ fontSize: 30, color: C.violetLight }} />
              </Box>
              <Typography sx={{ fontFamily: FONT, fontSize: '1.35rem', fontWeight: 700, color: C.textPrimary, mb: 1 }}>Message Sent</Typography>
              <Typography sx={{ color: C.textMuted, fontFamily: FONT, fontSize: '0.88rem', textAlign: 'center' }}>We'll get back to you as soon as possible.</Typography>
            </motion.div>
          ) : (
            <>
              <Typography sx={{ fontFamily: FONT, fontSize: '1.45rem', fontWeight: 700, color: C.textPrimary, mb: 2.5, lineHeight: 1.3 }}>
                We'll Respond As Quickly As Possible
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 2 }}>
                {[
                  { label: 'Your name', key: 'name', placeholder: 'Enter your name', type: 'text' },
                  { label: 'Email', key: 'email', placeholder: 'you@example.com', type: 'email' },
                ].map((field) => (
                  <Box key={field.key}>
                    <Typography sx={{ fontFamily: FONT, fontSize: '0.72rem', color: 'rgba(200,200,210,0.38)', mb: 0.8 }}>{field.label}</Typography>
                    <TextField fullWidth type={field.type} placeholder={field.placeholder}
                      value={formData[field.key as keyof typeof formData]}
                      onChange={(e) => setFormData(p => ({ ...p, [field.key]: e.target.value }))}
                      variant="outlined"
                      sx={{ ...inputSx, '& .MuiOutlinedInput-root': { ...inputSx['& .MuiOutlinedInput-root'], height: '46px' } }}
                    />
                  </Box>
                ))}
              </Box>
              <Box sx={{ mb: 3 }}>
                <Typography sx={{ fontFamily: FONT, fontSize: '0.72rem', color: 'rgba(200,200,210,0.38)', mb: 0.8 }}>Message</Typography>
                <TextField fullWidth multiline rows={4} placeholder="Tell us what you need..."
                  value={formData.message} onChange={(e) => setFormData(p => ({ ...p, message: e.target.value }))}
                  variant="outlined" sx={inputSx} />
              </Box>
 
              {/* ── OPTION 4 — Icon button + muted link ── */}
              <Stack direction="row" spacing={0} sx={{ alignItems: 'center', gap: 0 }}>
                {/* Icon-only send button */}
                <Button
                  onClick={handleSubmit}
                  variant="contained"
                  sx={{
                    minWidth: 'unset',
                    width: 46,
                    height: 46,
                    borderRadius: '10px 0 0 10px',
                    background: C.violet,
                    color: C.white,
                    p: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'none',
                    flexShrink: 0,
                    transition: 'background 0.25s, transform 0.2s',
                    '&:hover': {
                      background: '#6d28d9',
                      transform: 'translateY(-1px)',
                      boxShadow: '0 8px 24px rgba(124,58,237,0.35)',
                    },
                  }}
                >
                  <SendIcon sx={{ fontSize: 18 }} />
                </Button>
 
                {/* Label attached to button */}
                <Box
                  onClick={handleSubmit}
                  sx={{
                    height: 46,
                    px: 2.2,
                    display: 'flex',
                    alignItems: 'center',
                    borderRadius: '0 10px 10px 0',
                    background: 'rgba(124,58,237,0.14)',
                    border: '1px solid rgba(124,58,237,0.22)',
                    borderLeft: 'none',
                    cursor: 'pointer',
                    transition: 'background 0.25s',
                    '&:hover': { background: 'rgba(124,58,237,0.22)' },
                  }}
                >
                  <Typography sx={{ fontFamily: FONT, fontSize: '0.88rem', fontWeight: 600, color: C.violetLight, letterSpacing: '0.01em' }}>
                    Send Message
                  </Typography>
                </Box>
 
                {/* Divider dot */}
                <Typography sx={{ color: 'rgba(255,255,255,0.12)', fontFamily: FONT, fontSize: '1rem', mx: 2, userSelect: 'none' }}>
                  ·
                </Typography>
 
                {/* Muted email link — Option 4 style */}
                <Box
                  component="a"
                  href="mailto:info@aanseaa.com"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.7,
                    textDecoration: 'none',
                    color: 'rgba(200,200,210,0.38)',
                    transition: 'color 0.25s',
                    '&:hover': { color: C.violetLight },
                    '&:hover .mail-icon': { color: C.violetLight },
                  }}
                >
                  <MailOutlinedIcon
                    className="mail-icon"
                    sx={{ fontSize: 14, color: 'rgba(200,200,210,0.28)', transition: 'color 0.25s' }}
                  />
                  <Typography
                    sx={{
                      fontFamily: FONT,
                      fontSize: '0.82rem',
                      fontWeight: 400,
                      color: 'inherit',
                      letterSpacing: '0.01em',
                      '& strong': {
                        fontWeight: 500,
                        color: 'rgba(167,139,250,0.65)',
                      },
                    }}
                  >
                    reach us at {' '}
                    <Box component="strong">info@aanseaa.com</Box>
                  </Typography>
                </Box>
              </Stack>
            </>
          )}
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
    <Box ref={containerRef} sx={{ backgroundColor: C.bg, minHeight: '100vh', overflow: 'hidden', position: 'relative', fontFamily: FONT }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap%27);
        @keyframes glow-pulse { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes pulse-ring  { 0% { transform: scale(0.8); opacity: 0.8; } 100% { transform: scale(2.4); opacity: 0; } }
      `}</style>
 
      {/* Violet glow orbs */}
      <Box sx={{ position: 'absolute', top: '-5%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 65%)', pointerEvents: 'none', zIndex: 0 }} />
      <Box sx={{ position: 'absolute', top: '35%', right: '-8%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 65%)', pointerEvents: 'none', zIndex: 0 }} />
 
      <Box sx={{ position: 'relative', zIndex: 2 }}>
 
        {/* HERO */}
        <motion.div style={{ y: springY, opacity: heroOpacity }}>
          <Box sx={{ pt: { xs: 14, md: 18 }, pb: { xs: 6, md: 8 }, px: { xs: 3, md: 6 }, textAlign: 'center' }}>
 
            {/* Badge pill */}
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.15 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2.2, py: 0.7, mb: 4, borderRadius: '999px', border: '1px solid rgba(167,139,250,0.28)', background: C.violetBg }}>
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: C.violetLight, animation: 'glow-pulse 2s ease-in-out infinite', position: 'relative', '&::after': { content: '""', position: 'absolute', inset: -3, borderRadius: '50%', border: `1.5px solid ${C.violetLight}`, animation: 'pulse-ring 2s ease-out infinite' } }} />
                <Typography sx={{ fontFamily: FONT, fontSize: '0.68rem', fontWeight: 600, color: C.violetLight, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  Get in Touch
                </Typography>
              </Box>
            </motion.div>
 
            {/* Page heading */}
            <Box ref={headingRef} sx={{ mb: 3 }}>
              <motion.div initial={{ opacity: 0, y: 24 }} animate={headingInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
                <Typography
                  variant="h1"
                  sx={{
                    fontFamily: FONT,
                    fontSize: {
                      xs: 'clamp(2.75rem, 15vw, 3.5rem)',
                      sm: 'clamp(3.5rem, 9vw, 4.4rem)',
                      md: 'clamp(4.5rem, 8vw, 5.5rem)',
                    },
                    fontWeight: 800,
                    lineHeight: 1.08,
                    letterSpacing: '-0.04em',
                    mb: 2,
                    pb: 0.5,
                    maxWidth: '100%',
                    overflow: 'visible',
                    overflowWrap: 'normal',
                    background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    display: 'inline-block',
                  }}
                >
                  Let's{' '}
                  <Box
                    component="em"
                    sx={{
                      display: 'inline',
                      fontStyle: 'italic',
                      fontWeight: 400,
                      background: `linear-gradient(120deg,${C.violetLight},#c084fc,${C.violet})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      backgroundSize: '200%',
                      animation: 'shimmer 5s ease infinite',
                      pr: '0.08em',
                      '@keyframes shimmer': {
                        '0%': { backgroundPosition: '0%' },
                        '100%': { backgroundPosition: '200%' },
                      },
                    }}
                  >
                    Connect
                  </Box>
                </Typography>
              </motion.div>
 
              {/* Subtitle */}
              <motion.div initial={{ opacity: 0, y: 12 }} animate={headingInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: 0.18 }}>
                <Typography
                  sx={{
                    color: 'rgba(255,255,255,0.38)',
                    fontFamily: FONT,
                    fontSize: { xs: '0.62rem', md: '0.72rem' },
                    letterSpacing: '0.22em',
                    maxWidth: 580,
                    mx: 'auto',
                    fontWeight: 400,
                    lineHeight: 1.9,
                    textTransform: 'uppercase',
                  }}
                >
                  We bridge the gap between complex technology and human intuition.
                </Typography>
              </motion.div>
            </Box>
          </Box>
        </motion.div>
 
        {/* CONTACT CARDS */}
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 4 }, mb: 3 }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 2.5, alignItems: 'stretch' }}>
            {contactCards.map((card, index) => (
              <CardItem key={index} card={card} index={index} />
            ))}
          </Box>
        </Container>
 
        {/* BOTTOM SECTION */}
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 4 }, pb: 14 }}>
          <BottomSection />
        </Container>
 
      </Box>
    </Box>
  );
};
 
export default ContactUs;