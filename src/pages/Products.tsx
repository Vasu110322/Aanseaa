import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  Card,
  Chip,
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
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined';
import DirectionsCarFilledOutlinedIcon from '@mui/icons-material/DirectionsCarFilledOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import HomeWorkOutlinedIcon from '@mui/icons-material/HomeWorkOutlined';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import LocalGroceryStoreOutlinedIcon from '@mui/icons-material/LocalGroceryStoreOutlined';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
const FONT = '"Plus Jakarta Sans", sans-serif';

import healthcareImg from '/images/Product_Images/healthcare.jpg';
import rentalCarImg from '/images/Product_Images/rental-car.jpg';
import ecommerceImg from '/images/Product_Images/ecommerce.jpg';
import homeRentalImg from '/images/Product_Images/home-rental.jpg';
import restaurantImg from '/images/Product_Images/restaurant.jpg';
import groceryImg from '/images/Product_Images/grocery.jpg';
import aiDoctorImg from '/images/Product_Images/ai-doctor.jpg';

type Product = {
  key: string;
  title: string;
  tag: string;
  tagline: string;
  desc: string;
  img: string;
  features: string[];
  Icon: typeof LocalHospitalOutlinedIcon;
};

const PRODUCTS: Product[] = [
  {
    key: 'healthcare',
    title: 'Healthcare',
    tag: 'MedTech',
    tagline: 'Smart patient-care, reimagined',
    desc: 'Unified EHR, appointments, teleconsultation, and billing workflows for modern healthcare teams.',
    img: healthcareImg,
    Icon: LocalHospitalOutlinedIcon,
    features: ['Scheduling', 'EHR & Billing', 'Telemedicine'],
  },
  {
    key: 'rental-car',
    title: 'Rental Car App',
    tag: 'Mobility',
    tagline: 'Fleet management on the move',
    desc: 'Live vehicle availability, dynamic pricing, booking flows, and GPS tracking at business scale.',
    img: rentalCarImg,
    Icon: DirectionsCarFilledOutlinedIcon,
    features: ['Live Tracking', 'Dynamic Pricing', 'Driver Mgmt'],
  },
  {
    key: 'ecommerce',
    title: 'ECommerce',
    tag: 'Commerce',
    tagline: 'Sell anywhere, scale everywhere',
    desc: 'Multi-vendor commerce with intelligent recommendations, fast checkout, and order operations.',
    img: ecommerceImg,
    Icon: ShoppingCartOutlinedIcon,
    features: ['Multi-Vendor', 'AI Recs', 'Fast Checkout'],
  },
  {
    key: 'home-rental',
    title: 'Home Rental App',
    tag: 'PropTech',
    tagline: 'Find home, feel at home',
    desc: 'Property discovery, lease automation, tenant communication, and maintenance ticketing in one place.',
    img: homeRentalImg,
    Icon: HomeWorkOutlinedIcon,
    features: ['Smart Search', 'Lease Auto', 'Tickets'],
  },
  {
    key: 'restaurant',
    title: 'Restaurant Delivery',
    tag: 'FoodTech',
    tagline: 'Kitchen to doorstep, fast',
    desc: 'Kitchen display, dispatch management, live order tracking, and delivery orchestration.',
    img: restaurantImg,
    Icon: RestaurantOutlinedIcon,
    features: ['Kitchen Display', 'Dispatch', 'Live ETA'],
  },
  {
    key: 'grocery',
    title: 'Grocery Delivery',
    tag: 'Q-Commerce',
    tagline: 'Grocery delivery, engineered',
    desc: 'Dark-store operations, delivery slots, substitutions, and inventory replenishment workflows.',
    img: groceryImg,
    Icon: LocalGroceryStoreOutlinedIcon,
    features: ['Dark Store', 'Slot Delivery', 'Auto Replenish'],
  },
  {
    key: 'ai-doctor',
    title: 'AI Doctor',
    tag: 'AI Health',
    tagline: 'Clinical assistance with intelligence',
    desc: 'Symptom intake, diagnostic assistance, care-pathway routing, and guided patient engagement.',
    img: aiDoctorImg,
    Icon: SmartToyOutlinedIcon,
    features: ['Symptom AI', 'Diagnostics', 'Care Paths'],
  },
];

const DURATION = 6000;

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
        background: (theme) => {
          const isLight = theme.palette.mode === 'light';
          const bottomBg = isLight ? '#F4FAFE' : '#0B0A16';
          return `
            radial-gradient(circle at top right, rgba(0, 124, 196, 0.15), transparent 35%),
            radial-gradient(circle at bottom left, rgba(102, 182, 229, 0.08), transparent 30%),
            linear-gradient(180deg, ${theme.palette.background.default} 0%, ${bottomBg} 100%)
          `;
        },
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* ── Background layers ── */}
      <Box sx={{ position: 'fixed', width: 800, height: 800, top: -300, left: -250, borderRadius: '50%', background: 'radial-gradient(circle,rgba(0, 124, 196,.11) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0, animation: 'drift1 22s ease-in-out infinite', '@keyframes drift1': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(70px,60px)' } } }} />
      <Box sx={{ position: 'fixed', width: 600, height: 600, bottom: -150, right: -180, borderRadius: '50%', background: 'radial-gradient(circle,rgba(102, 182, 229,.08) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0, animation: 'drift2 28s ease-in-out infinite', '@keyframes drift2': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(-60px,-70px)' } } }} />
      <Box sx={{ position: 'fixed', inset: 0, opacity: 0.018, pointerEvents: 'none', zIndex: 0, backgroundImage: 'linear-gradient(rgba(102, 182, 229,1) 1px,transparent 1px),linear-gradient(90deg,rgba(102, 182, 229,1) 1px,transparent 1px)', backgroundSize: '80px 80px' }} />
      <Box sx={{ position: 'fixed', inset: 0, opacity: 0.03, pointerEvents: 'none', zIndex: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

      <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 12, md: 15 }, pb: { xs: 4, md: 6 } }}>
        {/* ── HERO ── */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          sx={{ textAlign: 'center', mb: { xs: 8, md: 12 } }}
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
              backgroundColor: 'rgba(0, 124, 196, 0.1)',
              backdropFilter: 'blur(8px)',
              cursor: 'default',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              '&:hover': { boxShadow: '0 0 16px rgba(0, 124, 196,0.25)' },
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: (theme) => theme.palette.mode === 'light' ? '#004B82' : '#66B6E5',
                animation: 'pringRingProducts 2s ease-out infinite',
                '@keyframes pringRingProducts': {
                  '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(0, 75, 130, 0.7)' : 'rgba(102, 182, 229, 0.7)'}` },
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
              fontSize: { xs: '1.9rem', sm: '2.6rem', md: '3.4rem', lg: '4.0rem' },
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
            Browse ready-to-customize platforms for healthcare, commerce, logistics, rentals, and AI-enabled customer journeys.
          </Typography>
        </Box>

        <Box
          sx={{
            position: 'relative',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: { xs: 3, md: 4 },
            overflow: 'hidden',
            bgcolor: alpha(theme.palette.background.paper, theme.palette.mode === 'light' ? 0.72 : 0.52),
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            boxShadow: theme.palette.mode === 'light'
              ? '0 26px 80px rgba(15, 23, 42, 0.08)'
              : '0 28px 90px rgba(0, 0, 0, 0.42)',
          }}
        >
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
              }}
            >
              <Box
                key={activeProduct.key}
                component={motion.img}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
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
                  background: theme.palette.mode === 'light'
                    ? 'linear-gradient(180deg, rgba(15,23,42,0.04), rgba(15,23,42,0.68))'
                    : 'linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.78))',
                }}
              />
              <Box sx={{ position: 'absolute', left: { xs: 18, md: 22 }, right: { xs: 18, md: 22 }, bottom: { xs: 18, md: 22 } }}>
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 0.75, mb: 1.35 }}>
                  {activeProduct.features.map((feature) => (
                    <Chip
                      key={feature}
                      label={feature}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.12)',
                        border: '1px solid rgba(255,255,255,0.18)',
                        color: '#fff',
                        fontWeight: 650,
                        fontSize: '0.68rem',
                        height: 24,
                        backdropFilter: 'blur(8px)',
                      }}
                    />
                  ))}
                </Stack>
                <Typography sx={{ color: 'rgba(255,255,255,0.82)', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', fontSize: '0.72rem' }}>
                  {activeProduct.tag}
                </Typography>
                <Typography variant="h3" sx={{ color: '#fff', fontWeight: 760, letterSpacing: '-0.03em', lineHeight: 1.08, mt: 0.5, fontSize: { xs: '1.35rem', md: '1.75rem' } }}>
                  {activeProduct.title}
                </Typography>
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

              <Box sx={{ mt: { xs: 2, md: 2.25 }, display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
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

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    color="secondary"
                    endIcon={<ArrowForwardIcon />}
                    href="/contact"
                    sx={{ px: 2.15, py: 0.88 }}
                  >
                    View Details
                  </Button>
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
                  bgcolor: isActive ? alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.08 : 0.14) : 'background.paper',
                  borderColor: isActive ? alpha(theme.palette.primary.main, 0.38) : 'divider',
                  boxShadow: 'none',
                  '&:hover': {
                    transform: 'translateY(-4px)',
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
