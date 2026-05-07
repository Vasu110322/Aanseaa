import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Card, CardContent, Container, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material';
import { keyframes } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { servicesData } from '../data/services';

const progressFill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const OurServices: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'));
  const pageSize = isMdUp ? 3 : isSmUp ? 2 : 1;

  const cardCount = servicesData.length;
  const gapPx = isMdUp ? theme.spacing(4) : theme.spacing(3);
  const gapPxNumber = useMemo(() => {
    const n = Number(String(gapPx).replace('px', '').trim());
    return Number.isFinite(n) ? n : 0;
  }, [gapPx]);

  // For an "infinite loop" feel: clone last N cards to the beginning and first N cards to the end.
  const cloneCount = Math.max(1, pageSize);

  const servicesExtended = useMemo(() => {
    if (cardCount <= 1) return servicesData;
    const leftClones = servicesData.slice(-cloneCount);
    const rightClones = servicesData.slice(0, cloneCount);
    return [...leftClones, ...servicesData, ...rightClones];
  }, [cardCount, cloneCount]);

  // internalIndex points inside servicesExtended
  const [internalIndex, setInternalIndex] = useState(cloneCount);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const stepPxRef = useRef<number>(1);
  const programmaticScrollRef = useRef(false);
  const suppressNextScrollRef = useRef(false);

  const cardWidth = useMemo(() => {
    // width = (100% - (pageSize-1)*gap) / pageSize
    const gapTotal = `${Math.max(0, pageSize - 1) * gapPxNumber}px`;
    return `calc((100% - ${gapTotal}) / ${pageSize})`;
  }, [pageSize, gapPxNumber]);

  // Measure step after first render (and when breakpoints change).
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const first = el.children.item(0) as HTMLElement | null;
    const second = el.children.item(1) as HTMLElement | null;
    if (first && second) {
      stepPxRef.current = Math.max(1, second.offsetLeft - first.offsetLeft);
    }
    // Jump to the first "real" item (after left clones).
    setInternalIndex(cloneCount);
    programmaticScrollRef.current = true;
    el.scrollTo({ left: stepPxRef.current * cloneCount, behavior: 'auto' });
    programmaticScrollRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cloneCount, pageSize]);

  const scrollToIndex = (idx: number, behavior: ScrollBehavior) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = stepPxRef.current || 1;
    el.scrollTo({ left: step * idx, behavior });
  };

  // Keep scroll position in sync with internalIndex.
  useEffect(() => {
    if (!scrollRef.current) return;
    if (suppressNextScrollRef.current) {
      suppressNextScrollRef.current = false;
      return;
    }

    scrollToIndex(internalIndex, 'smooth');
    programmaticScrollRef.current = true;

    const rightBoundary = cloneCount + cardCount; // first right clone
    const leftBoundary = cloneCount - 1; // last left clone

    // After animating into clones, jump (no animation) to the equivalent real position.
    if (internalIndex === rightBoundary) {
      const t = window.setTimeout(() => {
        programmaticScrollRef.current = true;
        suppressNextScrollRef.current = true;
        setInternalIndex(cloneCount);
        scrollToIndex(cloneCount, 'auto');
        programmaticScrollRef.current = false;
      }, 520);
      return () => window.clearTimeout(t);
    }

    if (internalIndex === leftBoundary) {
      const t = window.setTimeout(() => {
        programmaticScrollRef.current = true;
        suppressNextScrollRef.current = true;
        setInternalIndex(cloneCount + cardCount - 1);
        scrollToIndex(cloneCount + cardCount - 1, 'auto');
        programmaticScrollRef.current = false;
      }, 520);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 520);
    return () => window.clearTimeout(t);
  }, [internalIndex, cloneCount, cardCount]);

  // Auto-advance + loading/progress effect.
  useEffect(() => {
    if (cardCount <= pageSize || isPaused) return;
    const id = window.setInterval(() => {
      setProgressKey((k) => k + 1);
      setInternalIndex((idx) => idx + 1);
    }, 4500);
    return () => window.clearInterval(id);
  }, [cardCount, isPaused, pageSize]);

  const onOpenService = (serviceKey: string) => {
    navigate(`/services?service=${encodeURIComponent(serviceKey)}`);
  };

  return (
    <Box
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: 'background.default',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(900px 520px at 14% 20%, rgba(33,150,243,0.10), transparent 62%),
            radial-gradient(720px 520px at 82% 20%, rgba(156,39,176,0.09), transparent 60%),
            radial-gradient(820px 560px at 50% 92%, rgba(101,216,196,0.06), transparent 60%)
          `,
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box sx={{ textAlign: 'left', mb: { xs: 6, md: 7 } }}>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
            OUR SERVICES
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mt: 1.5,
              fontWeight: 650,
              letterSpacing: '-0.02em',
              lineHeight: 1.25,
            }}
          >
            Target your customers with the right messages
          </Typography>

          {/* Loading/progress indicator for the auto-advance */}
          {cardCount > pageSize && (
            <Box
              sx={{
                mt: 2,
                height: 4,
                borderRadius: 999,
                overflow: 'hidden',
                backgroundColor: 'divider',
                maxWidth: { xs: 220, sm: 320 },
              }}
            >
              <Box
                key={progressKey}
                sx={{
                  height: '100%',
                  width: '100%',
                  transformOrigin: 'left',
                  background: 'linear-gradient(90deg, primary.main, rgba(156,39,176,0.85))',
                  animation: isPaused ? 'none' : `${progressFill} 4500ms linear both`,
                  animationPlayState: isPaused ? 'paused' : 'running',
                }}
              />
            </Box>
          )}
        </Box>

        <Box
          sx={{
            position: 'relative',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Prev / Next buttons */}
          {cardCount > pageSize && (
            <>
              <IconButton
                aria-label="Previous services"
                onClick={() => {
                  setProgressKey((k) => k + 1);
                  setInternalIndex((idx) => idx - 1);
                }}
                sx={{
                  position: 'absolute',
                  left: -10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 2,
                  backgroundColor: 'rgba(0,0,0,0.35)',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': { backgroundColor: 'rgba(0,0,0,0.55)' },
                }}
              >
                <ChevronLeftIcon />
              </IconButton>
              <IconButton
                aria-label="Next services"
                onClick={() => {
                  setProgressKey((k) => k + 1);
                  setInternalIndex((idx) => idx + 1);
                }}
                sx={{
                  position: 'absolute',
                  right: -10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 2,
                  backgroundColor: 'rgba(0,0,0,0.35)',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': { backgroundColor: 'rgba(0,0,0,0.55)' },
                }}
              >
                <ChevronRightIcon />
              </IconButton>
            </>
          )}

          {/* Carousel track (scrollable, scrollbar visually hidden) */}
          <Box
            ref={scrollRef}
            onScroll={() => {
              // Debounced so we only react after the user finishes dragging/scrolling.
              const el = scrollRef.current;
              if (!el) return;
              if (programmaticScrollRef.current) return;

              const step = stepPxRef.current || 1;
              const nearest = Math.round(el.scrollLeft / step);
              const maxIdx = Math.max(0, servicesExtended.length - 1);
              const clamped = Math.min(maxIdx, Math.max(0, nearest));

              suppressNextScrollRef.current = true;
              setInternalIndex(clamped);
            }}
            sx={{
              overflowX: 'auto',
              display: 'flex',
              scrollBehavior: 'smooth',
              gap: gapPx,
              paddingBottom: 1,
              scrollbarWidth: 'none', // Firefox
              msOverflowStyle: 'none', // IE/Edge
              '&::-webkit-scrollbar': { display: 'none' }, // WebKit
            }}
          >
            {servicesExtended.map((service, idx) => (
              <Box
                key={`${service.key}-${idx}`}
                sx={{
                  flex: '0 0 auto',
                  width: cardWidth,
                }}
              >
                <Card
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenService(service.key)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onOpenService(service.key);
                  }}
                  sx={{
                    height: '100%',
                    borderRadius: 4,
                    cursor: 'pointer',
                    overflow: 'hidden',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 22px 50px rgba(0,0,0,0.35)',
                      borderColor: 'rgba(255,255,255,0.18)',
                    },
                    outline: 'none',
                    '&:focus-visible': {
                      boxShadow: '0 0 0 3px rgba(101,216,196,0.35)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      height: 150,
                      background: `
                        radial-gradient(420px 200px at 20% 30%, ${service.accent.from}, transparent 60%),
                        radial-gradient(420px 200px at 80% 70%, ${service.accent.to}, transparent 55%),
                        linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))
                      `,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(0,0,0,0.00), rgba(0,0,0,0.35))',
                        pointerEvents: 'none',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        left: 24,
                        bottom: 24,
                        width: 56,
                        height: 2,
                        borderRadius: 999,
                        background: `linear-gradient(90deg, ${service.accent.from}, ${service.accent.to})`,
                        opacity: 0.9,
                      }}
                    />
                  </Box>

                  <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{ fontWeight: 760, letterSpacing: '-0.01em', mb: 1.25, minHeight: 34 }}
                    >
                      {service.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.7,
                        mb: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {service.description}
                    </Typography>

                    <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 750, letterSpacing: 0.2 }}>
                      Read More
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default OurServices;

