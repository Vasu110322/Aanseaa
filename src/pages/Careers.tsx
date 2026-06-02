import React, { useState } from 'react';
import { Box, Typography, Container, useTheme } from '@mui/material';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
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

function AnimatedHeadlineWords() {
  return (
    <Box
      component="em"
      sx={{
        display: 'inline',
        fontStyle: 'italic',
        fontWeight: 400,
        background: (theme) => theme.palette.mode === 'light'
          ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)'
          : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        backgroundSize: '200%',
        animation: 'shimmer 5s ease infinite',
        fontFamily: FONT,
        pr: '0.08em',
        '@keyframes shimmer': {
          '0%': { backgroundPosition: '0%' },
          '100%': { backgroundPosition: '200%' },
        }
      }}
    >
      Robust & Growing Team
    </Box>
  );
}

// ── Apply button — simple "Apply →" pill ─────────────────────────────────────
function ApplyButton() {
  const V = useV();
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
  const V = useV();

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      sx={{
        p: { xs: 3, md: 3.5 },
        borderRadius: '24px',
        backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(17, 17, 17, 0.4)',
        backdropFilter: 'blur(20px)',
        border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.12)' : 'rgba(255, 255, 255, 0.06)'}`,
        boxShadow: (theme) => theme.palette.mode === 'light'
          ? '0 10px 30px -10px rgba(124, 58, 237, 0.05)'
          : '0 20px 40px -15px rgba(0, 0, 0, 0.3)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'pointer',
        height: '100%',
        '&:hover': {
          borderColor: 'rgba(124,58,237,0.45)',
          transform: 'translateY(-6px)',
          boxShadow: (theme) => theme.palette.mode === 'light'
            ? '0 20px 40px -10px rgba(124, 58, 237, 0.18)'
            : '0 30px 60px -15px rgba(0, 0, 0, 0.6), 0 0 50px rgba(124, 58, 237, 0.15)',
          '& .icon-wrapper': {
            background: (theme) => theme.palette.mode === 'light'
              ? 'linear-gradient(135deg, #6d28d9, #7c3aed)'
              : 'linear-gradient(135deg, #7c3aed, #c084fc)',
            borderColor: 'transparent',
            color: '#FFFFFF',
            transform: 'scale(1.12) rotate(-4deg)',
            boxShadow: `0 0 20px rgba(124,58,237,0.45)`,
          },
          '& .icon-wrapper::before': {
            animation: 'iconRipple1 1.2s ease-out infinite',
          },
          '& .icon-wrapper::after': {
            animation: 'iconRipple2 1.2s ease-out 0.35s infinite',
          },
          '& .feature-glow': {
            opacity: 1,
          },
          '& .card-heading': {
            color: 'text.primary',
          },
          '& .violet-rule': {
            width: '100%',
          }
        },
        '@keyframes iconRipple1': {
          '0%': { transform: 'scale(1)', opacity: 0.5 },
          '100%': { transform: 'scale(1.55)', opacity: 0 },
        },
        '@keyframes iconRipple2': {
          '0%': { transform: 'scale(1)', opacity: 0.4 },
          '100%': { transform: 'scale(1.7)', opacity: 0 },
        }
      }}
    >
      <Box
        className="feature-glow"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `radial-gradient(ellipse at 0% 0%, rgba(124,58,237,0.13) 0%, transparent 60%)`,
          opacity: 0,
          transition: 'opacity 0.4s ease',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <Box
        className="icon-wrapper"
        sx={{
          width: 54,
          height: 54,
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.08)' : 'rgba(255, 255, 255, 0.03)',
          border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.18)' : 'rgba(255, 255, 255, 0.05)'}`,
          color: (theme) => theme.palette.mode === 'light' ? 'primary.main' : 'rgba(255, 255, 255, 0.7)',
          mb: 3,
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: 1,
          position: 'relative',
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            inset: -6,
            borderRadius: '20px',
            opacity: 0,
            pointerEvents: 'none',
          },
          '&::before': {
            border: '1.5px solid #a78bfa',
          },
          '&::after': {
            border: '1.5px solid #7c3aed',
          }
        }}
      >
        <Box
          sx={{
            display: 'flex',
            color: 'inherit',
            '& svg': { fontSize: '24px !important' },
          }}
        >
          {offer.icon}
        </Box>
      </Box>
      <Typography
        className="card-heading"
        sx={{
          fontFamily: FONT,
          fontSize: '1.25rem',
          fontWeight: 700,
          color: 'text.primary',
          mb: 1.5,
          transition: 'color 0.3s ease',
          zIndex: 1,
        }}
      >
        {offer.title}
      </Typography>
      <Box
        className="violet-rule"
        sx={{
          height: '1px',
          width: '32px',
          background: `linear-gradient(to right, ${V.deep}, transparent)`,
          mb: 2.5,
          transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
          zIndex: 1,
        }}
      />
      <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary', lineHeight: 1.7, fontFamily: FONT, zIndex: 1 }}>
        {offer.desc}
      </Typography>
    </Box>
  );
}

// ── CopyEmail (bottom CTA banner) ─────────────────────────────────────────────
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const email = 'info@aanseaa.com';
  const V = useV();
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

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
        background: copied
          ? (isLight ? 'rgba(16, 185, 129, 0.05)' : 'rgba(16, 185, 129, 0.08)')
          : (isLight ? 'rgba(124, 58, 237, 0.05)' : 'rgba(124, 58, 237, 0.08)'),
        border: `1.5px solid ${copied
          ? (isLight ? 'rgba(16, 185, 129, 0.4)' : 'rgba(110, 231, 183, 0.5)')
          : (isLight ? 'rgba(124, 58, 237, 0.25)' : 'rgba(167, 139, 250, 0.45)')
          }`,
        transition: 'all 0.3s',
        userSelect: 'none',
        '&:hover': {
          borderColor: copied
            ? (isLight ? '#059669' : 'rgba(110,231,183,0.7)')
            : V.mid,
          boxShadow: copied
            ? (isLight
              ? '0 0 28px rgba(16,185,129,0.15), inset 0 0 20px rgba(16,185,129,0.02)'
              : '0 0 28px rgba(16,185,129,0.25), inset 0 0 20px rgba(16,185,129,0.05)')
            : (isLight
              ? '0 0 28px rgba(124,58,237,0.15), inset 0 0 20px rgba(124,58,237,0.02)'
              : `0 0 28px rgba(124,58,237,0.35), inset 0 0 20px rgba(124,58,237,0.07)`),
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
          background: copied
            ? (isLight ? 'rgba(16, 185, 129, 0.12)' : 'rgba(16, 185, 129, 0.12)')
            : (isLight ? 'rgba(124, 58, 237, 0.15)' : 'rgba(124, 58, 237, 0.15)'),
          border: `1px solid ${copied
            ? (isLight ? 'rgba(16, 185, 129, 0.25)' : 'rgba(110, 231, 183, 0.3)')
            : (isLight ? 'rgba(124, 58, 237, 0.25)' : 'rgba(167, 139, 250, 0.3)')
            }`,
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
          stroke={
            copied
              ? (isLight ? '#059669' : '#6ee7b7')
              : (isLight ? '#6d28d9' : '#a78bfa')
          }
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
            color: copied
              ? (isLight ? '#059669' : '#6ee7b7')
              : (isLight ? '#1f2937' : '#e2d9ff'),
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
          background: copied
            ? (isLight ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.15)')
            : (isLight ? 'rgba(124, 58, 237, 0.12)' : 'rgba(124, 58, 237, 0.12)'),
          border: `1px solid ${copied
            ? (isLight ? 'rgba(16, 185, 129, 0.25)' : 'rgba(110, 231, 183, 0.3)')
            : (isLight ? 'rgba(124, 58, 237, 0.2)' : 'rgba(167, 139, 250, 0.2)')
            }`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s',
          transform: copied ? 'scale(1.1)' : 'scale(1)',
        }}
      >
        {copied ? (
          <CheckIcon sx={{ fontSize: 15, color: isLight ? '#059669' : '#6ee7b7' }} />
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
        background: (theme) => `
          radial-gradient(circle at top right, rgba(124, 58, 237, 0.15), transparent 35%),
          radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.08), transparent 30%),
          ${theme.palette.background.default}
        `,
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

      <Box sx={{ position: 'relative', zIndex: 2, pt: { xs: 12, md: 15 }, pb: { xs: 2, sm: 3, md: 4 } }}>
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
                border: '1px solid rgba(124, 58, 237, 0.35)',
                backgroundColor: 'rgba(124, 58, 237, 0.1)',
                backdropFilter: 'blur(8px)',
                cursor: 'default',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': { boxShadow: '0 0 16px rgba(124,58,237,0.25)' },
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: (theme) => theme.palette.mode === 'light' ? '#5b21b6' : '#a78bfa',
                  animation: 'pringRingCareers 2s ease-out infinite',
                  '@keyframes pringRingCareers': {
                    '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(91, 33, 182, 0.7)' : 'rgba(167, 139, 250, 0.7)'}` },
                    '70%': { boxShadow: '0 0 0 8px rgba(167, 139, 250, 0)' },
                    '100%': { boxShadow: '0 0 0 0px rgba(167, 139, 250, 0)' },
                  }
                }}
              />
              <Typography
                sx={{
                  color: (theme) => theme.palette.mode === 'light' ? '#6d28d9' : '#a78bfa',
                  fontSize: { xs: '0.72rem', sm: '0.82rem' },
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontFamily: FONT,
                }}
              >
                Careers
              </Typography>
            </Box>

            {/* ── HEADING: now matches ContactUs h1 sizes exactly ── */}
            <Typography
              variant="h1"
              sx={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: { xs: '2rem', sm: '2.8rem', md: '3.8rem', lg: '4.2rem' },
                letterSpacing: '-0.04em',
                lineHeight: 1.08,
                mb: 2,
                color: 'text.primary',
              }}
            >
              We're{' '}
              <Box
                component="em"
                sx={{
                  fontWeight: 400,
                  background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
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

            {/* ── SUBTITLE ── */}
            <Typography
              sx={{
                color: 'text.secondary',
                fontFamily: FONT,
                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                maxWidth: 640,
                mx: 'auto',
                fontWeight: 400,
                lineHeight: 1.6,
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
                    color: 'text.primary',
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
                    color: 'text.primary',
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
                fontWeight: 700,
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