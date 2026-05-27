import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography, Container, Card, CardContent, Button } from '@mui/material';
import { keyframes } from '@mui/system';
import { motion } from 'framer-motion';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import ShiftLeftImg from '../assets/ShiftLeft.png';
import AgentGuardImg from '../assets/AgentGuard.png';
import LangorcImg from '../assets/Langorc.png';
import { eyebrowSx } from '../design';

type ShowcaseProduct = {
  name: string;
  eyebrow: string;
  description: string;
  bullets: string[];
  accent: { from: string; to: string };
  Icon: typeof AutoAwesomeOutlinedIcon;
  image: string;
  exploreLink: string;
};

const progressFill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const panelEnter = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.995);
    filter: blur(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
`;

const ProductShowcase: React.FC = () => {
  const products: ShowcaseProduct[] = useMemo(
    () => [
      {
        name: 'ShiftLeft',
        eyebrow: 'AI • Quality & productivity',
        description:
          'ShiftLeft brings AI into your engineering workflow early—catching issues sooner, accelerating delivery, and improving quality without slowing teams down.',
        bullets: ['Smarter reviews', 'Earlier risk detection', 'Faster iteration loops'],
        accent: { from: 'rgba(255, 100, 0, 0.95)', to: 'rgba(255, 160, 0, 0.85)' },
        Icon: AutoAwesomeOutlinedIcon,
        image: ShiftLeftImg,
        exploreLink: '#',
      },
      {
        name: 'AgentGuard',
        eyebrow: 'Agentic AI • Safety & compliance',
        description:
          'AgentGuard governs agent behavior with policy-aware guardrails, auditability, and runtime protection—so you can deploy agentic AI confidently.',
        bullets: ['Policy enforcement', 'Observability & audits', 'Secure-by-default'],
        accent: { from: 'rgba(139, 92, 246, 0.95)', to: 'rgba(124, 58, 237, 0.85)' },
        Icon: SecurityOutlinedIcon,
        image: AgentGuardImg,
        exploreLink: 'https://agentgaurd-a0acc6egbhced0dc.centralindia-01.azurewebsites.net/',
      },
      {
        name: 'LangOrch',
        eyebrow: 'Agentic AI • Orchestration',
        description:
          'LangOrch orchestrates tools, models, and workflows—making complex multi-step agent systems reliable, scalable, and easy to evolve over time.',
        bullets: ['Workflow routing', 'Tool & model chaining', 'Production-grade reliability'],
        accent: { from: 'rgba(122, 71, 8, 0.95)', to: 'rgba(99, 50, 14, 0.85)' },
        Icon: AccountTreeOutlinedIcon,
        image: LangorcImg,
        exploreLink: '#',
      },
    ],
    []
  );

  const intervalMs = 6500;
  const [activeIdx, setActiveIdx] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setActiveIdx((v) => (v + 1) % products.length);
      setCycleKey((k) => k + 1);
    }, intervalMs);

    return () => window.clearTimeout(t);
  }, [activeIdx, products.length]);

  const active = products[activeIdx];
  const ActiveIcon = active.Icon;
  const activeImageAspect =
    active.name === 'AgentGuard' ? '1885 / 843' : active.name === 'ShiftLeft' ? '1918 / 869' : '1918 / 844';

  const select = (idx: number) => {
    setActiveIdx(idx);
    setCycleKey((k) => k + 1);
  };

  return (
    <Box
      sx={{
        py: { xs: 6, md: 9 },
        backgroundColor: 'transparent',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(900px 520px at 18% 28%, rgba(124, 58, 237, 0.10), transparent 60%),
            radial-gradient(760px 520px at 82% 30%, rgba(124, 58, 237, 0.06), transparent 60%)
          `,
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          sx={{ textAlign: 'left', mb: { xs: 3, md: 4 } }}
        >
          <Typography
            component="span"
            sx={eyebrowSx}
          >
            Our Products
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mt: 1,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              maxWidth: 860,
              pb: 0.5,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.2rem' },
              color: 'text.primary',
            }}
          >
            <Box
              component="em"
              sx={{
                display: 'inline',
                fontStyle: 'italic',
                fontWeight: 400,
                background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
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
              AI
            </Box>{' '}
            &{' '}
            <Box
              component="em"
              sx={{
                display: 'inline',
                fontStyle: 'italic',
                fontWeight: 400,
                background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backgroundSize: '200%',
                animation: 'shimmer 5s ease infinite',
                pr: '0.08em',
              }}
            >
              Agentic AI
            </Box>{' '}
            for Real-World Impact
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '0.78fr 1.22fr' },
            gap: { xs: 3, md: 4.5 },
            alignItems: 'stretch',
          }}
        >
          {/* Left: options */}
          <Box
            sx={{
              borderRadius: '24px',
              backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(17, 17, 17, 0.4)',
              backdropFilter: 'blur(20px)',
              border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.12)' : 'rgba(255, 255, 255, 0.05)'}`,
              boxShadow: (theme) => theme.palette.mode === 'light' 
                ? '0 10px 30px -10px rgba(124, 58, 237, 0.05)' 
                : '0 20px 40px -15px rgba(0, 0, 0, 0.3)',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ p: { xs: 2, md: 2.5 } }}>
              <Typography variant="h4" sx={{ fontWeight: 760, letterSpacing: '-0.01em' }}>
                Agent canvases
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, mt: 1 }}>
                Select a product to see what it does. The showcase advances automatically.
              </Typography>
            </Box>

            <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
              {products.map((p, idx) => {
                const isActive = idx === activeIdx;
                const ItemIcon = p.Icon;
                return (
                  <Box
                    key={p.name}
                    role="button"
                    tabIndex={0}
                    onClick={() => select(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') select(idx);
                    }}
                    sx={{
                      px: { xs: 2.5, md: 3 },
                      py: { xs: 1.6, md: 1.8 },
                      cursor: 'pointer',
                      userSelect: 'none',
                      position: 'relative',
                      outline: 'none',
                      transition: 'background-color 180ms ease',
                      backgroundColor: isActive ? 'rgba(124, 58, 237, 0.08)' : 'transparent',
                      '&:hover': { backgroundColor: 'rgba(124, 58, 237, 0.06)' },
                      '&:focus-visible': {
                        boxShadow: '0 0 0 3px rgba(124, 58, 237, 0.35)',
                      },
                      '&:not(:last-of-type)': {
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4, minWidth: 0 }}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2.5,
                            display: 'grid',
                            placeItems: 'center',
                            color: isActive ? '#7C3AED' : 'text.secondary',
                            background: isActive
                              ? `linear-gradient(135deg, ${p.accent.from}, ${p.accent.to})`
                              : (theme) => theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.05)' : 'rgba(255,255,255,0.05)',
                            boxShadow: isActive ? '0 10px 24px rgba(0,0,0,0.18)' : 'none',
                            '& svg': { color: isActive ? 'rgba(255,255,255,0.92)' : 'text.secondary' },
                          }}
                        >
                          <ItemIcon fontSize="small" />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: isActive ? 780 : 650,
                              letterSpacing: '-0.01em',
                              lineHeight: 1.15,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {p.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'text.secondary',
                              mt: 0.35,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {p.eyebrow}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          color: isActive ? 'text.primary' : 'text.secondary',
                          fontWeight: 650,
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </Typography>
                    </Box>

                    <Box sx={{ mt: 1.5, height: 2, borderRadius: 999, backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.10)' }}>
                      {isActive ? (
                        <Box
                          key={`${cycleKey}-${activeIdx}`}
                          sx={{
                            height: '100%',
                            width: '100%',
                            transformOrigin: 'left',
                            borderRadius: 999,
                            background: `linear-gradient(90deg, ${p.accent.from}, ${p.accent.to})`,
                            animation: `${progressFill} ${intervalMs}ms linear both`,
                            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                          }}
                        />
                      ) : (
                        <Box sx={{ height: '100%', width: 0 }} />
                      )}
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* Right: visual panel */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 1.5,
                py: 0.75,
                borderRadius: 999,
                border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.15)' : 'rgba(255,255,255,0.18)'}`,
                backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.08)' : 'rgba(0,0,0,0.28)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                alignSelf: 'flex-start',
              }}
            >
              <ActiveIcon sx={{ color: (theme) => theme.palette.mode === 'light' ? 'primary.main' : 'rgba(255,255,255,0.85)' }} fontSize="small" />
              <Typography variant="body2" sx={{ color: (theme) => theme.palette.mode === 'light' ? 'primary.main' : 'rgba(255,255,255,0.85)', fontWeight: 650 }}>
                {active.eyebrow}
              </Typography>
            </Box>

            <Box
              sx={{
                position: 'relative',
                width: { xs: '100%', sm: '100%' },
                ml: { xs: 0, sm: 0 },
                borderRadius: '24px',
                overflow: 'hidden',
                minHeight: { xs: 'auto', md: 350 },
                border: `1px solid ${active.name === 'ShiftLeft' ? 'rgba(253, 119, 3, 0.3)' : active.accent.from}`,
                boxShadow: '0 22px 70px rgba(0,0,0,0.4)',
                background: (active.name === 'ShiftLeft' || active.name === 'LangOrch')
                  ? 'rgba(10, 10, 10, 0.95)'
                  : `
                    linear-gradient(180deg, rgba(0,0,0,0.18), rgba(0,0,0,0.55)),
                    radial-gradient(900px 520px at 25% 25%, ${active.accent.from}, transparent 58%),
                    radial-gradient(900px 520px at 78% 35%, ${active.accent.to}, transparent 55%)
                  `,
                animation: `${panelEnter} 520ms cubic-bezier(0.2, 0.8, 0.2, 1) both`,
                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
              }}
            >
              <Box
                component="img"
                src={active.image}
                alt={active.name}
                sx={{
                  position: { xs: 'relative', md: 'absolute' },
                  inset: { md: 0 },
                  width: '100%',
                  height: { xs: 'auto', md: '100%' },
                  aspectRatio: { xs: activeImageAspect, md: 'auto' },
                  objectFit: { xs: 'contain', md: 'fill' },
                  zIndex: 0,
                  display: 'block',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: { xs: 'none', md: 'block' },
                  background:
                  {
                    md: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02))',
                  },
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              />



              <Card
                sx={{
                  position: 'absolute',
                  left: { xs: 16, md: 28 },
                  right: { xs: 16, md: 28 },
                  bottom: { xs: 16, md: 28 },
                  borderRadius: { xs: 3, md: 4 },
                  display: { xs: 'none', md: 'block' },
                  backgroundColor: 'rgba(10,10,10,0.15)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  backdropFilter: 'blur(4px)',
                  WebkitBackdropFilter: 'blur(4px)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
                  zIndex: 2,
                }}
              >
                <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
                  <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'flex-start', md: 'center' }, justifyContent: 'space-between', gap: 2 }}>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 820,
                          letterSpacing: '-0.02em',
                          lineHeight: 1.1,
                          fontSize: { xs: '1.5rem', md: '2.125rem' },
                          color: 'rgba(255,255,255,0.95)',
                        }}
                      >
                        {active.name}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          mt: { xs: 0.75, md: 1.25 },
                          color: 'rgba(255,255,255,0.78)',
                          lineHeight: { xs: 1.5, md: 1.7 },
                          fontSize: { xs: '0.875rem', md: '1rem' },
                          maxWidth: 820,
                        }}
                      >
                        {active.description}
                      </Typography>
                    </Box>

                    <Button
                      variant="contained"
                      color="secondary"
                      component="a"
                      href={active.exploreLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        borderRadius: 999,
                        px: { xs: 2, md: 2.25 },
                        py: { xs: 0.75, md: 1 },
                        whiteSpace: 'nowrap',
                        width: { xs: '100%', sm: 'auto' },
                        alignSelf: { xs: 'stretch', sm: 'flex-start', md: 'center' },
                      }}
                    >
                      Explore
                    </Button>
                  </Box>

                  <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {active.bullets.map((b) => (
                      <Box
                        key={b}
                        sx={{
                          px: 1.25,
                          py: 0.6,
                          borderRadius: 999,
                          border: '1px solid rgba(255,255,255,0.16)',
                          backgroundColor: 'rgba(255,255,255,0.06)',
                        }}
                      >
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)', fontWeight: 650 }}>
                          {b}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>

              <Box
                sx={{
                  display: { xs: 'block', md: 'none' },
                  position: 'relative',
                  zIndex: 2,
                  p: 2,
                  pt: 1.75,
                  borderTop: '1px solid rgba(255,255,255,0.10)',
                  backgroundColor: 'rgba(10,10,10,0.82)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, mb: 1 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 820,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.1,
                      fontSize: { xs: '1.25rem', sm: '1.45rem' },
                      color: 'rgba(255,255,255,0.95)',
                    }}
                  >
                    {active.name}
                  </Typography>
                  <Button
                    variant="contained"
                    color="secondary"
                    component="a"
                    href={active.exploreLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      borderRadius: 999,
                      px: 1.75,
                      py: 0.65,
                      minWidth: 92,
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    Explore
                  </Button>
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(255,255,255,0.72)',
                    lineHeight: 1.55,
                    fontSize: { xs: '0.8rem', sm: '0.875rem' },
                  }}
                >
                  {active.description}
                </Typography>

                <Box sx={{ mt: 1.25, display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                  {active.bullets.map((b) => (
                    <Box
                      key={b}
                      sx={{
                        px: 1,
                        py: 0.45,
                        borderRadius: 999,
                        border: '1px solid rgba(255,255,255,0.14)',
                        backgroundColor: 'rgba(255,255,255,0.06)',
                      }}
                    >
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.78)', fontWeight: 650, fontSize: '0.72rem' }}>
                        {b}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ProductShowcase;
