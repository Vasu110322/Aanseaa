import React, { useState, useRef } from 'react';
import { Box, Typography, Container, useTheme } from '@mui/material';
import { motion, AnimatePresence, type Variants, useInView } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import WorkOutlinedIcon from '@mui/icons-material/WorkOutlined';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import GroupsIcon from '@mui/icons-material/Groups';
import BalanceIcon from '@mui/icons-material/Balance';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
 
// ── Design Tokens ────────────────────────────────────────────────────────────
const useV = () => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  return {
    deep: '#7c3aed',
    mid: isLight ? '#5b21b6' : '#a78bfa',
    light: '#c084fc',
    tagBg: isLight ? 'rgba(91, 33, 182, 0.1)' : 'rgba(124,58,237,0.10)',
    tagBd: isLight ? 'rgba(91, 33, 182, 0.3)' : 'rgba(167,139,250,0.28)',
    glow: isLight ? 'rgba(91, 33, 182, 0.12)' : 'rgba(124,58,237,0.18)',
    glowMd: isLight ? 'rgba(91, 33, 182, 0.20)' : 'rgba(124,58,237,0.30)',
  };
};
 
const FONT = '"Inter", "Segoe UI", sans-serif';
 
// ── Data ─────────────────────────────────────────────────────────────────────
type Opening = {
  title: string;
  subtitle?: string;
  type: string;
  mode: string;
  exp: string;
  skills: string;
  icon: React.ReactNode;
  summary: string;
};
 
const openings: Opening[] = [
  {
    title: 'UI/UX Developer',
    type: 'Full Time',
    mode: 'Hybrid',
    exp: '5 Years',
    skills: 'HTML5, JavaScript, jQuery, CSS',
    icon: <CodeIcon sx={{ fontSize: 20 }} />,
    summary:
      'We are looking for a creative and detail-oriented UI/UX Developer to design and implement intuitive, pixel-perfect interfaces. You will collaborate with product and engineering teams to bring great user experiences to life across web and mobile platforms.',
  },
  {
    title: 'Senior C# Engineer',
    subtitle: 'Cloud & Microservices Experience',
    type: 'Full Time',
    mode: 'Remote',
    exp: '5+ Years',
    skills: 'C#, .NET, Cloud (Azure/AWS), Microservices, Docker',
    icon: <StorageIcon sx={{ fontSize: 20 }} />,
    summary:
      'We need a seasoned C# engineer experienced with distributed systems and cloud-native architectures. You will design scalable microservices, lead technical discussions, and mentor junior engineers in a fast-moving product environment.',
  },
  {
    title: 'DevOps Engineer',
    type: 'Full Time',
    mode: 'On-site',
    exp: '4+ Years',
    skills: 'AWS, Docker, Kubernetes, CI/CD, Terraform',
    icon: <WorkOutlinedIcon sx={{ fontSize: 20 }} />,
    summary:
      'Join our infrastructure team to build, automate, and maintain robust deployment pipelines. You will own CI/CD processes, cloud infrastructure, container orchestration, and observability tooling that powers our global product suite.',
  },
];
 
const offers = [
  {
    title: 'Exciting Projects',
    desc: 'We focus on industries like High-Tech, communication, media, healthcare, retail and telecom. Our customer list is full of fantastic global brands.',
    icon: <RocketLaunchIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: 'Collaborative Team',
    desc: 'You can expand your skills by collaborating with a diverse team of highly talented people in an open, laidback environment.',
    icon: <GroupsIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: 'Work-Life Balance',
    desc: 'AANSEAA prioritizes work-life balance, which is why we offer flexible work schedules, and opportunities to work from home.',
    icon: <BalanceIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: 'Excellent Benefits',
    desc: 'We provide our employees with competitive salaries, family medical insurance, periodic health awareness programs, and more.',
    icon: <CardGiftcardIcon sx={{ fontSize: 24 }} />,
  },
];
 
const easeOutQuint = [0.16, 1, 0.3, 1] as const;
 
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: easeOutQuint },
  }),
};
 
// ── TASK 1: Animated words for "Robust & Growing Team" ───────────────────────
const animatedWords = ['Robust', '&', 'Growing', 'Team'];
 
function AnimatedHeadlineWords() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
 
  return (
    <Box
      ref={ref}
      component="span"
      sx={{ display: 'inline', fontFamily: FONT }}
    >
      {animatedWords.map((word, i) => (
        <motion.span
          key={word + i}
          initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{
            duration: 0.65,
            delay: 0.1 + i * 0.13,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: 'inline-block', marginRight: word === '&' ? '0.3em' : '0.22em' }}
        >
          <Box
            component="span"
            sx={{
              fontFamily: FONT,
              fontWeight: 800,
              background: `linear-gradient(120deg, ${V.mid} 0%, ${V.light} 50%, #e879f9 100%)`,
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: `wordShimmer 4s linear ${i * 0.4}s infinite`,
              display: 'inline',
              letterSpacing: '-0.03em',
            }}
          >
            {word}
          </Box>
        </motion.span>
      ))}
    </Box>
  );
}
 
// ── Apply button — simple "Apply →" pill ─────────────────────────────────────
function ApplyButton() {
  return (
    <Box
      component="a"
      href="mailto:info@aanseaa.com"
      onClick={(e: React.MouseEvent) => e.stopPropagation()}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        mt: 3,
        px: 2.8,
        py: 1.15,
        borderRadius: '100px',
        border: `1.5px solid rgba(167,139,250,0.35)`,
        background: 'rgba(124,58,237,0.08)',
        color: V.mid,
        textDecoration: 'none',
        fontFamily: FONT,
        fontSize: '0.82rem',
        fontWeight: 600,
        letterSpacing: '0.04em',
        transition: 'all 0.25s ease',
        userSelect: 'none',
        '&:hover': {
          borderColor: V.mid,
          background: 'rgba(124,58,237,0.18)',
          color: 'text.primary',
          transform: 'translateY(-2px)',
          boxShadow: `0 6px 24px rgba(124,58,237,0.28)`,
        },
        '&:active': { transform: 'translateY(0)' },
      }}
    >
      Apply
      <Box component="span" sx={{ fontSize: '1rem', lineHeight: 1, mt: '1px' }}>→</Box>
    </Box>
  );
}
 
// ── JobCard with redesigned Apply button ─────────────────────────────────────
function JobCard({
  job,
  index,
  open,
  onToggle,
}: {
  job: Opening;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const V = useV();
  return (
    <motion.div variants={fadeUp} custom={index} initial="hidden" whileInView="show" viewport={{ once: true }}>
      <Box
        onClick={onToggle}
        sx={{
          mb: 2.5,
          borderRadius: '18px',
          border: '1px solid',
          borderColor: open ? V.tagBd : 'divider',
          background: open
            ? `linear-gradient(145deg, ${V.tagBd}, rgba(124,58,237,0.02))`
            : 'background.paper',
          backdropFilter: 'blur(12px)',
          cursor: 'pointer',
          overflow: 'hidden',
          transition: 'all 0.35s',
          boxShadow: open ? `0 0 32px ${V.glow}` : 'none',
          '&:hover': { borderColor: V.tagBd, boxShadow: `0 0 24px ${V.glow}` },
        }}
      >
        {/* Header row */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'row', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            px: { xs: 2, sm: 3 },
            py: { xs: 2, sm: 2.5 },
            gap: { xs: 1.5, sm: 2 },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 }, flex: 1, minWidth: 0 }}>
            <Box
              sx={{
                width: { xs: 36, sm: 40 },
                height: { xs: 36, sm: 40 },
                borderRadius: '12px',
                background: V.tagBg,
                border: `1px solid ${V.tagBd}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: V.mid,
                flexShrink: 0,
              }}
            >
              {job.icon}
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: 'text.primary',
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  lineHeight: 1.2,
                  fontFamily: FONT,
                }}
              >
                {job.title}
              </Typography>
              {job.subtitle && (
                <Typography
                  sx={{ fontSize: '0.75rem', color: 'text.secondary', mt: 0.3, fontFamily: FONT }}
                >
                  {job.subtitle}
                </Typography>
              )}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mt: 0.8 }}>
                {[job.type, job.mode, `${job.exp} exp`].map((tag) => (
                  <Box
                    key={tag}
                    sx={{
                      px: 1.2,
                      py: 0.3,
                      borderRadius: '100px',
                      background: V.tagBg,
                      border: `1px solid ${V.tagBd}`,
                      color: V.mid,
                      fontSize: '0.6rem',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      fontFamily: FONT,
                    }}
                  >
                    {tag}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
 
          {/* Expand toggle */}
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              flexShrink: 0,
              background: open ? V.tagBg : 'background.paper',
              border: '1px solid', borderColor: open ? V.tagBd : 'divider',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: open ? V.mid : 'text.secondary',
              transition: 'all 0.3s',
            }}
          >
            {open ? <RemoveIcon sx={{ fontSize: 16 }} /> : <AddIcon sx={{ fontSize: 16 }} />}
          </Box>
        </Box>
 
        {/* Expanded body */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <Box
                onClick={(e) => e.stopPropagation()}
                sx={{ px: { xs: 2, sm: 3 }, pb: { xs: 2.5, sm: 3 }, pt: 0, borderTop: '1px solid', borderColor: 'divider' }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '1px',
                    mb: 2.5,
                    background: `linear-gradient(90deg, ${V.deep}, transparent)`,
                    opacity: 0.5,
                  }}
                />
 
                {/* Skills + Exp grid */}
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                    gap: 2,
                    mb: 2.5,
                  }}
                >
                  {[
                    { label: 'Key Skills', value: job.skills },
                    { label: 'Experience', value: job.exp },
                  ].map((item) => (
                    <Box
                      key={item.label}
                      sx={{
                        p: 2,
                        borderRadius: '12px',
                        background: 'background.paper',
                        border: '1px solid', borderColor: 'divider',
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          color: V.mid,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          mb: 0.5,
                          fontFamily: FONT,
                        }}
                      >
                        {item.label}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '0.85rem',
                          color: 'text.secondary',
                          fontWeight: 400,
                          fontFamily: FONT,
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
 
                <Typography
                  sx={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: V.mid,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    mb: 1,
                    fontFamily: FONT,
                  }}
                >
                  Position Summary
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.88rem',
                    color: 'text.secondary',
                    lineHeight: 1.8,
                    fontFamily: FONT,
                    mb: 0.5,
                  }}
                >
                  {job.summary}
                </Typography>
 
                {/* Apply button */}
                <ApplyButton />
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </motion.div>
  );
}
 
// ── OfferCard ────────────────────────────────────────────────────────────────
function OfferCard({ offer, index }: { offer: (typeof offers)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const V = useV();
 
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
          p: { xs: 3, md: 3.5 },
          borderRadius: '16px',
          backgroundColor: 'background.paper',
          border: '1px solid',
          borderColor: hovered ? 'rgba(124,58,237,0.45)' : 'divider',
          position: 'relative',
          overflow: 'hidden',
          transition: 'border-color 0.3s ease, transform 0.3s ease',
          transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
          height: '100%',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at 0% 0%, rgba(124,58,237,0.13) 0%, transparent 60%)`,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.4s ease',
            pointerEvents: 'none',
          },
        }}
      >
        {/* Icon badge */}
        <Box sx={{ position: 'relative', width: 48, height: 48, mb: 2.5 }}>
          {hovered && (
            <>
              <Box
                sx={{
                  position: 'absolute',
                  inset: -6,
                  borderRadius: '18px',
                  border: `1.5px solid ${V.mid}`,
                  opacity: 0,
                  animation: 'iconRipple1 1.2s ease-out infinite',
                  '@keyframes iconRipple1': {
                    '0%': { transform: 'scale(1)', opacity: 0.5 },
                    '100%': { transform: 'scale(1.55)', opacity: 0 },
                  },
                  pointerEvents: 'none',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: -6,
                  borderRadius: '18px',
                  border: `1.5px solid ${V.deep}`,
                  opacity: 0,
                  animation: 'iconRipple2 1.2s ease-out 0.35s infinite',
                  '@keyframes iconRipple2': {
                    '0%': { transform: 'scale(1)', opacity: 0.4 },
                    '100%': { transform: 'scale(1.7)', opacity: 0 },
                  },
                  pointerEvents: 'none',
                }}
              />
            </>
          )}
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: hovered ? `linear-gradient(135deg, ${V.deep}, ${V.light})` : V.tagBg,
              border: `1px solid ${hovered ? 'transparent' : V.tagBd}`,
              color: '#fff',
              transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease',
              boxShadow: hovered ? `0 0 20px rgba(124,58,237,0.55), 0 0 40px rgba(124,58,237,0.25)` : 'none',
              transform: hovered ? 'scale(1.12) rotate(-4deg)' : 'scale(1) rotate(0deg)',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                color: hovered ? 'text.primary' : V.mid,
                transition: 'color 0.3s ease',
                '& svg': { fontSize: '24px !important' },
              }}
            >
              {offer.icon}
            </Box>
          </Box>
        </Box>
 
        <Typography
          sx={{
            fontFamily: FONT,
            fontSize: '1.05rem',
            fontWeight: 600,
            color: hovered ? 'text.primary' : 'text.secondary',
            mb: 1.5,
            transition: 'color 0.3s ease',
          }}
        >
          {offer.title}
        </Typography>
 
        <Box
          sx={{
            height: '1px',
            width: hovered ? '100%' : '32px',
            background: `linear-gradient(to right, ${V.deep}, transparent)`,
            mb: 2.5,
            transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
          }}
        />
 
        <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary', lineHeight: 1.7, fontFamily: FONT }}>
          {offer.desc}
        </Typography>
      </Box>
    </motion.div>
  );
}
 
// ── CopyEmail (bottom CTA banner) ─────────────────────────────────────────────
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const email = 'info@aanseaa.com';
  const V = useV();
 
  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(ta);
      }
    };
    const run = async () => {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          return;
        } catch {
          /* ignore */
        }
      }
      fallback();
    };
    run().finally(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };
 
  return (
    <Box
      onClick={handleCopy}
      role="button"
      aria-label="Copy email address"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: { xs: 1, sm: 1.5 },
        cursor: 'pointer',
        mt: 3,
        px: { xs: 1.5, sm: 2 },
        py: 1.4,
        borderRadius: '14px',
        background: 'transparent',
        border: `1.5px solid ${copied ? 'rgba(110,231,183,0.5)' : 'rgba(167,139,250,0.45)'}`,
        transition: 'all 0.3s',
        userSelect: 'none',
        '&:hover': {
          borderColor: copied ? 'rgba(110,231,183,0.7)' : V.mid,
          boxShadow: copied
            ? '0 0 28px rgba(16,185,129,0.25), inset 0 0 20px rgba(16,185,129,0.05)'
            : `0 0 28px rgba(124,58,237,0.35), inset 0 0 20px rgba(124,58,237,0.07)`,
          transform: 'translateY(-2px)',
        },
        '&:active': { transform: 'translateY(0px)' },
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: '9px',
          flexShrink: 0,
          background: copied ? 'rgba(16,185,129,0.12)' : 'rgba(124,58,237,0.15)',
          border: `1px solid ${copied ? 'rgba(110,231,183,0.3)' : 'rgba(167,139,250,0.3)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s',
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke={copied ? '#6ee7b7' : '#a78bfa'}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <polyline points="2,4 12,13 22,4" />
        </svg>
      </Box>
 
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2px', textAlign: 'left' }}>
        <Typography
          sx={{
            fontSize: '0.95rem',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
            color: copied ? '#6ee7b7' : '#e2d9ff',
            transition: 'color 0.3s',
            fontFamily: FONT,
          }}
        >
          {email}
        </Typography>
      </Box>
 
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: '8px',
          flexShrink: 0,
          ml: 0.5,
          background: copied ? 'rgba(16,185,129,0.15)' : 'rgba(124,58,237,0.12)',
          border: `1px solid ${copied ? 'rgba(110,231,183,0.3)' : 'rgba(167,139,250,0.2)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s',
          transform: copied ? 'scale(1.1)' : 'scale(1)',
        }}
      >
        {copied ? (
          <CheckIcon sx={{ fontSize: 15, color: '#6ee7b7' }} />
        ) : (
          <ContentCopyIcon sx={{ fontSize: 15, color: V.mid }} />
        )}
      </Box>
    </Box>
  );
}
 
// ── Main Page ─────────────────────────────────────────────────────────────────
const Careers: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const V = useV();
 
  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
        minHeight: '100vh',
        position: 'relative',
        overflowX: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* Keyframes */}
      <style>{`
        @keyframes wordShimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes shimmer {
          0% { background-position: 0%; }
          100% { background-position: 200%; }
        }
        * { box-sizing: border-box; }
      `}</style>
 
      {/* BG orbs */}
      <Box
        sx={{
          position: 'fixed',
          width: { xs: 320, sm: 440, md: 700 },
          height: { xs: 320, sm: 440, md: 700 },
          top: { xs: -140, md: -250 },
          left: { xs: -160, md: -200 },
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(124,58,237,.09) 0%,transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
          animation: 'drift1 22s ease-in-out infinite',
          '@keyframes drift1': {
            '0%,100%': { transform: 'translate(0,0)' },
            '50%': { transform: 'translate(60px,50px)' },
          },
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          width: { xs: 260, sm: 360, md: 500 },
          height: { xs: 260, sm: 360, md: 500 },
          bottom: { xs: -120, md: -120 },
          right: { xs: -140, md: -140 },
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(192,132,252,.07) 0%,transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
          animation: 'drift2 26s ease-in-out infinite',
          '@keyframes drift2': {
            '0%,100%': { transform: 'translate(0,0)' },
            '50%': { transform: 'translate(-50px,-60px)' },
          },
        }}
      />
      {/* Noise texture */}
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          opacity: 0.025,
          pointerEvents: 'none',
          zIndex: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
 
      <Box sx={{ position: 'relative', zIndex: 2, py: { xs: 2, sm: 3, md: 4 } }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
 
          {/* ── HERO ── */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            sx={{ textAlign: 'center', mb: { xs: 8, sm: 10, md: 14 } }}
          >
            {/* Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2.2,
                py: 0.7,
                mb: 4,
                borderRadius: '999px',
                border: `1px solid ${V.tagBd}`,
                background: V.tagBg,
                color: V.mid,
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                fontFamily: FONT,
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: V.mid,
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    inset: -3,
                    borderRadius: '50%',
                    border: `1.5px solid ${V.mid}`,
                    animation: 'pring 2s ease-out infinite',
                  },
                  '@keyframes pring': {
                    '0%': { transform: 'scale(1)', opacity: 0.7 },
                    '70%': { transform: 'scale(2.4)', opacity: 0 },
                    '100%': { opacity: 0 },
                  },
                }}
              />
              Careers
            </Box>
 
            {/* ── HEADING: now matches ContactUs h1 sizes exactly ── */}
            <Typography
              variant="h1"
              sx={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: {
                  xs: 'clamp(1.8rem, 8vw, 2.4rem)',
                  sm: 'clamp(2.2rem, 6vw, 3rem)',
                  md: 'clamp(2.8rem, 5vw, 3.5rem)',
                },
                letterSpacing: '-0.04em',
                lineHeight: 1.08,
                mb: 2,
                background: (theme) => `linear-gradient(120deg,${theme.palette.text.primary} 40%,${theme.palette.mode === 'light' ? '#7c3aed' : '#c084fc'} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              We're{' '}
              <Box
                component="em"
                sx={{
                  fontWeight: 400,
                  background: `linear-gradient(120deg,${V.light},${V.mid},${V.deep})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundSize: '200%',
                  animation: 'shimmer 5s ease infinite',
                  fontFamily: FONT,
                }}
              >
                Hiring
              </Box>
            </Typography>
 
            {/* ── SUBTITLE: now matches ContactUs subtitle sizes exactly ── */}
            <Typography
              sx={{
                color: 'text.secondary',
                fontFamily: FONT,
                fontSize: { xs: '0.58rem', sm: '0.65rem', md: '0.72rem' },
                letterSpacing: { xs: '0.12em', sm: '0.18em', md: '0.22em' },
                maxWidth: 580,
                mx: 'auto',
                fontWeight: 400,
                lineHeight: 1.9,
                textTransform: 'uppercase',
                px: { xs: 1, sm: 0 },
              }}
            >
              Join Our Team
            </Typography>
          </Box>
 
          {/* ── TWO-COLUMN CONTENT ── */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: { xs: 6, sm: 8, md: 10 },
              mb: { xs: 8, sm: 10, md: 16 },
            }}
          >
            {/* Openings */}
            <Box>
              <Box sx={{ mb: 4 }}>
                <Typography
                  sx={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: V.mid,
                    mb: 1.5,
                    fontFamily: FONT,
                  }}
                >
                  Open Positions
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: FONT,
                    fontWeight: 700,
                    color: '#fff',
                    letterSpacing: '-0.02em',
                    fontSize: { xs: '1.4rem', sm: '1.6rem', md: '1.75rem' },
                  }}
                >
                  Current Openings
                </Typography>
                <Box
                  sx={{
                    width: 40,
                    height: 2,
                    mt: 1.5,
                    background: `linear-gradient(90deg,${V.deep},transparent)`,
                    borderRadius: 2,
                  }}
                />
              </Box>
              {openings.map((job, i) => (
                <JobCard
                  key={i}
                  job={job}
                  index={i}
                  open={expandedIndex === i}
                  onToggle={() => setExpandedIndex(expandedIndex === i ? null : i)}
                />
              ))}
            </Box>
 
            {/* What We Offer */}
            <Box>
              <Box sx={{ mb: 4 }}>
                <Typography
                  sx={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: V.mid,
                    mb: 1.5,
                    fontFamily: FONT,
                  }}
                >
                  Why Aanseaa
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: FONT,
                    fontWeight: 700,
                    color: '#fff',
                    letterSpacing: '-0.02em',
                    fontSize: { xs: '1.4rem', sm: '1.6rem', md: '1.75rem' },
                  }}
                >
                  What We Offer
                </Typography>
                <Box
                  sx={{
                    width: 40,
                    height: 2,
                    mt: 1.5,
                    background: `linear-gradient(90deg,${V.deep},transparent)`,
                    borderRadius: 2,
                  }}
                />
              </Box>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: { xs: 2, sm: 2.5 },
                }}
              >
                {offers.map((offer, i) => (
                  <OfferCard key={i} offer={offer} index={i} />
                ))}
              </Box>
            </Box>
          </Box>
 
          {/* ── CTA BANNER ── */}
          <Box
            sx={{
              textAlign: 'center',
              p: { xs: 4, sm: 6, md: 9 },
              borderRadius: { xs: '20px', md: '28px' },
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${V.tagBd}`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(ellipse at center, rgba(124,58,237,0.12) 0%, transparent 70%)`,
              }}
            />
 
            <Typography
              sx={{
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: V.mid,
                mb: 2.5,
                position: 'relative',
                fontFamily: FONT,
              }}
            >
              Join Us
            </Typography>
 
            <Typography
              variant="h4"
              sx={{
                fontFamily: FONT,
                fontWeight: 800,
                color: 'text.primary',
                mb: 2,
                position: 'relative',
                fontSize: { xs: '1.35rem', sm: '1.6rem', md: '2rem' },
                lineHeight: 1.25,
                letterSpacing: '-0.02em',
              }}
            >
              Be Part of Aanseaa's{' '}
              <AnimatedHeadlineWords />
            </Typography>
 
            <Typography
              sx={{
                color: 'text.secondary',
                fontSize: { xs: '0.88rem', sm: '0.95rem' },
                mb: 1,
                position: 'relative',
                fontFamily: FONT,
              }}
            >
              If you are interested in applying, please forward your resume to the email below.
            </Typography>
 
            <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <CopyEmail />
            </Box>
          </Box>
 
        </Container>
      </Box>
    </Box>
  );
};
 
export default Careers;