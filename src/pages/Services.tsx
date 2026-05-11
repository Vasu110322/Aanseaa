import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box, Container, List, ListItemButton, ListItemText, Typography,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useLocation } from 'react-router-dom';
import { servicesData, technologiesData } from '../data/services';

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

// ─── AnimatedSection wrapper ──────────────────────────────────────────────────
const AnimatedSection: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children, delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      custom={delay}
    >
      {children}
    </motion.div>
  );
};

// ─── SubSection Card ──────────────────────────────────────────────────────────
const SubSectionCard: React.FC<{
  title: string;
  body: string;
  bullets?: string[];
  accent: { from: string; to: string };
  index: number;
}> = ({ title, body, bullets, accent, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      custom={index}
    >
      <Box sx={{
        position: 'relative',
        p: { xs: 3, md: 4 },
        borderRadius: 3,
        border: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(25px)',
        WebkitBackdropFilter: 'blur(25px)',
        overflow: 'hidden',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        '&:hover': {
          borderColor: 'rgba(255, 255, 255, 0.2)',
          transform: 'translateY(-5px) scale(1.01)',
          background: 'rgba(255, 255, 255, 0.04)',
          boxShadow: `0 20px 50px ${accent.from}20`,
        },
      }}>
        {/* Gradient overlay */}
        <Box sx={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(600px 300px at 0% 0%, ${accent.from}, transparent 55%)`,
          opacity: 0.12,
        }} />
        <Box sx={{ position: 'relative' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
            <Box sx={{
              width: 8, height: 8, borderRadius: '50%',
              background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
              flexShrink: 0,
            }} />
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: { xs: '1rem', md: '1.1rem' }, letterSpacing: '-0.01em' }}>
              {title}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, mb: bullets?.length ? 2 : 0 }}>
            {body}
          </Typography>
          {bullets && bullets.length > 0 && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, mt: 1 }}>
              {bullets.map((b) => (
                <Box key={b} sx={{ display: 'flex', gap: 1.2, alignItems: 'flex-start' }}>
                  <CheckCircleIcon sx={{ color: '#7C3AED', fontSize: '1rem', mt: '3px', flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.6 }}>{b}</Typography>
                </Box>
              ))}
            </Box>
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
}> = ({ category, description, icon, accent, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      custom={index}
    >
      <Box sx={{
        position: 'relative',
        p: { xs: 3, md: 3.5 },
        borderRadius: 3,
        border: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(25px)',
        WebkitBackdropFilter: 'blur(25px)',
        height: '100%',
        overflow: 'hidden',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        '&:hover': {
          transform: 'translateY(-10px)',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          background: 'rgba(255, 255, 255, 0.04)',
          boxShadow: `0 30px 60px ${accent.from}25`,
        },
      }}>
        <Box sx={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(500px 300px at 10% 10%, ${accent.from}, transparent 55%)`,
          opacity: 0.15,
        }} />
        <Box sx={{ position: 'relative' }}>
          <Box sx={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 48, height: 48, borderRadius: 2,
            background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
            fontSize: '1.5rem', mb: 2,
          }}>
            {icon}
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem', mb: 1, letterSpacing: '-0.01em' }}>
            {category}
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.75 }}>
            {description}
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

// ─── Main Services Page ───────────────────────────────────────────────────────
const Services: React.FC = () => {
  const location = useLocation();

  const serviceKeyFromQuery = useMemo(
    () => new URLSearchParams(location.search).get('service'),
    [location.search],
  );

  const initialSelectedIndex = useMemo(() => {
    if (!serviceKeyFromQuery) return 0;
    const idx = servicesData.findIndex((s) => s.key === serviceKeyFromQuery);
    return idx >= 0 ? idx : 0;
  }, [serviceKeyFromQuery]);

  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex);
  const contentRef = useRef<HTMLDivElement>(null);
  const sidebarItemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    setSelectedIndex(initialSelectedIndex);
    // Scroll sidebar item into view when query parameter changes
    if (initialSelectedIndex !== null && sidebarItemRefs.current[initialSelectedIndex]) {
      setTimeout(() => {
        sidebarItemRefs.current[initialSelectedIndex]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    }
  }, [initialSelectedIndex]);

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    // Scroll sidebar item into view
    if (sidebarItemRefs.current[index]) {
      sidebarItemRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    // On mobile, scroll to content
    if (window.innerWidth < 900 && contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeService = servicesData[selectedIndex];

  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px 0px' });

  const sidebarRef = useRef<HTMLDivElement>(null);
  const sidebarInView = useInView(sidebarRef, { once: true, margin: '-80px 0px' });

  return (
    <Box sx={{
      minHeight: '100vh',
      backgroundColor: '#000',
      position: 'relative',
      '&::before': {
        content: '""', position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: `
          radial-gradient(1000px 600px at 10% 20%, rgba(124,58,237,0.06), transparent 60%),
          radial-gradient(800px 500px at 85% 80%, rgba(33,150,243,0.05), transparent 58%)
        `,
      },
    }}>
      {/* ── Page Header ── */}
      <Box sx={{ pt: { xs: 14, md: 20 }, pb: { xs: 8, md: 12 }, position: 'relative', zIndex: 1 }}>
        <Container maxWidth="lg">
          <motion.div
            ref={headerRef}
            initial="hidden"
            animate={headerInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} custom={0}>
              <Box sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1,
                px: 2, py: 0.75, mb: 3,
                borderRadius: '999px',
                border: '1px solid rgba(124,58,237,0.3)',
                backgroundColor: 'rgba(124,58,237,0.08)',
              }}>
                <Typography sx={{
                  color: '#7C3AED', fontSize: '0.75rem', fontWeight: 700,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                }}>
                  Our Services
                </Typography>
              </Box>
            </motion.div>

            <motion.div variants={fadeUp} custom={1}>
              <Typography variant="h1" sx={{
                fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1,
                fontSize: { xs: '2.4rem', sm: '3rem', md: '3.8rem' },
                mb: 2,
              }}>
                What We Deliver
              </Typography>
            </motion.div>

            <motion.div variants={fadeUp} custom={2}>
              <Typography sx={{
                color: 'rgba(255,255,255,0.55)', fontSize: { xs: '1rem', md: '1.15rem' },
                maxWidth: 580, lineHeight: 1.7,
              }}>
                End-to-end technology services designed to accelerate your growth,
                modernize your operations, and future-proof your business.
              </Typography>
            </motion.div>
          </motion.div>
        </Container>
      </Box>

      {/* ── Main Content ── */}
      <Box sx={{ position: 'relative', zIndex: 1, pb: { xs: 12, md: 20 } }}>
        <Container maxWidth="lg">
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '280px 1fr' },
            gap: { xs: 4, md: 6 },
            alignItems: 'start',
          }}>
            {/* ── Sidebar ── */}
            <motion.div
              ref={sidebarRef}
              initial="hidden"
              animate={sidebarInView ? 'visible' : 'hidden'}
              variants={fadeLeft}
            >
              <Box sx={{
                position: { md: 'sticky' }, top: { md: 100 },
                background: 'rgba(10,10,10,0.85)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 3,
                overflow: 'hidden',
                maxHeight: { md: 'calc(100vh - 140px)' },
                display: 'flex',
                flexDirection: 'column',
              }}>
                <Box sx={{ px: 2.5, py: 2, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <Typography sx={{
                    fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em',
                    textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
                  }}>
                    Services
                  </Typography>
                </Box>
                <List disablePadding sx={{ overflowY: 'auto', flex: 1 }}>
                  {servicesData.map((service, index) => (
                    <ListItemButton
                      key={service.key}
                      ref={(el) => { sidebarItemRefs.current[index] = el; }}
                      selected={selectedIndex === index}
                      onClick={() => handleSelect(index)}
                      sx={{
                        px: 2.5, py: 1.5,
                        borderBottom: '1px solid rgba(255,255,255,0.04)',
                        transition: 'background 0.2s ease',
                        '&.Mui-selected': {
                          backgroundColor: 'rgba(124,58,237,0.12)',
                          borderLeft: '2px solid #7C3AED',
                          pl: '18px',
                        },
                        '&.Mui-selected:hover': { backgroundColor: 'rgba(124,58,237,0.18)' },
                        '&:hover': { backgroundColor: 'rgba(255,255,255,0.04)' },
                      }}
                    >
                      <ListItemText
                        primary={service.title}
                        slotProps={{
                          primary: {
                            sx: {
                              fontSize: '0.85rem',
                              fontWeight: selectedIndex === index ? 700 : 400,
                              color: selectedIndex === index ? '#fff' : 'rgba(255,255,255,0.55)',
                              lineHeight: 1.4,
                              transition: 'color 0.2s',
                            },
                          },
                        }}
                      />
                      {selectedIndex === index && (
                        <ArrowForwardIosIcon sx={{ fontSize: '0.65rem', color: '#7C3AED', ml: 1 }} />
                      )}
                    </ListItemButton>
                  ))}
                </List>
              </Box>
            </motion.div>

            {/* ── Detail Content ── */}
            <Box ref={contentRef} key={activeService.key}>
              {/* Hero gradient banner */}
              <AnimatedSection>
                <Box sx={{
                  width: '100%', borderRadius: 3, mb: 4, p: { xs: 3.5, md: 5 },
                  background: 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(30px)',
                  WebkitBackdropFilter: 'blur(30px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  position: 'relative', overflow: 'hidden',
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  gap: 4,
                }}>
                  {/* Background Accents */}
                  <Box sx={{
                    position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
                    background: `
                      radial-gradient(circle at 0% 0%, ${activeService.accent.from}22, transparent 50%),
                      radial-gradient(circle at 100% 100%, ${activeService.accent.to}22, transparent 50%)
                    `,
                  }} />

                  {/* Left: Text Content */}
                  <Box sx={{ flex: 1, position: 'relative', zIndex: 1 }}>
                  {/* Badge */}
                  <Box sx={{
                    display: 'inline-flex', px: 1.8, py: 0.5, mb: 2.5,
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    background: 'rgba(255,255,255,0.06)',
                  }}>
                    <Typography sx={{
                      fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.14em',
                      textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)',
                    }}>
                      {activeService.badge ?? 'Service'}
                    </Typography>
                  </Box>

                  <Typography variant="h2" sx={{
                    fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1,
                    fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.6rem' }, mb: 1.5,
                  }}>
                    {activeService.title}
                  </Typography>

                  {activeService.tagline && (
                    <Typography sx={{
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      color: 'rgba(255,255,255,0.5)',
                      fontStyle: 'italic', mb: 3,
                    }}>
                      {activeService.tagline}
                    </Typography>
                  )}

                  {/* Description paragraphs */}
                  {activeService.description.split('\n\n').map((para, i) => (
                    <Typography key={i} variant="body1" sx={{
                      color: 'rgba(255,255,255,0.68)', lineHeight: 1.8,
                      mb: i < activeService.description.split('\n\n').length - 1 ? 2 : 0,
                    }}>
                      {para}
                    </Typography>
                  ))}
                  </Box>

                  {/* Right: Service Image */}
                  {(activeService as any).imageUrl && (
                    <Box sx={{
                      flex: { xs: 'none', md: '0 0 320px' },
                      height: { xs: 200, md: 'auto' },
                      borderRadius: 4,
                      overflow: 'hidden',
                      border: '1px solid rgba(255,255,255,0.1)',
                      position: 'relative',
                      zIndex: 1,
                    }}>
                      <Box
                        component="img"
                        src={(activeService as any).imageUrl}
                        alt={activeService.title}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </Box>
                  )}
                </Box>
              </AnimatedSection>

              {/* Key Highlights bullets */}
              {activeService.bullets && activeService.bullets.length > 0 && (
                <AnimatedSection delay={1}>
                  <Box sx={{ mb: 4 }}>
                    <Typography sx={{
                      fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em',
                      textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', mb: 2,
                    }}>
                      Key Highlights
                    </Typography>
                    <Box sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                      gap: 1.25,
                    }}>
                      {activeService.bullets.map((b, i) => (
                        <Box key={i} sx={{
                          display: 'flex', gap: 1.5, alignItems: 'flex-start',
                          p: 1.75,
                          borderRadius: 2,
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.06)',
                        }}>
                          <CheckCircleIcon sx={{ color: '#7C3AED', fontSize: '1.1rem', mt: '2px', flexShrink: 0 }} />
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.6, fontWeight: 500 }}>
                            {b}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </AnimatedSection>
              )}

              {/* Sub-sections */}
              {activeService.subSections && activeService.subSections.length > 0 && (
                <Box>
                  <AnimatedSection delay={2}>
                    <Typography sx={{
                      fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em',
                      textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', mb: 3,
                    }}>
                      What We Offer
                    </Typography>
                  </AnimatedSection>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    {activeService.subSections.map((sub, i) => (
                      <SubSectionCard
                        key={sub.title}
                        title={sub.title}
                        body={sub.body}
                        bullets={sub.bullets}
                        accent={activeService.accent}
                        index={i}
                      />
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ── Technologies Section ── */}
      <Box sx={{
        position: 'relative', zIndex: 1,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        py: { xs: 12, md: 18 },
        background: 'rgba(5,5,5,0.9)',
      }}>
        <Container maxWidth="lg">
          {/* Section header */}
          <AnimatedSection>
            <Box sx={{ textAlign: 'left', mb: { xs: 8, md: 12 } }}>
              <Box sx={{
                display: 'inline-flex', px: 2, py: 0.75, mb: 3,
                borderRadius: '999px',
                border: '1px solid rgba(124,58,237,0.3)',
                backgroundColor: 'rgba(124,58,237,0.08)',
              }}>
                <Typography sx={{
                  color: '#7C3AED', fontSize: '0.75rem', fontWeight: 700,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                }}>
                  Technologies
                </Typography>
              </Box>
              <Typography variant="h2" sx={{
                fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1,
                fontSize: { xs: '2rem', sm: '2.6rem', md: '3rem' }, mb: 2,
              }}>
                Technologies That We Use
              </Typography>
              <Typography sx={{
                color: 'rgba(255,255,255,0.5)', maxWidth: 520,
                fontSize: '1rem', lineHeight: 1.7,
              }}>
                We stay at the forefront of the technology landscape, leveraging modern
                stacks and emerging platforms to deliver future-ready solutions.
              </Typography>
            </Box>
          </AnimatedSection>

          {/* Tech grid */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
            gap: 3,
          }}>
            {technologiesData.map((tech, i) => (
              <TechCard
                key={tech.category}
                category={tech.category}
                description={tech.description}
                icon={tech.icon}
                accent={tech.accent}
                index={i}
              />
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Services;
