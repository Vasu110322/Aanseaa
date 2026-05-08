import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box, Button, Card, Container, IconButton, Typography,
  useMediaQuery, useTheme,
} from '@mui/material';
import { keyframes } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { servicesData } from '../data/services';

// ─── Constants ───────────────────────────────────────────────────────────────
const INTERVAL_MS     = 5200; // ms between auto-advances (also progress-bar fill time)
const SLIDE_MS        = 550;  // ms for the card slide-in animation + side-card transition
const SWIPE_THRESHOLD = 50;   // px delta required to commit a swipe

// ─── Keyframes ───────────────────────────────────────────────────────────────
const progressFill = keyframes`
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
`;

// Center card slides in from the right (when navigating forward)
const enterFromRight = keyframes`
  from { opacity: 0.2; transform: translateX(60%) translateY(-6px) scale(0.88); }
  to   { opacity: 1;   transform: translateX(0)   translateY(-6px) scale(1);    }
`;

// Center card slides in from the left (when navigating backward)
const enterFromLeft = keyframes`
  from { opacity: 0.2; transform: translateX(-60%) translateY(-6px) scale(0.88); }
  to   { opacity: 1;   transform: translateX(0)    translateY(-6px) scale(1);    }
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
        width: { xs: '100%', md: isCenter ? 440 : 400 },
        maxWidth: { xs: 520, md: 'unset' },
        borderRadius: 4,
        overflow: 'hidden',
        position: 'relative',
        background: isCenter ? 'rgba(20,66,74,0.78)' : 'rgba(20,25,40,0.55)',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: isCenter ? '0 34px 120px rgba(0,0,0,0.55)' : '0 18px 70px rgba(0,0,0,0.35)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        cursor: isSide ? 'default' : 'pointer',
        transition: 'box-shadow 500ms ease, background 500ms ease',
        userSelect: 'none',
      }}
    >
      <Box aria-hidden="true" sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(700px 320px at 20% 10%, ${service.accent.from}, transparent 60%),
          radial-gradient(700px 320px at 85% 30%, ${service.accent.to}, transparent 58%),
          linear-gradient(180deg, rgba(255,255,255,0.06), rgba(0,0,0,0.10))
        `,
        opacity: isCenter ? 0.75 : 0.35,
        transition: 'opacity 500ms ease',
      }} />

      <Box sx={{ position: 'relative', p: { xs: 2.2, md: 2.6 } }}>
        <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.78)', fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', display: 'block', mb: 1.25 }}>
          {service.badge ?? 'Service'}
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 860, letterSpacing: '-0.02em', lineHeight: 1.15, mb: 1.6, maxWidth: 360 }}>
          {service.title}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.95, mb: 2.25 }}>
          {(service.bullets ?? []).slice(0, 4).map((b) => (
            <Box key={b} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
              <Box sx={{ mt: 0.25, color: 'primary.main', display: 'flex' }}><CheckCircleIcon fontSize="small" /></Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.5 }}>{b}</Typography>
            </Box>
          ))}
        </Box>
        <Button variant="contained" onClick={openBtn} sx={{
          borderRadius: 999, px: 2.6,
          backgroundColor: 'rgba(255,255,255,0.14)',
          border: '1px solid rgba(255,255,255,0.18)',
          color: 'rgba(255,255,255,0.92)',
          '&:hover': { backgroundColor: 'rgba(255,255,255,0.22)' },
        }}>
          Get Started
        </Button>
      </Box>

      <Box aria-hidden="true" sx={{ position: 'relative', height: 170, borderTop: '1px solid rgba(255,255,255,0.12)', background: 'rgba(0,0,0,0.22)', overflow: 'hidden' }}>
        <Box sx={{
          position: 'absolute', inset: 0, pointerEvents: 'none', opacity: isCenter ? 1 : 0.65,
          background: `radial-gradient(500px 220px at 20% 30%, rgba(255,255,255,0.10), transparent 60%), radial-gradient(500px 220px at 80% 60%, rgba(255,255,255,0.08), transparent 58%)`
        }} />
        <Box sx={{ position: 'absolute', left: 16, top: 16, width: 170, height: 110, borderRadius: 3, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1, p: 1.2 }}>
            {Array.from({ length: 9 }).map((_, i) => (
              <Box key={i} sx={{ height: 18, borderRadius: 1.2, backgroundColor: i % 3 === 0 ? 'rgba(101,216,196,0.40)' : 'rgba(255,255,255,0.10)' }} />
            ))}
          </Box>
        </Box>
        <Box sx={{ position: 'absolute', right: 16, bottom: 16, width: 210, height: 120, borderRadius: 3, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <Box sx={{ p: 1.4 }}>
            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
              {Array.from({ length: 4 }).map((_, i) => <Box key={i} sx={{ width: 20, height: 20, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)' }} />)}
            </Box>
            <Box sx={{ height: 68, borderRadius: 2, border: '1px solid rgba(255,255,255,0.10)', background: 'linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))', position: 'relative', overflow: 'hidden' }}>
              <Box sx={{ position: 'absolute', left: 10, right: 10, top: 18, height: 2, borderRadius: 999, background: `linear-gradient(90deg,${service.accent.from},${service.accent.to})` }} />
              <Box sx={{ position: 'absolute', left: 10, right: 10, top: 36, height: 2, borderRadius: 999, background: 'rgba(255,255,255,0.10)' }} />
            </Box>
          </Box>
        </Box>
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

  // navKey / navDir — trigger the imperative animation restart (no remount).
  const [navKey, setNavKey] = useState(0);
  const [navDir, setNavDir] = useState<1 | -1>(1);

  const activeIndexRef  = useRef(0);
  useEffect(() => { activeIndexRef.current = activeIndex; }, [activeIndex]);

  const dragStartX    = useRef<number | null>(null);
  const dragCurX      = useRef<number | null>(null);
  // Ref to the center card wrapper — used to restart its CSS animation
  // imperatively (avoids remount flicker).
  const centerWrapRef = useRef<HTMLDivElement>(null);

  // ── Navigation ───────────────────────────────────────────────────────────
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

  // ── Auto-advance ─────────────────────────────────────────────────────────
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

  // Restart the center card's enter animation imperatively whenever navKey
  // changes (button click, swipe, or auto-advance). The DOM node stays mounted
  // the whole time so there is zero flicker between slides.
  useEffect(() => {
    if (navKey === 0) return; // skip initial mount
    const el = centerWrapRef.current;
    if (!el) return;
    const name = navDir === 1 ? String(enterFromRight) : String(enterFromLeft);
    el.style.animation = 'none';
    void el.offsetHeight; // force browser reflow to reset the animation
    el.style.animation = `${name} ${SLIDE_MS}ms cubic-bezier(0.25,0.46,0.45,0.94) both`;
  }, [navKey, navDir]);

  // ── Pointer handlers ─────────────────────────────────────────────────────
  const onPointerDown = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (isInteractiveTarget(e)) return;
    // Suspend any running enter animation so drag follows pointer immediately.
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

  // ── Derived ──────────────────────────────────────────────────────────────
  const prevIdx = wrapIndex(activeIndex - 1, cardCount);
  const nextIdx = wrapIndex(activeIndex + 1, cardCount);

  // Side-card and mobile-track transition — same duration as the enter animation.
  const sideTx = isDragging
    ? 'none'
    : `transform ${SLIDE_MS}ms cubic-bezier(0.25,0.46,0.45,0.94), opacity ${SLIDE_MS}ms ease, filter ${SLIDE_MS}ms ease`;

  const navBtnSx = {
    position: 'absolute' as const, top: '50%', zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.45)',
    border: '1px solid rgba(255,255,255,0.18)',
    color: 'white',
    transition: 'background-color 200ms ease, transform 200ms ease',
    '&:hover': { backgroundColor: 'rgba(0,0,0,0.70)', transform: 'translateY(-50%) scale(1.12)' },
    '&:active': { transform: 'translateY(-50%) scale(0.93)' },
  };

  return (
    <Box sx={{
      py: { xs: 10, md: 14 },
      backgroundColor: 'background.default',
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""', position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(900px 520px at 14% 20%, rgba(33,150,243,0.10), transparent 62%),
          radial-gradient(720px 520px at 82% 20%, rgba(156,39,176,0.09), transparent 60%),
          radial-gradient(820px 560px at 50% 92%, rgba(101,216,196,0.06), transparent 60%)
        `,
      },
    }}>
      <Container maxWidth="lg" sx={{ position: 'relative' }}>

        {/* ── Header ── */}
        <Box sx={{ textAlign: 'left', mb: { xs: 6, md: 7 } }}>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
            OUR SERVICES
          </Typography>
          <Typography variant="h2" sx={{ mt: 1.5, fontWeight: 650, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
            Target your customers with the right messages
          </Typography>

          {cardCount > 1 && (
            <Box sx={{ mt: 2, height: 4, borderRadius: 999, overflow: 'hidden', backgroundColor: 'divider', maxWidth: { xs: 220, sm: 320 } }}>
              <Box
                key={progressKey}
                sx={{
                  height: '100%', width: '100%', transformOrigin: 'left',
                  background: 'linear-gradient(90deg,#1976d2,rgba(156,39,176,0.85))',
                  // animationPlayState freezes bar in-place on hover — does NOT reset it
                  animation: `${progressFill} ${INTERVAL_MS}ms linear both`,
                  animationPlayState: isPaused ? 'paused' : 'running',
                }}
              />
            </Box>
          )}
        </Box>

        {/* ── Carousel shell ── */}
        <Box
          sx={{
            position: 'relative', borderRadius: 5,
            border: '1px solid rgba(255,255,255,0.08)',
            background: 'linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))',
            overflow: 'hidden',
            boxShadow: '0 30px 110px rgba(0,0,0,0.55)',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Box aria-hidden="true" sx={{
            position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.55,
            background:
              'radial-gradient(900px 520px at 20% 30%,rgba(33,150,243,0.18),transparent 60%),' +
              'radial-gradient(900px 520px at 80% 55%,rgba(156,39,176,0.18),transparent 60%)',
          }} />

          {/* ── Stage ── */}
          <Box
            sx={{
              position: 'relative', height: { xs: 560, md: 560 },
              overflow: 'hidden', touchAction: 'pan-y',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >

            {/* ══ DESKTOP: 3-slot perspective + keyframe enter animation ══
                Three Box wrappers sit at fixed visual positions (left/center/right).
                Side cards use CSS transitions for subtle shifts during drag.
                Center card uses key={navKey} so it re-mounts on every navigation,
                which restarts the enter keyframe animation (from right or left
                depending on navDir). This gives the "card slides in" effect on
                both button clicks AND swipe gestures.                           */}
            {isMdUp && (
              <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

                {/* ── Previous card ── */}
                <Box sx={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transform: `translateX(calc(-44% + ${dragOffset * 0.25}px)) translateY(14px) rotateY(-10deg) scale(0.86)`,
                  opacity: 0.55, filter: 'blur(2px) saturate(0.9)',
                  pointerEvents: 'none',
                  transition: sideTx,
                  willChange: 'transform',
                }}>
                  <ServiceCard service={servicesData[prevIdx]} isCenter={false} isSide={true} onOpen={onOpenService} />
                </Box>

                {/* ── Center card — NO key prop, same DOM node always reused.
                    Animation restarted imperatively via centerWrapRef + useEffect.
                    This prevents the unmount→remount flicker on navigation.    */}
                <Box
                  ref={centerWrapRef}
                  sx={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    // Live drag offset overrides the CSS animation during drag.
                    transform: isDragging
                      ? `translateX(${dragOffset * 0.55}px) translateY(-6px) scale(1)`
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
                  transform: `translateX(calc(44% + ${dragOffset * 0.25}px)) translateY(14px) rotateY(10deg) scale(0.86)`,
                  opacity: 0.55, filter: 'blur(2px) saturate(0.9)',
                  pointerEvents: 'none',
                  transition: sideTx,
                  willChange: 'transform',
                }}>
                  <ServiceCard service={servicesData[nextIdx]} isCenter={false} isSide={true} onOpen={onOpenService} />
                </Box>
              </Box>
            )}

            {/* ══ MOBILE: full-width sliding track ══ */}
            {!isMdUp && (
              <Box sx={{
                display: 'flex', height: '100%',
                transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))`,
                transition: isDragging ? 'none' : `transform ${SLIDE_MS}ms cubic-bezier(0.25,0.46,0.45,0.94)`,
                willChange: 'transform',
              }}>
                {servicesData.map((service, i) => (
                  <Box key={service.key} sx={{ flex: '0 0 100%', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2.5, py: 4 }}>
                    <ServiceCard service={service} isCenter={i === activeIndex} isSide={false} onOpen={onOpenService} />
                  </Box>
                ))}
              </Box>
            )}

            {/* ── Prev / Next buttons ── */}
            {cardCount > 1 && (
              <>
                <IconButton aria-label="Previous service" onClick={prev}
                  sx={{ ...navBtnSx, left: 14, transform: 'translateY(-50%)' }}>
                  <ChevronLeftIcon />
                </IconButton>
                <IconButton aria-label="Next service" onClick={next}
                  sx={{ ...navBtnSx, right: 14, transform: 'translateY(-50%)' }}>
                  <ChevronRightIcon />
                </IconButton>
              </>
            )}

            {/* ── Dot indicators ── */}
            {cardCount > 1 && (
              <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 16, display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap', px: 2, zIndex: 10 }}>
                {servicesData.map((s, i) => (
                  <Box
                    key={s.key}
                    role="button" tabIndex={0}
                    aria-label={`Go to service ${i + 1}`}
                    aria-pressed={i === activeIndex}
                    onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') goTo(i, i > activeIndex ? 1 : -1); }}
                    sx={{
                      width: i === activeIndex ? 20 : 8, height: 8, borderRadius: 999,
                      backgroundColor: i === activeIndex ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.28)',
                      transition: 'width 300ms ease, background-color 300ms ease',
                      cursor: 'pointer', outline: 'none',
                      '&:focus-visible': { boxShadow: '0 0 0 3px rgba(101,216,196,0.40)' },
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default OurServices;