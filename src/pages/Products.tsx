import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  Card,
  Container,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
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
};

const PRODUCTS: Product[] = [
  {
    key: 'agent-guard',
    title: 'AgentGuard',
    tag: 'AI Security',
    tagline: 'Securing AI agents in real-time',
    desc: 'Dynamic guardrails, prompt injection shield, PII redaction, and continuous security compliance for LLM agents.',
    img: agentGuardImg,
    Icon: SecurityOutlinedIcon,
  },
  {
    key: 'shift-left',
    title: 'ShiftLeft',
    tag: 'AI Agent Builder',
    tagline: 'Drag. Connect. Deploy AI',
    desc: 'Create, customize, and deploy AI-powered applications with an intuitive visual builder, pre-built AI blocks, and seamless integrations.',
    img: shiftLeftImg,
    Icon: CodeOutlinedIcon,
  },
  {
    key: 'langorch',
    title: 'LangOrch',
    tag: 'AI Orchestration',
    tagline: 'Visual AI agent orchestrator',
    desc: 'Create, deploy, and manage enterprise AI workflows with visual automation, intelligent agents, and seamless integrations.',
    img: langorcImg,
    Icon: HubOutlinedIcon,
  },
  {
    key: 'bento-basket',
    title: 'BentoBasket',
    tag: 'AI Recipe',
    tagline: 'AI-powered smart recipe generator',
    desc: 'AI-driven culinary analysis generating instant recipes, structured cooking guides, ingredient checklists, and nutritional profiling from text queries or food photos.',
    img: bentoBasketImg,
    Icon: MenuBookOutlinedIcon,
  },
  {
    key: 'geofence',
    title: 'GeoFence',
    tag: 'GeoTech',
    tagline: 'Precision coordinates and location tagging',
    desc: 'Advanced web application for real-time geofencing and geotagging, enabling automated coordinates tracking, zone triggers, and location-based tagging.',
    img: geofenceImg,
    Icon: MapOutlinedIcon,
  },

  {
    key: 'ai-doctor',
    title: 'AI Doctor',
    tag: 'AI Health',
    tagline: 'Clinical assistance with intelligence',
    desc: 'AI Doctor empowers healthcare providers with AI-driven patient care, smart diagnostics, and seamless hospital management.',
    img: aiDoctorImg,
    Icon: SmartToyOutlinedIcon,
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
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeProduct = PRODUCTS[activeIndex];
  const visibleIndexes = useMemo(
    () => (isMdUp ? [wrapIndex(activeIndex - 1), activeIndex, wrapIndex(activeIndex + 1)] : [activeIndex]),
    [activeIndex, isMdUp],
  );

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
          {/* Mobile Selector - Displayed at the top on mobile views */}
          <Box
            sx={{
              display: { xs: 'flex', md: 'none' },
              flexWrap: 'wrap',
              gap: 0.75,
              p: 2,
              borderBottom: '1px solid',
              borderColor: 'divider',
              justifyContent: 'center',
              bgcolor: theme.palette.mode === 'light' ? '#f8fafc' : '#0B0F19',
            }}
          >
            {PRODUCTS.map((product, index) => {
              const isActive = index === activeIndex;
              return (
                <Button
                  key={`${product.key}-mobile`}
                  onClick={() => goTo(index)}
                  variant={isActive ? 'contained' : 'outlined'}
                  size="small"
                  sx={{
                    px: 1.3,
                    py: 0.55,
                    minWidth: 0,
                    borderRadius: 999,
                    fontWeight: 700,
                    fontSize: '0.72rem',
                    color: isActive ? '#fff' : 'text.primary',
                    borderColor: isActive ? 'transparent' : 'divider',
                    bgcolor: isActive ? 'primary.main' : 'transparent',
                    '&:hover': {
                      bgcolor: isActive ? 'primary.main' : alpha(theme.palette.primary.main, 0.08),
                      borderColor: isActive ? 'transparent' : alpha(theme.palette.primary.main, 0.26),
                    },
                  }}
                >
                  {product.title}
                </Button>
              );
            })}
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '0.96fr 1.04fr' },
              minHeight: { md: 405 },
            }}
          >
            <Box
              sx={{
                position: 'relative',
                minHeight: { xs: 230, sm: 300, md: 'auto' },
                borderRight: { md: '1px solid' },
                borderBottom: { xs: '1px solid', md: 'none' },
                borderColor: 'divider',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 2.2, sm: 3, md: 3.5 },
                backgroundColor: theme.palette.mode === 'light' ? '#F8FAFC' : '#0B0F19',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  minHeight: { xs: 190, sm: 240, md: 320 },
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

            <Box sx={{ p: { xs: 2, sm: 2.4, md: 2.75 }, display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: { xs: 1.75, md: 2 } }}>
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2,
                    display: 'grid',
                    placeItems: 'center',
                    color: 'primary.main',
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.18)}`,
                  }}
                >
                  <activeProduct.Icon sx={{ fontSize: 22 }} />
                </Box>
                <Typography sx={{ color: 'text.disabled', fontWeight: 700, fontSize: '0.84rem' }}>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(PRODUCTS.length).padStart(2, '0')}
                </Typography>
              </Box>

              <Box key={`${activeProduct.key}-copy`} component={motion.div} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                <Typography variant="h2" sx={{ fontWeight: 740, letterSpacing: '-0.04em', lineHeight: 1.08, fontSize: { xs: '1.25rem', md: '1.75rem' }, color: 'text.primary' }}>
                  {activeProduct.tagline}
                </Typography>
                <Typography variant="body1" sx={{ mt: 1.35, color: 'text.secondary', lineHeight: 1.55, maxWidth: 570, fontSize: { xs: '0.88rem', md: '0.94rem' } }}>
                  {activeProduct.desc}
                </Typography>
              </Box>

              <Box sx={{ mt: 2.25, display: { xs: 'none', md: 'flex' }, flexWrap: 'wrap', gap: 0.75 }}>
                {PRODUCTS.map((product, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <Button
                      key={product.key}
                      onClick={() => goTo(index)}
                      variant={isActive ? 'contained' : 'outlined'}
                      size="small"
                      sx={{
                        px: 1.45,
                        py: 0.65,
                        minWidth: 0,
                        borderRadius: 999,
                        fontWeight: 700,
                        fontSize: '0.76rem',
                        color: isActive ? '#fff' : 'text.primary',
                        borderColor: isActive ? 'transparent' : 'divider',
                        bgcolor: isActive ? 'primary.main' : 'transparent',
                        '&:hover': {
                          bgcolor: isActive ? 'primary.main' : alpha(theme.palette.primary.main, 0.08),
                          borderColor: isActive ? 'transparent' : alpha(theme.palette.primary.main, 0.26),
                        },
                      }}
                    >
                      {product.title}
                    </Button>
                  );
                })}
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

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 2, md: 2.5 },
            mt: { xs: 1.5, md: 1.75 },
          }}
        >
          {visibleIndexes.map((index) => {
            const product = PRODUCTS[index];
            const isActive = index === activeIndex;
            const Icon = product.Icon;
            return (
              <Card
                key={`${product.key}-preview`}
                component={motion.div}
                whileHover={{ y: -4 }}
                onClick={() => goTo(index)}
                sx={{
                  p: { xs: 1.35, md: 1.45 },
                  cursor: 'pointer',
                  borderRadius: 2,
                  bgcolor: (theme) => isActive
                    ? alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.08 : 0.14)
                    : 'background.paper',
                  borderColor: isActive ? alpha(theme.palette.primary.main, 0.38) : 'divider',
                  boxShadow: 'none',
                  transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    borderColor: alpha(theme.palette.primary.main, 0.34),
                    boxShadow: theme.palette.mode === 'light' ? '0 18px 38px rgba(15,23,42,0.08)' : '0 18px 38px rgba(0,0,0,0.28)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.15 }}>
                  <Box sx={{ width: 34, height: 34, borderRadius: 1.6, display: 'grid', placeItems: 'center', color: 'primary.main', bgcolor: alpha(theme.palette.primary.main, 0.1), flexShrink: 0 }}>
                    <Icon fontSize="small" />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ color: 'text.primary', fontWeight: 730, lineHeight: 1.2, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {product.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.15, color: 'text.secondary', fontSize: '0.76rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {product.tagline}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default Products;
