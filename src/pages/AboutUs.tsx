import React, { useRef } from 'react';
import { Box, Container, Typography } from '@mui/material';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import WhoWeAreSection from '../components/about_us/WhoWeAreSection';
import WhyChooseUs from '../components/about_us/WhyChooseUs';
import MissionVision from '../components/about_us/MissionVision';
import { revealUp, staggerReveal } from '../design';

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

const AboutUs: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 160]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -40]);

  return (
    <Box sx={{ backgroundColor: 'background.default', overflow: 'hidden', position: 'relative', marginTop: '-64px' }}>

      <Box sx={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <Box
          ref={heroRef}
          sx={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            pt: { xs: 7, md: 9 },
            pb: { xs: 5, md: 6 },
            position: 'relative',
            overflow: 'hidden',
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

          {/* Subtle grid lines */}
          <Box sx={{
            position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.03,
            backgroundImage: (theme) => `
              linear-gradient(${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.5)'} 1px, transparent 1px),
              linear-gradient(90deg, ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.5)'} 1px, transparent 1px)
            `,
            backgroundSize: '72px 72px',
          }} />

          {/* Glowing orbs wrapped in parallax motion container */}
          <Box
            component={motion.div}
            style={{ y: heroImageY }}
            sx={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 0,
            }}
          >
            <GlowOrb color="rgba(124, 58, 237, 0.6)" size={700} top="-250px" left="50%" opacity={0.3} blur={160} />
            <GlowOrb color="rgba(99, 102, 241, 0.5)" size={500} top="0%" left="-150px" opacity={0.2} blur={140} />
            <GlowOrb color="rgba(139, 92, 246, 0.4)" size={400} top="5%" right="-100px" opacity={0.2} blur={120} />
          </Box>

          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
            <motion.div
              style={{ y: heroContentY }}
              initial="hidden"
              animate="visible"
              variants={staggerReveal}
            >
              <Box sx={{ maxWidth: 880, mx: 'auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <motion.div variants={revealUp}>
                  <Box
                    component={motion.span}
                    whileHover={{ scale: 1.05 }}
                    sx={{
                      display: 'inline-flex', alignItems: 'center', gap: 1,
                      px: 2.5, py: 0.8, mb: 2.5, // Reduced mb from 3.5 to 2.5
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
                        animation: 'pringRingAboutUs 2s ease-out infinite',
                        '@keyframes pringRingAboutUs': {
                          '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(91, 33, 182, 0.7)' : 'rgba(167, 139, 250, 0.7)'}` },
                          '70%': { boxShadow: '0 0 0 8px rgba(167, 139, 250, 0)' },
                          '100%': { boxShadow: '0 0 0 0px rgba(167, 139, 250, 0)' },
                        }
                      }}
                    />
                    <Typography sx={{
                      color: (theme) => theme.palette.mode === 'light' ? '#6d28d9' : '#a78bfa', fontSize: '0.82rem', fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}>
                      About Aanseaa
                    </Typography>
                  </Box>
                </motion.div>

                <motion.div variants={revealUp}>
                  <Typography
                    variant="h1"
                    sx={{
                      mt: 1,
                      fontWeight: 800,
                      letterSpacing: '-0.04em',
                      lineHeight: 1.08,
                      pb: 0.5,
                      fontSize: { xs: '2.8rem', sm: '3.8rem', md: '4.8rem' },
                      background: (theme) => `linear-gradient(120deg,${theme.palette.text.primary} 40%,${theme.palette.mode === 'light' ? '#7c3aed' : '#c084fc'} 100%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      mb: 2.5, // Reduced from 3 to 2.5
                    }}
                  >
                    We build modern{' '}
                    <Box
                      component="em"
                      sx={{
                        display: 'inline',
                        fontStyle: 'italic',
                        fontWeight: 400,
                        background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#7c3aed,#8b5cf6,#a78bfa)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        backgroundSize: '200%',
                        animation: 'shimmer 5s ease infinite',
                        pr: '0.08em',
                        '@keyframes shimmer': {
                          '0%': { backgroundPosition: '0%' },
                          '100%': { backgroundPosition: '200%' },
                        }
                      }}
                    >
                      digital experiences
                    </Box>
                  </Typography>
                </motion.div>

                <motion.div variants={revealUp}>
                  <Typography
                    variant="h5"
                    sx={{
                      color: 'text.secondary', // Aligned with home page subheadline color
                      maxWidth: 640, // Aligned with home page
                      mx: 'auto',
                      mb: 4, // Aligned with home page
                      lineHeight: 1.7, // Aligned with home page
                      fontWeight: 400,
                      fontSize: { xs: '1rem', md: '1.2rem' }, // Aligned with home page
                    }}
                  >
                    We combine design, engineering and strategy to deliver scalable products and services that empower businesses globally.
                  </Typography>
                </motion.div>
              </Box>
            </motion.div>
          </Container>

          {/* Bottom gradient fade to next section */}
          <Box sx={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '220px', zIndex: 1,
            background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
            pointerEvents: 'none',
          }} />
        </Box>

        {/* Content Sections */}
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <WhoWeAreSection />
          <MissionVision />
          <WhyChooseUs />
        </Box>
      </Box>
    </Box>
  );
};

export default AboutUs;
