import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Box, Typography, Container, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';

// Import local images
import healthcareImg from '/images/Service_Images/healthcare.jpg';
import rentalCarImg from '/images/Service_Images/rental-car.jpg';
import ecommerceImg from '/images/Service_Images/ecommerce.jpg';
import homeRentalImg from '/images/Service_Images/home-rental.jpg';
import restaurantImg from '/images/Service_Images/restaurant.jpg';
import groceryImg from '/images/Service_Images/grocery.jpg';
import aiDoctorImg from '/images/Service_Images/ai-doctor.jpg';

const FONT = '"Inter", sans-serif';

const V = {
  deep: "#7c3aed",
  mid: "#a78bfa",
  light: "#c084fc",
  tagBg: "rgba(167,139,250,0.12)",
  tagBd: "rgba(167,139,250,0.28)",
  overlayWash: "rgba(0,0,0,0.9)",
  titleGrad: "linear-gradient(120deg,#fff 30%,${theme.palette.mode === 'light' ? '#7c3aed' : '#c084fc'} 100%)",
};

type Product = {
  key: string;
  title: string;
  tag: string;
  tagline: string;
  desc: string;
  img: string;
  features: string[];
  icon: string;
};

const PRODUCTS: Product[] = [
  {
    key: "healthcare",
    title: "Healthcare",
    tag: "MedTech",
    tagline: "Smart patient-care, reimagined",
    desc: "Unified EHR, appointments, teleconsult & billing in one HIPAA-ready SaaS.",
    img: healthcareImg,
    icon: "🏥",
    features: ["Scheduling", "EHR & Billing", "Telemedicine"],
  },
  {
    key: "rental-car",
    title: "Rental Car App",
    tag: "Mobility",
    tagline: "Fleet management on the move",
    desc: "Live vehicle availability, dynamic pricing & GPS tracking at any scale.",
    img: rentalCarImg,
    icon: "🚗",
    features: ["Live Tracking", "Dynamic Pricing", "Driver Mgmt"],
  },
  {
    key: "ecommerce",
    title: "ECommerce",
    tag: "Commerce",
    tagline: "Sell anywhere, scale everywhere",
    desc: "Multi-vendor platform with AI recommendations & sub-second checkout.",
    img: ecommerceImg,
    icon: "🛒",
    features: ["Multi-Vendor", "AI Recs", "Fast Checkout"],
  },
  {
    key: "home-rental",
    title: "Home Rental App",
    tag: "PropTech",
    tagline: "Find home, feel at home",
    desc: "Property discovery, lease automation & maintenance ticketing unified.",
    img: homeRentalImg,
    icon: "🏠",
    features: ["Smart Search", "Lease Auto", "Tickets"],
  },
  {
    key: "restaurant",
    title: "Restaurant Delivery",
    tag: "FoodTech",
    tagline: "Kitchen to doorstep, fast",
    desc: "Live kitchen display, driver dispatch & real-time order tracking.",
    img: restaurantImg,
    icon: "🍽️",
    features: ["Kitchen Display", "Dispatch", "Live ETA"],
  },
  {
    key: "grocery",
    title: "Grocery Delivery",
    tag: "Q-Commerce",
    tagline: "10-minute grocery, engineered",
    desc: "Dark-store ops, slot delivery & intelligent inventory replenishment.",
    img: groceryImg,
    icon: "🛍️",
    features: ["Dark Store", "Slot Delivery", "Auto Replenish"],
  },
  {
    key: "ai-doctor",
    title: "AI Doctor",
    tag: "AI · Health",
    tagline: "Diagnosis by intelligence",
    desc: "LLM symptom analysis, diagnostic assistance & care pathway routing.",
    img: aiDoctorImg,
    icon: "🤖",
    features: ["Symptom AI", "Diagnostics", "Care Paths"],
  },
];

const Products: React.FC = () => {
  const [cur, setCur] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [nextIdx, setNextIdx] = useState<number | null>(null);
  const [flipDeg, setFlipDeg] = useState(0);
  const [progress, setProgress] = useState(0);

  const DURATION = 5000;

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimers = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (progRef.current) clearInterval(progRef.current);
  };

  const startProgress = useCallback(() => {
    stopTimers();
    setProgress(0);
    const start = Date.now();
    progRef.current = setInterval(() => {
      const pct = Math.min(((Date.now() - start) / DURATION) * 100, 100);
      setProgress(pct);
      if (pct >= 100) clearInterval(progRef.current!);
    }, 30);
  }, []);

  const flipTo = useCallback((idx: number, dir: "next" | "prev") => {
    if (isFlipping) return;
    setIsFlipping(true);
    setNextIdx(idx);
    stopTimers();
    setFlipDeg(dir === "next" ? 180 : -180);
    setTimeout(() => {
      setCur(idx);
      setFlipDeg(0);
      setNextIdx(null);
      setIsFlipping(false);
      startProgress();
    }, 860);
  }, [isFlipping, startProgress]);

  const goNext = useCallback(() => flipTo((cur + 1) % PRODUCTS.length, "next"), [cur, flipTo]);
  const goPrev = useCallback(() => flipTo((cur - 1 + PRODUCTS.length) % PRODUCTS.length, "prev"), [cur, flipTo]);

  useEffect(() => {
    startProgress();
    timerRef.current = setTimeout(goNext, DURATION);
    return stopTimers;
  }, [cur, goNext, startProgress]);

  const renderCardInner = (prod: Product) => (
    <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
      <Box
        component="img"
        src={prod.img}
        alt={prod.title}
        sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
      <Box sx={{
        position: "absolute", inset: 0,
        background: "linear-gradient(160deg,rgba(0,0,0,0.2) 0%,rgba(0,0,0,0.6) 50%,rgba(0,0,0,0.98) 100%)",
      }} />
      <Box sx={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "70%",
        background: `linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)`,
      }} />
      <Box sx={{
        position: "absolute", bottom: 0, left: 0, right: 0, p: { xs: '18px 22px', md: "24px 28px" }
      }}>
        <Box sx={{
          display: "inline-flex", alignItems: "center",
          fontSize: '0.68rem', fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase",
          px: 1.2, py: 0.4, mb: 1.5,
          border: `1px solid ${V.tagBd}`, color: V.mid, background: V.tagBg,
          fontFamily: FONT,
        }}>
          {prod.tag}
        </Box>
        <Typography sx={{
          fontFamily: FONT,
          fontSize: { xs: '1.5rem', md: '1.8rem' }, fontWeight: 700, lineHeight: 1.2,
          letterSpacing: "-0.03em", mb: 0.5,
          color: '#fff',
        }}>
          {prod.title}
        </Typography>
        <Typography sx={{
          fontSize: '0.85rem', fontStyle: 'normal', color: V.mid, opacity: 0.9,
          mb: 1, fontFamily: FONT, fontWeight: 500
        }}>
          {prod.tagline}
        </Typography>
        <Typography sx={{
          fontSize: '0.93rem', fontWeight: 400, color: "rgba(255,255,255,0.7)",
          lineHeight: 1.6, mb: 2, maxWidth: 450, fontFamily: FONT,
        }}>
          {prod.desc}
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {prod.features.map((f) => (
            <Box key={f} sx={{
              fontSize: 8, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase",
              px: 1.2, py: 0.5, borderRadius: 100,
              border: `1px solid ${V.tagBd}`, color: V.mid, background: V.tagBg,
              fontFamily: FONT,
            }}>
              {f}
            </Box>
          ))}
        </Stack>
      </Box>
    </Box>
  );

  return (
    <Box sx={{
      minHeight: '100vh',
      background: (theme) => `
        radial-gradient(circle at top right, rgba(124, 58, 237, 0.15), transparent 35%),
        radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.08), transparent 30%),
        ${theme.palette.mode === 'light' ? '#F8FAFC' : '#000000'}
      `,
      pt: { xs: 12, md: 15 }, pb: { xs: 4, md: 6 },
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
    }}>
      <style>{`
        @keyframes glow-pulse { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes pulse-ring  { 0% { transform: scale(0.8); opacity: 0.8; } 100% { transform: scale(2.4); opacity: 0; } }
      `}</style>
      <Container maxWidth="md">
        {/* Header */}
        <Box component={motion.div} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} sx={{ textAlign: 'center', mb: { xs: 8, md: 10 } }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 2.5,
              py: 0.8,
              mb: 4,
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
                animation: 'pringRingProducts 2s ease-out infinite',
                '@keyframes pringRingProducts': {
                  '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(91, 33, 182, 0.7)' : 'rgba(167, 139, 250, 0.7)'}` },
                  '70%': { boxShadow: '0 0 0 8px rgba(167, 139, 250, 0)' },
                  '100%': { boxShadow: '0 0 0 0px rgba(167, 139, 250, 0)' },
                }
              }}
            />
            <Typography
              sx={{
                color: (theme) => theme.palette.mode === 'light' ? '#6d28d9' : '#a78bfa',
                fontSize: '0.82rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontFamily: FONT,
              }}
            >
              Our Products
            </Typography>
          </Box>
          <Typography variant="h1" sx={{
            fontWeight: 700,
            fontSize: { xs: '2rem', sm: '2.8rem', md: '3.8rem', lg: '4.2rem' },
            whiteSpace: 'normal',
            letterSpacing: '-0.04em',
            lineHeight: 1.08,
            mb: 2,
            color: 'text.primary',
          }}>
            Solutions for the <Box component="em" sx={{ fontStyle: 'italic', fontWeight: 400, background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200%', animation: 'shimmer 5s ease infinite', '@keyframes shimmer': { '0%': { backgroundPosition: '0%' }, '100%': { backgroundPosition: '200%' } } }}>Future</Box>
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontFamily: FONT, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }, lineHeight: 1.6, maxWidth: 640, mx: 'auto' }}>Platforms built for real industries</Typography>
        </Box>

        {/* 3D Scene */}
        <Box sx={{ position: 'relative', width: '100%', height: { xs: 320, md: 360 }, perspective: 1400 }}>
          <Box sx={{
            width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d',
            transition: isFlipping ? 'transform 0.86s cubic-bezier(0.77,0,0.175,1)' : 'none',
            transform: `rotateY(${flipDeg}deg)`
          }}>
            <Box sx={{ position: 'absolute', inset: 0, borderRadius: '20px', overflow: 'hidden', backfaceVisibility: 'hidden' }}>
              {renderCardInner(PRODUCTS[cur])}
            </Box>
            <Box sx={{ position: 'absolute', inset: 0, borderRadius: '20px', overflow: 'hidden', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
              {renderCardInner(nextIdx !== null ? PRODUCTS[nextIdx] : PRODUCTS[cur])}
            </Box>
          </Box>
        </Box>

        {/* Controls */}
        <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            {PRODUCTS.map((_, i) => (
              <Box
                key={i}
                onClick={() => flipTo(i, i > cur ? "next" : "prev")}
                sx={{
                  width: i === cur ? 20 : 6, height: 6, borderRadius: i === cur ? 3 : '50%',
                  backgroundColor: i === cur ? V.mid : 'divider', cursor: 'pointer', transition: 'all .35s'
                }}
              />
            ))}
          </Stack>

          <Box sx={{ flex: 1, height: 3, backgroundColor: 'divider', mx: 2, borderRadius: 2, overflow: 'hidden' }}>
            <Box sx={{ width: `${progress}%`, height: '100%', background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(90deg,#5b21b6,#7c3aed)' : 'linear-gradient(90deg,#7c3aed,#c084fc)', transition: 'width 0.05s linear' }} />
          </Box>

          <Stack direction="row" spacing={1}>
            <Button onClick={goPrev} sx={{ minWidth: 38, width: 38, height: 38, borderRadius: '50%', backgroundColor: 'action.hover', border: '1px solid', borderColor: 'divider', color: 'text.primary', p: 0, '&:hover': { background: 'rgba(124,58,237,.22)', borderColor: 'rgba(167,139,250,.38)' } }}>‹</Button>
            <Button onClick={goNext} sx={{ minWidth: 38, width: 38, height: 38, borderRadius: '50%', backgroundColor: 'action.hover', border: '1px solid', borderColor: 'divider', color: 'text.primary', p: 0, '&:hover': { background: 'rgba(124,58,237,.22)', borderColor: 'rgba(167,139,250,.38)' } }}>›</Button>
          </Stack>
          <Typography sx={{ color: 'text.disabled', fontSize: 10, fontWeight: 500, minWidth: 40, textAlign: 'right', ml: 1, fontFamily: FONT }}>
            {cur + 1}/{PRODUCTS.length}
          </Typography>
        </Box>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography sx={{ fontSize: 12, color: 'text.secondary', mb: 0.5, fontFamily: FONT }}>Need a demo or custom build? Reach out.</Typography>
          <Typography sx={{ fontFamily: FONT, fontSize: '0.9rem', fontStyle: 'italic', color: V.mid }}>info@aanseaa.com</Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Products;
