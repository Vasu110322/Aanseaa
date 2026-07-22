import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box,
  Card,
  Container,
  IconButton,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { keyframes } from '@mui/system';
import { motion } from 'framer-motion';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
const FONT = '"Plus Jakarta Sans", sans-serif';

import agentGuardImg from '../assets/Product_Images/Agentguard.webp';
import shiftLeftImg from '../assets/Product_Images/Shiftleft.webp';
import langorcImg from '../assets/Product_Images/Langorc.webp';
import bentoBasketImg from '../assets/Product_Images/Ai recipe.webp';
import geofenceImg from '../assets/Product_Images/Geofence.webp';
import aiDoctorImg from '../assets/Product_Images/ai-doctor.webp';

type Product = {
  key: string;
  title: string;
  tag: string;
  tagline: string;
  desc: string;
  img: string;
  Icon: React.ElementType;
  features: string[];
};

const PRODUCTS: Product[] = [
  {
    key: 'agent-guard',
    title: 'AgentGuard',
    tag: 'AI Security',
    tagline: 'Securing AI agents in real-time',
    desc: 'AgentGuard is a observability platform for LLM applications that provides tracing, prompt management, evaluations, performance monitoring, and cost analytics. It also supports AI governance with security guardrails, OWASP LLM Top 10 alignment, red teaming, security indicators, and comprehensive observability to help teams build, monitor, optimize, and deploy secure, reliable AI applications.',
    img: agentGuardImg,
    Icon: SecurityOutlinedIcon,
    features: ['Vulnerability & Red Teaming', 'OWASP Top 10 Alignment', 'Observability Tracing'],
  },
  {
    key: 'shift-left',
    title: 'ShiftLeft',
    tag: 'AI Agent Builder',
    tagline: 'Drag. Connect. Deploy AI',
    desc: 'Shiftleft is a low-code visual platform for building AI applications and agentic workflows using drag-and-drop components. It supports multiple LLMs, vector databases, memory, tools, APIs, and retrieval-augmented generation (RAG). Developers can create, test, deploy, and monitor AI chatbots and autonomous agents with minimal coding and seamless integrations.',
    img: shiftLeftImg,
    Icon: CodeOutlinedIcon,
    features: ['Low-Code Visual Builder', 'RAG & Vector Database', 'Multi-LLM Integrations'],
  },
  {
    key: 'langorch',
    title: 'LangOrch',
    tag: 'AI Orchestration',
    tagline: 'Visual AI agent orchestrator',
    desc: 'Langorch is a workflow automation platform that connects applications, APIs, and AI services through a visual, low-code interface. It enables users to automate repetitive tasks, orchestrate complex workflows, integrate hundreds of tools, and build intelligent AI-powered automations with flexibility, self-hosting options, and extensive customization for business and development needs.',
    img: langorcImg,
    Icon: HubOutlinedIcon,
    features: ['Enterprise Automations', 'API & App Orchestrator', 'Low-Code Workspace'],
  },
  {
    key: 'bento-basket',
    title: 'BentoBasket',
    tag: 'AI Recipe',
    tagline: 'AI-powered smart recipe generator',
    desc: 'Bento Basket is an AI-powered kitchen assistant that creates personalized recipes from your available ingredients, helps manage pantry inventory, reduces food waste, and simplifies grocery shopping with a built-in shopping list. Cook smarter, save time and money, discover delicious meals effortlessly, and enjoy healthier everyday cooking experiences.',
    img: bentoBasketImg,
    Icon: MenuBookOutlinedIcon,
    features: ['Ingredient Matching AI', 'Pantry Inventory Control', 'Smart Shopping Lists'],
  },
  {
    key: 'geofence',
    title: 'GeoFence',
    tag: 'GeoTech',
    tagline: 'Precision coordinates and location tagging',
    desc: 'Geofence is an intelligent location and workforce management platform that enables real-time GPS tracking, geofencing, attendance monitoring, and route optimization. It helps organizations improve operational efficiency, ensure employee accountability, enhance field service management, and gain actionable location insights through a secure, centralized dashboard.',
    img: geofenceImg,
    Icon: MapOutlinedIcon,
    features: ['Real-Time Zone Triggers', 'Coordinates Tracking API', 'Location-Based Tagging'],
  },
  {
    key: 'ai-doctor',
    title: 'AI Doctor',
    tag: 'AI Health',
    tagline: 'Clinical assistance with intelligence',
    desc: 'Aanseaa’s Hospital Management Software is a comprehensive end-to-end healthcare solution. It streamlines patient services with appointment booking, cancellation, and rescheduling, digital health records, secure medical record sharing, pharmacy inventory management, staff communication, AI-powered virtual assistance, billing, and more—all on a unified platform.',
    img: aiDoctorImg,
    Icon: SmartToyOutlinedIcon,
    features: ['Appointment Scheduling', 'Digital Health Records', 'Pharmacy & Billing Systems'],
  },
];

const DURATION = 12000;

const wrapIndex = (idx: number) => ((idx % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length;

const progressFill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const shimmerAnimation = keyframes`
  0% { background-position: 0%; }
  100% { background-position: 200%; }
`;

const Products: React.FC = () => {
  const theme = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeProduct = PRODUCTS[activeIndex];

  const clearTimers = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
  }, []);

  const goTo = useCallback((index: number) => {
    setActiveIndex(wrapIndex(index));
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev + 1));
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev - 1));
  }, []);

  useEffect(() => {
    clearTimers();
    timeoutRef.current = window.setTimeout(goNext, DURATION);

    return clearTimers;
  }, [activeIndex, clearTimers, goNext]);

  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >

      <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 12, md: 15 }, pb: { xs: 2.5, md: 3.5 } }}>
        {/* ── HERO ── */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          sx={{ textAlign: 'center', mb: { xs: 4, md: 5 } }}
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
              border: '1px solid rgba(0, 124, 196, 0.35)',
              backgroundColor: 'rgba(0, 124, 196, 0.12)',
              cursor: 'default',
              transition: 'box-shadow 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
              '&:hover': { boxShadow: '0 0 16px rgba(0, 124, 196,0.25)' },
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                animation: 'pringRingProducts 2s ease-out infinite',
                '@keyframes pringRingProducts': {
                  '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(0, 99, 166, 0.7)' : 'rgba(102, 182, 229, 0.7)'}` },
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
              Our Products
            </Typography>
          </Box>

          <Typography
            variant="h1"
            sx={{
              fontFamily: FONT,
              fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.8rem', lg: '3.2rem' },
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.04em',
              mb: 3,
              color: 'text.primary',
            }}
          >
            Industry products built for{' '}
            <Box
              component="span"
              sx={{
                display: 'inline',
                pr: '0.22em',
                background: (theme) => theme.palette.mode === 'light'
                  ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)'
                  : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
                backgroundSize: '200%',
                animation: `${shimmerAnimation} 5s ease infinite`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              real
            </Box>{' '}
            <Box
              component="span"
              sx={{
                display: 'inline',
                pr: '0.22em',
                background: (theme) => theme.palette.mode === 'light'
                  ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)'
                  : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
                backgroundSize: '200%',
                animation: `${shimmerAnimation} 5s ease infinite`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              operations
            </Box>
          </Typography>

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
            Explore our ready-to-customize platforms for enterprise AI security, orchestration, and industry-focused automation.
          </Typography>
        </Box>

        {/* Product Preview Selector Cards (Moved to Top) */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' },
            gap: { xs: 1.5, md: 2 },
            mb: { xs: 4, md: 5 },
          }}
        >
          {PRODUCTS.map((product, index) => {
            const isActive = index === activeIndex;
            const Icon = product.Icon;
            return (
              <Card
                key={`${product.key}-preview`}
                component={motion.div}
                whileHover={{ y: -4 }}
                onClick={() => goTo(index)}
                sx={{
                  p: { xs: 1.25, md: 1.4 },
                  cursor: 'pointer',
                  borderRadius: '12px',
                  bgcolor: (theme) => isActive
                    ? alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.08 : 0.14)
                    : 'background.paper',
                  borderColor: isActive ? alpha(theme.palette.primary.main, 0.38) : 'divider',
                  boxShadow: isActive
                    ? (theme.palette.mode === 'light' ? '0 12px 24px rgba(0, 124, 196, 0.06)' : '0 12px 24px rgba(0, 0, 0, 0.2)')
                    : 'none',
                  transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    borderColor: alpha(theme.palette.primary.main, 0.34),
                    boxShadow: theme.palette.mode === 'light' ? '0 12px 24px rgba(15,23,42,0.05)' : '0 12px 24px rgba(0,0,0,0.22)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.15 }}>
                  <Box sx={{ width: 34, height: 34, borderRadius: 1.6, display: 'grid', placeItems: 'center', color: 'primary.main', bgcolor: alpha(theme.palette.primary.main, 0.1), flexShrink: 0 }}>
                    <Icon fontSize="small" />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ color: 'text.primary', fontWeight: 730, lineHeight: 1.2, fontSize: '0.86rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {product.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.15, color: 'text.secondary', fontSize: '0.72rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: { xs: 'none', sm: 'block' } }}>
                      {product.tagline}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            );
          })}
        </Box>

        <Box
          sx={{
            position: 'relative',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: { xs: 3, md: 4 },
            overflow: 'hidden',
            bgcolor: 'background.paper',
            boxShadow: theme.palette.mode === 'light'
              ? '0 26px 80px rgba(15, 23, 42, 0.08)'
              : '0 28px 90px rgba(0, 0, 0, 0.42)',
          }}
        >


          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '0.96fr 1.04fr' },
              height: { md: '430px' },
            }}
          >
            <Box
              sx={{
                position: 'relative',
                height: { xs: 'auto', md: '100%' },
                borderRight: { md: '1px solid' },
                borderBottom: { xs: '1px solid', md: 'none' },
                borderColor: 'divider',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1.5, sm: 2, md: 2.25 },
                background: (theme) => theme.palette.mode === 'light'
                  ? 'repeating-radial-gradient(circle at 50% 50%, transparent, transparent 18px, rgba(0, 124, 196, 0.03) 19px, rgba(0, 124, 196, 0.03) 20px), linear-gradient(135deg, #EEF2F6 0%, #DDE3EC 100%)'
                  : 'repeating-radial-gradient(circle at 50% 50%, transparent, transparent 18px, rgba(255, 255, 255, 0.015) 19px, rgba(255, 255, 255, 0.015) 20px), linear-gradient(135deg, #070B13 0%, #0F172A 100%)',
              }}
            >
              {/* Aurora Glow Mesh Bubbles */}
              <Box
                sx={{
                  position: 'absolute',
                  top: '10%',
                  left: '10%',
                  width: '220px',
                  height: '220px',
                  borderRadius: '50%',
                  background: (theme) => `radial-gradient(circle, ${alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.35 : 0.45)} 0%, transparent 70%)`,
                  filter: 'blur(55px)',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  bottom: '10%',
                  right: '10%',
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, transparent 70%)',
                  filter: 'blur(55px)',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(6, 182, 212, 0.28) 0%, transparent 70%)',
                  filter: 'blur(50px)',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '3/2',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: theme.palette.mode === 'light'
                    ? '0 10px 30px rgba(15,23,42,0.06)'
                    : '0 12px 35px rgba(0,0,0,0.3)',
                }}
              >
                <Box
                  key={activeProduct.key}
                  component={motion.img}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  src={activeProduct.img}
                  alt={activeProduct.title}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(15,23,42,0.02) 0%, rgba(15,23,42,0.68) 100%)',
                    zIndex: 1,
                  }}
                />
                <Box sx={{ position: 'absolute', left: 16, right: 16, bottom: 16, zIndex: 2 }}>
                  <Typography sx={{ color: 'rgba(255,255,255,0.82)', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', fontSize: '0.72rem' }}>
                    {activeProduct.tag}
                  </Typography>
                  <Typography variant="h3" sx={{ color: '#fff', fontWeight: 760, letterSpacing: '-0.03em', lineHeight: 1.08, mt: 0.5, fontSize: { xs: '1.35rem', md: '1.75rem' } }}>
                    {activeProduct.title}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{
              p: { xs: 1.75, sm: 2, md: 2.25 },
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              overflow: 'hidden',
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 1.5 }}>
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: 2,
                    display: 'grid',
                    placeItems: 'center',
                    color: 'primary.main',
                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.16)}`,
                  }}
                >
                  <activeProduct.Icon sx={{ fontSize: 20 }} />
                </Box>
                <Typography sx={{ color: 'text.disabled', fontWeight: 700, fontSize: '0.8rem' }}>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(PRODUCTS.length).padStart(2, '0')}
                </Typography>
              </Box>

              <Box key={`${activeProduct.key}-copy`} component={motion.div} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                <Typography variant="h2" sx={{ fontWeight: 750, letterSpacing: '-0.04em', lineHeight: 1.1, fontSize: { xs: '1.25rem', md: '1.75rem' }, color: 'text.primary' }}>
                  {activeProduct.tagline}
                </Typography>
                <Typography variant="body1" sx={{ mt: 1.25, color: 'text.secondary', lineHeight: 1.55, maxWidth: 570, fontSize: { xs: '0.86rem', md: '0.92rem' } }}>
                  {activeProduct.desc}
                </Typography>
              </Box>

              {/* Premium Dashboard Metrics Specs Bar */}
              {/* Horizontal Numbered Nodes Row */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2.2, sm: 3.5 }, flexWrap: 'wrap', mt: 3.2 }}>
                {activeProduct.features.map((feat, i) => (
                  <Box key={feat} sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                    <Box
                      sx={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                        backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.06),
                        color: 'primary.main',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        fontFamily: FONT,
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </Box>
                    <Typography
                      sx={{
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'text.secondary',
                        fontFamily: FONT,
                        lineHeight: 1.2,
                      }}
                    >
                      {feat}
                    </Typography>
                  </Box>
                ))}
              </Box>


              <Box sx={{ mt: 'auto', pt: { xs: 2.25, md: 2.75 } }}>
                <Box sx={{ height: 3, borderRadius: 999, bgcolor: alpha(theme.palette.text.primary, 0.09), overflow: 'hidden', mb: 1.65 }}>
                  <Box
                    key={activeProduct.key}
                    sx={{
                      width: '100%',
                      height: '100%',
                      transformOrigin: 'left',
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #007CC4, #0063A6)',
                      animation: `${progressFill} ${DURATION}ms linear both`,
                      '@media (prefers-reduced-motion: reduce)': {
                        animation: 'none',
                      },
                    }}
                  />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 2, flexWrap: 'wrap' }}>
                  <Stack direction="row" spacing={1}>
                    <IconButton aria-label="Previous product" onClick={goPrev} sx={{ width: 38, height: 38, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                      <ChevronLeftIcon />
                    </IconButton>
                    <IconButton aria-label="Next product" onClick={goNext} sx={{ width: 38, height: 38, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                      <ChevronRightIcon />
                    </IconButton>
                  </Stack>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

      </Container>
    </Box>
  );
};

export default Products;
