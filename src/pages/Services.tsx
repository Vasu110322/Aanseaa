import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box, Container, Typography, Stack,
} from '@mui/material';
import { motion, useInView, AnimatePresence, type Variants } from 'framer-motion';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useLocation } from 'react-router-dom';
import { servicesData, technologiesData } from '../data/services';

// ── Violet design tokens (from Careers) ──────────────────────────────────────
const V = {
  deep: '#7c3aed',
  mid: '#a78bfa',
  light: '#c084fc',
  tagBg: 'rgba(124,58,237,0.10)',
  tagBd: 'rgba(167,139,250,0.28)',
  glow: 'rgba(124,58,237,0.18)',
  glowMd: 'rgba(124,58,237,0.30)',
};

const easeOutQuint = [0.16, 1, 0.3, 1] as const;

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: easeOutQuint },
  }),
};

const contentReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOutQuint } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25 } },
};

// ─── AnimatedSection wrapper ──────────────────────────────────────────────────
// ─── Section Header (Replicated from Careers) ───────────────────────────────
const SectionHeader: React.FC<{ subtitle: string; title: string }> = ({ subtitle, title }) => (
  <Box sx={{ mb: 4 }}>
    <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: V.mid, mb: 1.5 }}>{subtitle}</Typography>
    <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff', letterSpacing: '-0.02em' }}>{title}</Typography>
    <Box sx={{ width: 40, height: 2, mt: 1.5, background: `linear-gradient(90deg,${V.deep},transparent)`, borderRadius: 2 }} />
  </Box>
);

// ─── SubSection Card ──────────────────────────────────────────────────────────
const SubSectionCard: React.FC<{
  title: string;
  body: string;
  bullets?: string[];
  accent: { from: string; to: string };
  index: number;
}> = ({ title, body, bullets, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });
  const num = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      custom={index * 0.1}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '56px 1fr' },
          gap: { xs: 1.5, sm: 3 },
          p: { xs: '20px', md: '28px 32px' },
          borderRadius: '18px',
          border: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(12px)',
          overflow: 'hidden',
          transition: 'all 0.35s ease',
          '&:hover': {
            borderColor: V.tagBd,
            background: 'rgba(255,255,255,0.04)',
            boxShadow: `0 0 24px ${V.glow}`,
            '& .card-num': { color: V.mid },
          },
        }}
      >
        <Typography
          className="card-num"
          sx={{
            fontFamily: '"Inter", sans-serif',
            fontSize: '1.4rem',
            fontWeight: 800,
            color: 'rgba(255,255,255,0.1)',
            lineHeight: 1,
            transition: 'color 0.3s ease',
          }}
        >
          {num}
        </Typography>

        <Box>
          <Typography
            variant="h6"
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 700,
              fontSize: '1rem',
              mb: 1.5,
              color: '#fff',
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.8,
              fontSize: '0.875rem',
              mb: bullets?.length ? 2 : 0,
            }}
          >
            {body}
          </Typography>
          {bullets && bullets.length > 0 && (
            <Stack spacing={1} sx={{ mt: 2 }}>
              {bullets.map((b) => (
                <Box key={b} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                  <Box sx={{ width: 5, height: 5, borderRadius: '50%', mt: '7px', flexShrink: 0, background: V.mid }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.65, fontSize: '0.85rem' }}>
                    {b}
                  </Typography>
                </Box>
              ))}
            </Stack>
          )}
        </Box>
      </Box>
    </motion.div>
  );
};

// ─── Tech Card ────────────────────────────────────────────────────────────────
const TechCard: React.FC<{
  category: string;
  description: string;
  icon: string;
  accent: { from: string; to: string };
  index: number;
}> = ({ category, description, icon, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      custom={index * 0.1}
      style={{ height: '100%' }}
    >
      <Box
        sx={{
          position: 'relative',
          p: { xs: '24px', md: '28px' },
          borderRadius: '18px',
          border: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(12px)',
          height: '100%',
          overflow: 'hidden',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          cursor: 'default',
          '&:hover': {
            transform: 'translateY(-6px)',
            borderColor: V.tagBd,
            background: 'rgba(255,255,255,0.04)',
            boxShadow: `0 20px 48px ${V.glow}`,
            '& .tech-icon-bg': { opacity: 0.15, transform: 'scale(1.1)' },
            '& .tech-icon': { transform: 'scale(1.08)' },
          },
        }}
      >
        {/* Corner accent */}
        <Box sx={{
          position: 'absolute', top: 0, right: 0,
          width: 60, height: 60,
          background: `linear-gradient(225deg, ${V.deep}22, transparent 60%)`,
          borderRadius: '0 18px 0 0',
        }} />

        {/* Large background icon */}
        <Box
          className="tech-icon-bg"
          sx={{
            position: 'absolute', bottom: -8, right: 8,
            fontSize: '5rem', opacity: 0.05, lineHeight: 1,
            transition: 'opacity 0.4s ease, transform 0.4s ease',
            userSelect: 'none', pointerEvents: 'none',
          }}
        >
          {icon}
        </Box>

        <Box sx={{ position: 'relative' }}>
          {/* Icon chip */}
          <Box
            className="tech-icon"
            sx={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: 44, height: 44, borderRadius: '12px', fontSize: '1.4rem',
              background: V.tagBg,
              border: `1px solid ${V.tagBd}`,
              mb: 2.5,
              transition: 'transform 0.3s ease',
            }}
          >
            {icon}
          </Box>

          <Typography
            variant="h6"
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 700,
              fontSize: '1rem',
              mb: 1,
              letterSpacing: '-0.01em',
              color: '#fff',
            }}
          >
            {category}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, fontSize: '0.875rem' }}
          >
            {description}
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

const Services: React.FC = () => {
  const location = useLocation();
  const serviceKeyFromQuery = useMemo(() => new URLSearchParams(location.search).get('service'), [location.search]);
  const initialSelectedIndex = useMemo(() => {
    if (!serviceKeyFromQuery) return 0;
    const idx = servicesData.findIndex((s) => s.key === serviceKeyFromQuery);
    return idx >= 0 ? idx : 0;
  }, [serviceKeyFromQuery]);

  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedIndex(initialSelectedIndex);
  }, [initialSelectedIndex]);

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    if (window.innerWidth < 900 && contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeService = servicesData[selectedIndex];

  return (
    <Box sx={{ backgroundColor: '#000000', minHeight: '100vh', position: 'relative', overflow: 'hidden', fontFamily: '"Inter", sans-serif' }}>
      {/* Careers-style Background */}
      <Box sx={{ position: 'fixed', width: 700, height: 700, top: -250, left: -200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,.09) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0, animation: 'drift1 22s ease-in-out infinite', '@keyframes drift1': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(60px,50px)' } } }} />
      <Box sx={{ position: 'fixed', width: 500, height: 500, bottom: -120, right: -140, borderRadius: '50%', background: 'radial-gradient(circle,rgba(192,132,252,.07) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0, animation: 'drift2 26s ease-in-out infinite', '@keyframes drift2': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(-50px,-60px)' } } }} />
      <Box sx={{ position: 'fixed', inset: 0, opacity: 0.025, pointerEvents: 'none', zIndex: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

      <Box sx={{ position: 'relative', zIndex: 2, py: { xs: 14, md: 18 } }}>
        <Container maxWidth="lg">
          {/* HERO */}
          <Box component={motion.div} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} sx={{ textAlign: 'center', mb: { xs: 10, md: 14 } }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2.2, py: 0.7, mb: 4, borderRadius: '999px', border: `1px solid ${V.tagBd}`, background: V.tagBg, color: V.mid, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', background: V.mid, position: 'relative', '&::after': { content: '""', position: 'absolute', inset: -3, borderRadius: '50%', border: `1.5px solid ${V.mid}`, animation: 'pring 2s ease-out infinite' }, '@keyframes pring': { '0%': { transform: 'scale(1)', opacity: 0.7 }, '70%': { transform: 'scale(2.4)', opacity: 0 }, '100%': { opacity: 0 } } }} />
              Our Services
            </Box>
            <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '3.5rem', md: '5.5rem' }, letterSpacing: '-0.04em', lineHeight: 1, mb: 2, background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              What We <Box component="em" sx={{ fontStyle: 'italic', fontWeight: 400, background: `linear-gradient(120deg,${V.light},${V.mid},${V.deep})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200%', animation: 'shimmer 5s ease infinite', '@keyframes shimmer': { '0%': { backgroundPosition: '0%' }, '100%': { backgroundPosition: '200%' } } }}>Deliver</Box>
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '1rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>Precision Engineered Solutions</Typography>
          </Box>

          {/* TWO-COLUMN CONTENT */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '280px 1fr' }, gap: { xs: 8, md: 8 }, alignItems: 'start' }}>
            {/* Sidebar Navigation */}
            <Box sx={{ position: { md: 'sticky' }, top: 120 }}>
              <SectionHeader subtitle="Explore" title="Navigate" />
              <Box sx={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', overflow: 'hidden', background: 'rgba(255,255,255,0.02)' }}>
                {servicesData.map((service, index) => {
                  const isActive = selectedIndex === index;
                  return (
                    <Box
                      key={service.key}
                      onClick={() => handleSelect(index)}
                      sx={{
                        position: 'relative', px: 2.5, py: 2, cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.04)',
                        background: isActive ? V.tagBg : 'transparent',
                        transition: 'all 0.3s',
                        '&:hover': { background: isActive ? V.tagBg : 'rgba(255,255,255,0.05)' },
                      }}
                    >
                      {isActive && <Box component={motion.div} layoutId="sidebar-bar" sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: V.mid }} />}
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography sx={{ fontSize: '0.85rem', fontWeight: isActive ? 700 : 400, color: isActive ? '#fff' : 'rgba(255,255,255,0.5)', transition: 'color 0.2s' }}>{service.title}</Typography>
                        {isActive && <ArrowForwardIosIcon sx={{ fontSize: 10, color: V.mid }} />}
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>

            {/* Detail Content */}
            <Box ref={contentRef}>
              <AnimatePresence mode="wait">
                <motion.div key={activeService.key} initial="hidden" animate="visible" exit="exit" variants={contentReveal}>
                  {/* Hero Card */}
                  <Box sx={{ p: { xs: 4, md: 6 }, borderRadius: '28px', border: `1px solid ${V.tagBd}`, background: 'rgba(255,255,255,0.02)', position: 'relative', overflow: 'hidden', mb: 6 }}>
                    <Box sx={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at top right, ${V.glow}, transparent 60%)` }} />
                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.5, mb: 3, borderRadius: '6px', border: `1px solid ${V.tagBd}`, background: V.tagBg, color: V.mid, fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                        {activeService.badge ?? 'Service'}
                      </Box>
                      <Typography variant="h2" sx={{ fontWeight: 800, color: '#fff', fontSize: { xs: '2rem', md: '3rem' }, letterSpacing: '-0.03em', mb: 2 }}>{activeService.title}</Typography>
                      {activeService.tagline && <Typography sx={{ fontSize: '1.1rem', color: V.mid, fontStyle: 'italic', mb: 3 }}>{activeService.tagline}</Typography>}
                      {activeService.description.split('\n\n').map((para, i) => (
                        <Typography key={i} sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, fontSize: '1rem', mb: 2 }}>{para}</Typography>
                      ))}
                    </Box>
                  </Box>

                  {/* Highlights Grid */}
                  <SectionHeader subtitle="Deliverables" title="Key Highlights" />
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5, mb: 6 }}>
                    {activeService.bullets?.map((b, i) => (
                      <Box key={i} sx={{ p: 2.5, borderRadius: '18px', border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)', display: 'flex', gap: 2, alignItems: 'center', transition: 'all 0.3s', '&:hover': { borderColor: V.tagBd, background: 'rgba(255,255,255,0.04)' } }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: V.mid, boxShadow: `0 0 12px ${V.mid}` }} />
                        <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', fontWeight: 500 }}>{b}</Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* Subsections */}
                  {activeService.subSections && (
                    <Box sx={{ mb: 6 }}>
                      <SectionHeader subtitle="Deep Dive" title="What We Offer" />
                      <Stack spacing={2.5}>
                        {activeService.subSections.map((sub, i) => (
                          <SubSectionCard key={sub.title} title={sub.title} body={sub.body} bullets={sub.bullets} accent={activeService.accent} index={i} />
                        ))}
                      </Stack>
                    </Box>
                  )}
                </motion.div>
              </AnimatePresence>
            </Box>
          </Box>

          {/* TECHNOLOGIES */}
          <Box sx={{ mt: 14 }}>
            <SectionHeader subtitle="Expertise" title="Technologies That We Use" />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
              {technologiesData.map((tech, i) => (
                <TechCard key={tech.category} category={tech.category} description={tech.description} icon={tech.icon} accent={tech.accent} index={i} />
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Services;
