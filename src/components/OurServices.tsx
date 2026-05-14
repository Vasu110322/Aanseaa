import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box, Button, Card, Container, IconButton, Typography,
  useMediaQuery, useTheme,
} from '@mui/material';
import { keyframes } from '@mui/system';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { servicesData } from '../data/services';

// ─── Constants ───────────────────────────────────────────────────────────────
const INTERVAL_MS = 5200; // ms between auto-advances
const SLIDE_MS = 600;  // ms for the card slide-in animation
const SWIPE_THRESHOLD = 50;   // px delta required to commit a swipe

// ─── Keyframes ───────────────────────────────────────────────────────────────
const progressFill = keyframes`
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
`;

const enterFromRight = keyframes`
  from { opacity: 0; transform: translateX(100px) scale(0.9); }
  to   { opacity: 1; transform: translateX(0) scale(1); }
`;

const enterFromLeft = keyframes`
  from { opacity: 0; transform: translateX(-100px) scale(0.9); }
  to   { opacity: 1; transform: translateX(0) scale(1); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function wrapIndex(idx: number, total: number) {
  return ((idx % total) + total) % total;
}

function isInteractiveTarget(e: React.PointerEvent) {
  return !!(e.target as HTMLElement).closest('button, a, [role="button"]');
}

// ─── ServiceCard ─────────────────────────────────────────────────────────────
interface ServiceCardProps {
  service: (typeof servicesData)[number];
  isCenter: boolean;
  isSide: boolean;
  onOpen: (key: string) => void;
}

const ServiceCard = React.memo(({ service, isCenter, isSide, onOpen }: ServiceCardProps) => {
  const open = useCallback(() => { if (!isSide) onOpen(service.key); }, [isSide, onOpen, service.key]);
  const openBtn = useCallback((e: React.MouseEvent) => { e.stopPropagation(); onOpen(service.key); }, [onOpen, service.key]);
  const keyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isSide && (e.key === 'Enter' || e.key === ' ')) onOpen(service.key);
  }, [isSide, onOpen, service.key]);

  return (
    <Card
      role="button"
      tabIndex={isCenter ? 0 : -1}
      onClick={open}
      onKeyDown={keyDown}
      sx={{
        width: { xs: '100%', md: isCenter ? 380 : 340 },
        maxWidth: { xs: 520, md: 'unset' },
        borderRadius: 5,
        overflow: 'hidden',
        position: 'relative',
        background: isCenter ? 'rgba(15, 15, 15, 0.7)' : 'rgba(10, 10, 10, 0.4)',
        border: '1px solid',
        borderColor: isCenter ? 'rgba(124, 58, 237, 0.4)' : 'rgba(255, 255, 255, 0.08)',
        boxShadow: isCenter ? '0 40px 100px rgba(124, 58, 237, 0.15)' : '0 20px 50px rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        cursor: isSide ? 'default' : 'pointer',
        transition: 'all 600ms cubic-bezier(0.16, 1, 0.3, 1)',
        userSelect: 'none',
        '&:hover': isCenter ? {
          borderColor: 'rgba(124, 58, 237, 0.6)',
          transform: 'translateY(-8px)',
          boxShadow: '0 50px 120px rgba(124, 58, 237, 0.25)',
        } : {},
      }}
    >
      {/* Dynamic Accent Background */}
      <Box aria-hidden="true" sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(circle at 0% 0%, ${service.accent.from}22, transparent 50%),
          radial-gradient(circle at 100% 100%, ${service.accent.to}22, transparent 50%)
        `,
        opacity: isCenter ? 1 : 0.4,
      }} />

      <Box sx={{ position: 'relative', p: { xs: 2, md: 2.6 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.3 }}>
          <Typography variant="overline" sx={{
            color: '#7C3AED',
            fontWeight: 800,
            letterSpacing: 3,
            textTransform: 'uppercase',
            backgroundColor: 'rgba(124, 58, 237, 0.1)',
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
            fontSize: '0.65rem'
          }}>
            {service.badge ?? 'Service'}
          </Typography>
        </Box>

        <Typography variant="h4" sx={{
          fontWeight: 800,
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          mb: 2,
          color: '#fff',
          fontSize: { xs: '1.2rem', md: '1.4rem' }
        }}>
          {service.title}
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mb: 2.3 }}>
          {(service.bullets ?? []).slice(0, 4).map((b) => (
            <Box key={b} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
              <CheckCircleIcon sx={{ mt: 0.2, color: '#7C3AED', fontSize: '1.1rem' }} />
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.5, fontSize: '0.9rem' }}>{b}</Typography>
            </Box>
          ))}
        </Box>

        <Button
          variant="text"
          onClick={openBtn}
          endIcon={<ArrowForwardIcon />}
          sx={{
            color: '#fff',
            p: 0,
            '&:hover': { background: 'transparent', color: '#7C3AED', '& .MuiButton-endIcon': { transform: 'translateX(4px)' } },
            '& .MuiButton-endIcon': { transition: 'transform 0.3s ease' },
            textTransform: 'none',
            fontWeight: 700,
            fontSize: '0.95rem'
          }}
        >
          Explore Details
        </Button>
      </Box>

      {/* Decorative Visual Element */}
      <Box aria-hidden="true" sx={{
        position: 'relative',
        height: 110,
        borderTop: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <Box sx={{
          position: 'absolute',
          width: '120%',
          height: '1px',
          background: `linear-gradient(90deg, transparent, ${service.accent.from}, ${service.accent.to}, transparent)`,
          top: '20%',
          opacity: 0.3,
          animation: `${float} 6s ease-in-out infinite`
        }} />
        <Box sx={{
          width: '60%',
          height: '40%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${service.accent.from}33, transparent 70%)`,
          filter: 'blur(20px)'
        }} />
      </Box>
    </Card>
  );
});
ServiceCard.displayName = 'ServiceCard';

// ─── OurServices ─────────────────────────────────────────────────────────────
const OurServices: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
  const cardCount = servicesData.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const [navKey, setNavKey] = useState(0);
  const [navDir, setNavDir] = useState<1 | -1>(1);

  const activeIndexRef = useRef(0);
  useEffect(() => { activeIndexRef.current = activeIndex; }, [activeIndex]);

  const dragStartX = useRef<number | null>(null);
  const dragCurX = useRef<number | null>(null);
  const centerWrapRef = useRef<HTMLDivElement>(null);



  const onOpenService = useCallback(
    (key: string) => navigate(`/services?service=${encodeURIComponent(key)}`),
    [navigate],
  );

  const goTo = useCallback((idx: number, dir: 1 | -1) => {
    setNavDir(dir);
    setNavKey((k) => k + 1);
    setProgressKey((k) => k + 1);
    setActiveIndex(wrapIndex(idx, cardCount));
  }, [cardCount]);

  const next = useCallback(() => goTo(activeIndexRef.current + 1, 1), [goTo]);
  const prev = useCallback(() => goTo(activeIndexRef.current - 1, -1), [goTo]);

  useEffect(() => {
    if (cardCount <= 1 || isPaused) return;
    const id = window.setInterval(() => {
      setNavDir(1);
      setNavKey((k) => k + 1);
      setProgressKey((k) => k + 1);
      setActiveIndex((i) => wrapIndex(i + 1, cardCount));
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [cardCount, isPaused]);

  useEffect(() => {
    if (navKey === 0) return;
    const el = centerWrapRef.current;
    if (!el) return;
    const name = navDir === 1 ? String(enterFromRight) : String(enterFromLeft);
    el.style.animation = 'none';
    void el.offsetHeight;
    el.style.animation = `${name} ${SLIDE_MS}ms cubic-bezier(0.16, 1, 0.3, 1) both`;
  }, [navKey, navDir]);

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (isInteractiveTarget(e)) return;
    if (centerWrapRef.current) centerWrapRef.current.style.animation = 'none';
    dragStartX.current = e.clientX;
    dragCurX.current = e.clientX;
    setIsDragging(true);
    setIsPaused(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    dragCurX.current = e.clientX;
    setDragOffset(e.clientX - dragStartX.current);
  }, []);

  const onPointerUp = useCallback(() => {
    if (dragStartX.current === null) return;
    const dx = (dragCurX.current ?? 0) - (dragStartX.current ?? 0);
    dragStartX.current = null;
    dragCurX.current = null;
    setIsDragging(false);
    setDragOffset(0);
    setIsPaused(false);
    if (dx < -SWIPE_THRESHOLD) next();
    else if (dx > SWIPE_THRESHOLD) prev();
  }, [next, prev]);

  const onPointerCancel = useCallback(() => {
    dragStartX.current = null;
    dragCurX.current = null;
    setIsDragging(false);
    setDragOffset(0);
    setIsPaused(false);
  }, []);

  const prevIdx = wrapIndex(activeIndex - 1, cardCount);
  const nextIdx = wrapIndex(activeIndex + 1, cardCount);

  const sideTx = isDragging
    ? 'none'
    : `all ${SLIDE_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`;

  const navBtnSx = {
    position: 'absolute' as const, top: '50%', zIndex: 10,
    backgroundColor: 'rgba(20, 20, 20, 0.6)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: 'white',
    width: 48,
    height: 48,
    transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
    '&:hover': {
      backgroundColor: '#7C3AED',
      borderColor: '#7C3AED',
      transform: 'translateY(-50%) scale(1.1)',
      boxShadow: '0 10px 20px rgba(124, 58, 237, 0.3)'
    },
    '&:active': { transform: 'translateY(-50%) scale(0.95)' },
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      sx={{
        py: { xs: 8, md: 13 },
        backgroundColor: '#000000',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""', position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `
            radial-gradient(circle at 15% 20%, rgba(124, 58, 237, 0.08), transparent 40%),
            radial-gradient(circle at 85% 80%, rgba(33, 150, 243, 0.05), transparent 40%)
          `,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>

        {/* ── Header ── */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          sx={{ textAlign: 'left', mb: { xs: 2.6, md: 4 } }}
        >
          <Typography
            component="span"
            sx={{
              display: 'inline-block',
              px: 2.5,
              py: 0.8,
              mb: 1,
              borderRadius: '999px',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              backgroundColor: 'rgba(124, 58, 237, 0.08)',
              color: '#7C3AED',
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            OUR SERVICES
          </Typography>
          <Typography variant="h2" sx={{
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 1.08,
            maxWidth: 800,
            fontSize: { xs: '2rem', md: '2.8rem' },
            pb: 0.5,
            background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Solutions Designed for the{' '}
            <Box
              component="em"
              sx={{
                display: 'inline',
                fontStyle: 'italic',
                fontWeight: 400,
                background: 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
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
              Future
            </Box>
          </Typography>

          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-start' }}>
            <Box sx={{ height: 3, width: 240, borderRadius: 999, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.08)' }}>
              <Box
                key={progressKey}
                sx={{
                  height: '100%', width: '100%', transformOrigin: 'left',
                  background: 'linear-gradient(90deg, #7C3AED, #4F46E5)',
                  animation: `${progressFill} ${INTERVAL_MS}ms linear both`,
                  animationPlayState: isPaused ? 'paused' : 'running',
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* ── Carousel Section ── */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          sx={{
            position: 'relative',
            borderRadius: '40px',
            overflow: 'visible', // Changed to visible so shadows aren't clipped
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* ── Stage ── */}
          <Box
            sx={{
              position: 'relative', height: { xs: 450, md: 500 },
              overflow: 'hidden', touchAction: 'pan-y',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
              borderRadius: '40px',
              border: '1px solid rgba(255,255,255,0.05)',
              background: 'rgba(10, 10, 10, 0.5)',
              backdropFilter: 'blur(10px)',
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >
            {isMdUp && (
              <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* ── Previous card ── */}
                <Box sx={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transform: `translateX(calc(-35% + ${dragOffset * 0.2}px)) translateY(20px) rotateY(-15deg) scale(0.85)`,
                  opacity: 0.4, filter: 'blur(4px)',
                  pointerEvents: 'none',
                  transition: sideTx,
                  willChange: 'transform, opacity, filter',
                }}>
                  <ServiceCard service={servicesData[prevIdx]} isCenter={false} isSide={true} onOpen={onOpenService} />
                </Box>

                {/* ── Center card ── */}
                <Box
                  ref={centerWrapRef}
                  sx={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transform: isDragging
                      ? `translateX(${dragOffset * 0.6}px) translateY(0) scale(1)`
                      : undefined,
                    opacity: 1, filter: 'none',
                    pointerEvents: isDragging ? 'none' : 'auto',
                    willChange: 'transform, opacity',
                    zIndex: 2,
                  }}
                >
                  <ServiceCard service={servicesData[activeIndex]} isCenter={true} isSide={false} onOpen={onOpenService} />
                </Box>

                {/* ── Next card ── */}
                <Box sx={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transform: `translateX(calc(35% + ${dragOffset * 0.2}px)) translateY(20px) rotateY(15deg) scale(0.85)`,
                  opacity: 0.4, filter: 'blur(4px)',
                  pointerEvents: 'none',
                  transition: sideTx,
                  willChange: 'transform, opacity, filter',
                }}>
                  <ServiceCard service={servicesData[nextIdx]} isCenter={false} isSide={true} onOpen={onOpenService} />
                </Box>
              </Box>
            )}

            {!isMdUp && (
              <Box sx={{
                display: 'flex', height: '100%',
                transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))`,
                transition: isDragging ? 'none' : `transform ${SLIDE_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                willChange: 'transform',
              }}>
                {servicesData.map((service, i) => (
                  <Box key={service.key} sx={{ flex: '0 0 100%', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, py: 4 }}>
                    <ServiceCard service={service} isCenter={i === activeIndex} isSide={false} onOpen={onOpenService} />
                  </Box>
                ))}
              </Box>
            )}

            {/* ── Navigation Controls ── */}
            {cardCount > 1 && (
              <>
                <IconButton onClick={prev} sx={{ ...navBtnSx, left: 24 }}>
                  <ChevronLeftIcon />
                </IconButton>
                <IconButton onClick={next} sx={{ ...navBtnSx, right: 24 }}>
                  <ChevronRightIcon />
                </IconButton>
              </>
            )}

            {/* ── Dot Indicators ── */}
            <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 30, display: 'flex', justifyContent: 'center', gap: 1.5, zIndex: 10 }}>
              {servicesData.map((s, i) => (
                <Box
                  key={s.key}
                  onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
                  sx={{
                    width: i === activeIndex ? 32 : 10,
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: i === activeIndex ? '#7C3AED' : 'rgba(255,255,255,0.2)',
                    transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
                    cursor: 'pointer',
                    '&:hover': { backgroundColor: i === activeIndex ? '#7C3AED' : 'rgba(255,255,255,0.4)' }
                  }}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default OurServices;
