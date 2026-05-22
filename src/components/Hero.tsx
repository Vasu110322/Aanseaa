import React, { useRef } from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';

/* ─── Framer variants ─────────────────────────────────────────────────────── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};
const itemUp = {
  hidden: { opacity: 0, y: 50, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};
const itemUpFast = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

/* ─── Noise texture (base64 SVG filter) ──────────────────────────────────── */
const NoiseSvg = () => (
  <svg style={{ position: 'absolute', width: 0, height: 0 }}>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
      <feBlend in="SourceGraphic" mode="multiply" />
    </filter>
  </svg>
);

/* ─── Orb component ───────────────────────────────────────────────────────── */
const GlowOrb: React.FC<{
  color: string; size: number; top?: string; left?: string; right?: string; bottom?: string; opacity?: number; blur?: number;
}> = ({ color, size, top, left, right, bottom, opacity = 0.35, blur = 120 }) => (
  <Box
    sx={{
      position: 'absolute',
      width: size, height: size,
      top, left, right, bottom,
      borderRadius: '50%',
      background: color,
      filter: `blur(${blur}px)`,
      opacity,
      pointerEvents: 'none',
    }}
  />
);

/* ─── Floating dashboard card preview ────────────────────────────────────── */
const FloatingPreview: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 60, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
    style={{ width: '100%' }}
  >
    <Box
      sx={{
        width: '100%',
        maxWidth: 900,
        mx: 'auto',
        mt: { xs: 4, md: 7 },
        borderRadius: '24px',
        border: '1px solid rgba(255,255,255,0.08)',
        backgroundColor: 'rgba(17,17,17,0.8)',
        backdropFilter: 'blur(20px)',
        overflow: 'hidden',
        boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
        position: 'relative',
      }}
    >
      {/* Window chrome */}
      <Box sx={{ px: 3, py: 2, display: 'flex', alignItems: 'center', gap: 1, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
          <Box key={c} sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: c }} />
        ))}
        <Box sx={{ flex: 1, mx: 2, height: 28, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', px: 2 }}>
          <Typography sx={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)' }}>aanseaa.com/dashboard</Typography>
        </Box>
      </Box>

      {/* Dashboard content */}
      <Box sx={{ p: { xs: 2.5, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 2 }}>
        {/* Stat cards */}
        {[
          { label: 'Active Projects', value: '112', change: '+25%', color: '#7C3AED' },
          { label: 'Industries Covered', value: '15+', change: '+10%', color: '#6366F1' },
          { label: 'Expert', value: '150', change: '+17%', color: '#8B5CF6' },
        ].map((stat) => (
          <Box key={stat.label} sx={{
            p: 2.5, borderRadius: '16px', backgroundColor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <Typography sx={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', mb: 1 }}>{stat.label}</Typography>
            <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>{stat.value}</Typography>
            <Typography sx={{ fontSize: '0.75rem', color: stat.color, mt: 0.5, fontWeight: 600 }}>{stat.change} this month</Typography>
          </Box>
        ))}
      </Box>

      {/* Chart area */}
      <Box sx={{ px: { xs: 2.5, md: 4 }, pb: { xs: 2.5, md: 4 } }}>
        <Box sx={{ borderRadius: '16px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', p: 3, height: 140, position: 'relative', overflow: 'hidden' }}>
          <Typography sx={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', mb: 2 }}>Performance Overview</Typography>
          {/* Simulated chart bars */}
          <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 80, position: 'absolute', bottom: 20, left: 24, right: 24 }}>
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
              <Box key={i} sx={{
                flex: 1, height: `${h}%`, borderRadius: '4px 4px 0 0',
                background: i === 10 ? 'linear-gradient(to top, #7C3AED, #a78bfa)' : 'rgba(124,58,237,0.2)',
                transition: 'all 0.3s ease',
              }} />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Gradient bottom fade */}
      <Box sx={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
        background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
        pointerEvents: 'none',
      }} />
    </Box>
  </motion.div>
);

/* ─── Main Hero component ─────────────────────────────────────────────────── */
export interface HeroProps {
  headline?: string;
  subheadline?: string;
  primaryCtaText?: string;
}

const Hero: React.FC<HeroProps> = ({
  subheadline = 'Beyond Solutions — AANSEAA empowers startups and enterprises with innovative AI-driven digital services that deliver real business outcomes.',
  primaryCtaText = 'Get Started',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <Box
      ref={ref}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'background.default',
        minHeight: '65vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* SVG noise filter */}
      <NoiseSvg />

      {/* Grain texture overlay */}
      <Box
        sx={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      {/* Glowing orbs */}
      <GlowOrb color="rgba(124, 58, 237, 0.6)" size={700} top="-200px" left="50%" opacity={0.3} blur={160} />
      <GlowOrb color="rgba(99, 102, 241, 0.5)" size={500} top="10%" left="-100px" opacity={0.2} blur={140} />
      <GlowOrb color="rgba(139, 92, 246, 0.4)" size={400} top="15%" right="-80px" opacity={0.2} blur={120} />

      {/* Subtle grid lines */}
      <Box sx={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.03,
        backgroundImage: (theme) => `
          linear-gradient(${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.5)'} 1px, transparent 1px),
          linear-gradient(90deg, ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.5)'} 1px, transparent 1px)
        `,
        backgroundSize: '72px 72px',
      }} />

      {/* Parallax wrapper */}
      <motion.div style={{ y, opacity, width: '100%' }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, pt: { xs: 7, md: 9 }, pb: { xs: 3, md: 4 } }}>
          <Box
            component={motion.div}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            sx={{ textAlign: 'center' }}
          >
            {/* Badge */}
            <motion.div variants={itemUp}>
              <Box
                component={motion.span}
                whileHover={{ scale: 1.05 }}
                sx={{
                  display: 'inline-flex', alignItems: 'center', gap: 1,
                  px: 2.5, py: 0.8, mb: 3.5,
                  borderRadius: '999px',
                  border: '1px solid rgba(124, 58, 237, 0.35)',
                  backgroundColor: 'rgba(124, 58, 237, 0.1)',
                  backdropFilter: 'blur(8px)',
                  cursor: 'default',
                }}
              >
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    backgroundColor: (theme) => theme.palette.mode === 'light' ? '#5b21b6' : '#a78bfa',
                    animation: 'pringRingHero 2s ease-out infinite',
                    '@keyframes pringRingHero': {
                      '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(91, 33, 182, 0.7)' : 'rgba(167, 139, 250, 0.7)'}` },
                      '70%': { boxShadow: '0 0 0 8px rgba(167, 139, 250, 0)' },
                      '100%': { boxShadow: '0 0 0 0px rgba(167, 139, 250, 0)' },
                    }
                  }}
                />
                <Typography sx={{
                  color: (theme) => theme.palette.mode === 'light' ? '#6d28d9' : '#a78bfa', fontSize: '0.82rem', fontWeight: 600,
                  letterSpacing: '0.06em',
                }}>
                  AI-POWERED DIGITAL SOLUTIONS
                </Typography>
              </Box>
            </motion.div>

            {/* Main headline */}
            <motion.div variants={itemUp}>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: '2.8rem', sm: '3.8rem', md: '5.5rem', lg: '6.5rem' },
                  fontWeight: 800,
                  lineHeight: 1.0,
                  letterSpacing: '-0.04em',
                  mb: 3,
                  color: 'text.primary',
                }}
              >
                Boost your business{' '}
                <Box
                  component="em"
                  sx={{
                    fontStyle: 'italic',
                    fontWeight: 400,
                    background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#7c3aed,#8b5cf6,#a78bfa)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200%',
                    animation: 'shimmer 5s ease infinite',
                    display: 'inline',
                    pr: '0.08em',
                    '@keyframes shimmer': {
                      '0%': { backgroundPosition: '0%' },
                      '100%': { backgroundPosition: '200%' },
                    },
                  }}
                >
                  with smart minds
                </Box>
                <br />
                today!
              </Typography>
            </motion.div>

            {/* Subheadline */}
            <motion.div variants={itemUp}>
              <Typography
                sx={{
                  maxWidth: '640px',
                  mx: 'auto',
                  fontSize: { xs: '1rem', md: '1.2rem' },
                  lineHeight: 1.7,
                  color: 'text.secondary',
                  mb: 4.5,
                }}
              >
                {subheadline}
              </Typography>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemUp}>
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap', mb: 4 }}>
                <Button
                  component={RouterLink}
                  to="/contact"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 4, py: 1.75,
                    borderRadius: '999px',
                    fontSize: '1rem',
                    fontWeight: 700,
                    backgroundColor: '#7C3AED',
                    boxShadow: '0 0 40px rgba(124,58,237,0.4)',
                    '&:hover': {
                      backgroundColor: '#6D28D9',
                      boxShadow: '0 0 60px rgba(124,58,237,0.6)',
                      transform: 'translateY(-3px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  {primaryCtaText}
                </Button>
                {/* <Button
                  variant="outlined"
                  size="large"
                  startIcon={<PlayArrowIcon />}
                  sx={{
                    px: 4, py: 1.75,
                    borderRadius: '999px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    borderColor: 'divider',
                    color: 'text.secondary',
                    backdropFilter: 'blur(8px)',
                    backgroundColor: 'action.hover',
                    '&:hover': {
                      borderColor: 'divider',
                      backgroundColor: 'action.hover',
                      color: 'text.primary',
                      transform: 'translateY(-3px)',
                      boxShadow: 'none',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Watch Demo
                </Button> */}
              </Box>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={itemUpFast}>
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                {/* Avatar stack */}
                <Box sx={{ display: 'flex' }}>
                  {['#7C3AED', '#6366F1', '#8B5CF6', '#A855F7', '#9B59B6'].map((c, i) => (
                    <Box key={i} sx={{
                      width: 32, height: 32, borderRadius: '50%',
                      backgroundColor: c,
                      border: (theme) => `2px solid ${theme.palette.background.default}`,
                      ml: i === 0 ? 0 : -1.2,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Typography sx={{ fontSize: '0.6rem', fontWeight: 700, color: '#fff' }}>{String.fromCharCode(65 + i)}</Typography>
                    </Box>
                  ))}
                </Box>
                <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>
                  Trusted by <Box component="span" sx={{ color: 'text.primary', fontWeight: 700 }}>50+ businesses</Box> worldwide
                </Typography>
              </Box>
            </motion.div>
          </Box>

          {/* Floating dashboard preview */}
          <FloatingPreview />
        </Container>
      </motion.div>

      {/* Bottom gradient fade to next section */}
      <Box sx={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px', zIndex: 1,
        background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
        pointerEvents: 'none',
      }} />
    </Box>
  );
};

export default Hero;
