import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Container,
  useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { eyebrowSx, revealUp, premiumGlassCardSx } from '../../design';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import AgentGuard1 from '../../assets/AgentGuard1.webp';
import AgentGuard2 from '../../assets/AgentGuard2.webp';
import AgentGuard3 from '../../assets/AgentGuard3.webp';
import ShiftLeftImg from '../../assets/ShiftLeft.webp';
import LangOrcImg from '../../assets/Langorc.webp';

// Inline SVG wordmark component to handle adaptive coloring
interface ActaCladWordmarkProps {
  isDark: boolean;
  height: { xs: number; sm: number; md: number };
}

const ActaCladWordmark: React.FC<ActaCladWordmarkProps> = ({ isDark, height }) => {
  const actaColor = isDark ? '#ffffff' : '#0c0c0b';
  const cladColor = '#c79c53';
  return (
    <Box
      component="svg"
      id="Layer_1"
      data-name="Layer 1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 515 701 120"
      sx={{
        height: height,
        width: 'auto',
        display: 'block',
      }}
    >
      <g>
        {/* ACTA paths & dots */}
        <path
          fill={actaColor}
          d="M15.6,625.44c-.6,1.27-1.2,2.1-1.8,2.5-.6.4-1.5.6-2.7.6H2.2c-1.47,0-2.2-.47-2.2-1.4,0-.33.17-.9.5-1.7l31.1-63.5c.93-2,1.7-3.33,2.3-4,.6-.67,1.27-1,2-1s1.37.33,1.9,1c.53.67,1.3,2,2.3,4l31.3,63.5c.33.8.5,1.37.5,1.7,0,.93-.73,1.4-2.2,1.4h-9.5c-1.13,0-2-.2-2.6-.6-.6-.4-1.2-1.23-1.8-2.5l-20.2-42.6-20,42.6Z"
        />
        <path
          fill={actaColor}
          d="M145.6,610.24c.73-.6,1.37-.9,1.9-.9s1.07.37,1.6,1.1l4.4,6.3c.4.6.6,1.1.6,1.5,0,.33-.1.67-.3,1-.2.33-.53.7-1,1.1-3.6,3-7.63,5.32-12.1,6.95-4.47,1.63-9.13,2.45-14,2.45-6.8,0-12.98-1.55-18.55-4.65-5.57-3.1-9.95-7.38-13.15-12.85-3.2-5.47-4.8-11.6-4.8-18.4s1.62-13.17,4.85-18.7c3.23-5.53,7.67-9.88,13.3-13.05,5.63-3.17,11.98-4.75,19.05-4.75,4.87,0,9.47.83,13.8,2.5,4.33,1.67,8.27,3.93,11.8,6.8.33.33.6.65.8.95.2.3.3.58.3.85,0,.47-.23,1.03-.7,1.7l-4.4,6.2c-.6.8-1.2,1.2-1.8,1.2-.47,0-1.07-.27-1.8-.8-2.67-2-5.53-3.57-8.6-4.7-3.07-1.13-6.27-1.7-9.6-1.7-4.2,0-8.02.98-11.45,2.95-3.43,1.97-6.13,4.72-8.1,8.25-1.97,3.53-2.95,7.57-2.95,12.1s.98,8.35,2.95,11.85c1.97,3.5,4.65,6.25,8.05,8.25s7.23,3,11.5,3c6.87,0,13-2.17,18.4-6.5Z"
        />
        <path
          fill={actaColor}
          d="M232.55,570.99c-.37.37-.98.55-1.85.55h-17.2c-.47,0-.8.1-1,.3-.2.2-.3.53-.3,1v53.3c0,.87-.2,1.48-.6,1.85-.4.37-1.03.55-1.9.55h-9.1c-.87,0-1.48-.18-1.85-.55-.37-.37-.55-.98-.55-1.85v-53.3c0-.47-.12-.8-.35-1-.23-.2-.58-.3-1.05-.3h-17.2c-.87,0-1.48-.18-1.85-.55-.37-.37-.55-.98-.55-1.85v-8.2c0-.87.18-1.48.55-1.85.37-.37.98-.55,1.85-.55h51.1c.87,0,1.48.18,1.85.55.37.37.55.98.55,1.85v8.2c0,.87-.18,1.48-.55,1.85Z"
        />
        <path
          fill={actaColor}
          d="M261.4,625.44c-.6,1.27-1.2,2.1-1.8,2.5-.6.4-1.5.6-2.7.6h-8.9c-1.47,0-2.2-.47-2.2-1.4,0-.33.17-.9.5-1.7l31.1-63.5c.93-2,1.7-3.33,2.3-4,.6-.67,1.27-1,2-1s1.37.33,1.9,1c.53.67,1.3,2,2.3,4l31.3,63.5c.33.8.5,1.37.5,1.7,0,.93-.73,1.4-2.2,1.4h-9.5c-1.13,0-2-.2-2.6-.6-.6-.4-1.2-1.23-1.8-2.5l-20.2-42.6-20,42.6Z"
        />
        <circle fill={actaColor} cx="33.97" cy="614.89" r="6" />
        <circle fill={actaColor} cx="281.76" cy="614.89" r="6" />

        {/* CLAD paths & dots */}
        <path
          fill={cladColor}
          d="M437.4,610.24c.73-.6,1.37-.9,1.9-.9s1.07.37,1.6,1.1l4.4,6.3c.4.6.6,1.1.6,1.5,0,.33-.1.67-.3,1-.2.33-.53.7-1,1.1-3.6,3-7.63,5.32-12.1,6.95-4.47,1.63-9.13,2.45-14,2.45-6.8,0-12.98-1.55-18.55-4.65-5.57-3.1-9.95-7.38-13.15-12.85-3.2-5.47-4.8-11.6-4.8-18.4s1.62-13.17,4.85-18.7c3.23-5.53,7.67-9.88,13.3-13.05,5.63-3.17,11.98-4.75,19.05-4.75,4.87,0,9.47.83,13.8,2.5,4.33,1.67,8.27,3.93,11.8,6.8.33.33.6.65.8.95s.3.58.3.85c0,.47-.23,1.03-.7,1.7l-4.4,6.2c-.6.8-1.2,1.2-1.8,1.2-.47,0-1.07-.27-1.8-.8-2.67-2-5.53-3.57-8.6-4.7-3.07-1.13-6.27-1.7-9.6-1.7-4.2,0-8.02.98-11.45,2.95-3.43,1.97-6.13,4.72-8.1,8.25-1.97,3.53-2.95,7.57-2.95,12.1s.98,8.35,2.95,11.85c1.97,3.5,4.65,6.25,8.05,8.25,3.4,2,7.23,3,11.5,3,6.87,0,13-2.17,18.4-6.5Z"
        />
        <path
          fill={cladColor}
          d="M487.4,615.24c.2.2.53.3,1,.3h27.5c.87,0,1.48.18,1.85.55.37.37.55.98.55,1.85v8.2c0,.87-.18,1.48-.55,1.85-.37.37-.98.55-1.85.55h-40.4c-.87,0-1.48-.18-1.85-.55-.37-.37-.55-.98-.55-1.85v-65.2c0-.87.18-1.48.55-1.85s.98-.55,1.85-.55h9.1c.87,0,1.5.18,1.9.55.4.37.6.98.6,1.85v53.3c0,.47.1.8.3,1Z"
        />
        <path
          fill={cladColor}
          d="M557.1,625.44c-.6,1.27-1.2,2.1-1.8,2.5-.6.4-1.5.6-2.7.6h-8.9c-1.47,0-2.2-.47-2.2-1.4,0-.33.17-.9.5-1.7l31.1-63.5c.93-2,1.7-3.33,2.3-4,.6-.67,1.27-1,2-1s1.37.33,1.9,1c.53.67,1.3,2,2.3,4l31.3,63.5c.33.8.5,1.37.5,1.7,0,.93-.73,1.4-2.2,1.4h-9.5c-1.13,0-2-.2-2.6-.6-.6-.4-1.2-1.23-1.8-2.5l-20.2-42.6-20,42.6Z"
        />
        <path
          fill={cladColor}
          d="M638.25,559.09c.37-.37.98-.55,1.85-.55h22.9c7.87,0,14.67,1.4,20.4,4.2,5.73,2.8,10.1,6.78,13.1,11.95,3,5.17,4.5,11.18,4.5,18.05,0,7.27-1.57,13.58-4.7,18.95-3.13,5.37-7.68,9.52-13.65,12.45-5.97,2.93-13.05,4.4-21.25,4.4h-21.3c-.87,0-1.48-.18-1.85-.55-.37-.37-.55-.98-.55-1.85v-65.2c0-.87.18-1.48.55-1.85ZM652,571.84c-.2.2-.3.53-.3,1v41.4c0,.47.1.8.3,1,.2.2.53.3,1,.3h8.4c5.33,0,9.88-.9,13.65-2.7,3.77-1.8,6.62-4.37,8.55-7.7,1.93-3.33,2.9-7.3,2.9-11.9s-.97-8.23-2.9-11.5c-1.93-3.27-4.75-5.78-8.45-7.55-3.7-1.77-8.15-2.65-13.35-2.65h-8.8c-.47,0-.8.1-1,.3Z"
        />
        <circle fill={cladColor} cx="577.93" cy="614.89" r="6" />
      </g>
    </Box>
  );
};

interface ImageScrollerProps {
  images: string[];
  isDark: boolean;
}

const ImageScroller: React.FC<ImageScrollerProps> = ({ images, isDark }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [isResetting, setIsResetting] = useState(false);

  // **Double-ended Seamless Swiping Loop**: Appended a clone of Slide 3 to the beginning and a clone of Slide 1 to the end of the slide array (`[Slide 3, Slide 1, Slide 2, Slide 3, Slide 1]`). Configured a scroll listener that instantly resets the scroll position silently when swiping past the boundaries (jumping from index 0 -> index 3, and index 4 -> index 1), enabling continuous infinite manual swiping in both directions.
  const extendedImages = images.length > 1
    ? [images[images.length - 1], ...images, images[0]]
    : images;

  // Initialize scroll position to index 1 (actual first image) once clientWidth is known
  useEffect(() => {
    const timer = setTimeout(() => {
      if (scrollRef.current && images.length > 1) {
        scrollRef.current.scrollLeft = scrollRef.current.clientWidth;
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [images.length]);

  const handleScroll = () => {
    if (!scrollRef.current || isResetting || images.length <= 1) return;

    const { scrollLeft, clientWidth } = scrollRef.current;
    if (clientWidth > 0) {
      const rawIndex = scrollLeft / clientWidth;
      const index = Math.round(rawIndex);

      // Handle loop reset at boundaries:
      // Case A: Swiped left past first slide and reached the cloned last image at index 0
      if (Math.abs(rawIndex) < 0.01) {
        setIsResetting(true);
        scrollRef.current.scrollLeft = images.length * clientWidth; // Jump to index 3 (actual last image)
        setActiveIndex(images.length - 1);
        requestAnimationFrame(() => {
          setIsResetting(false);
        });
        return;
      }

      // Case B: Swiped right past last slide and reached the cloned first image at index images.length + 1 (i.e. index 4)
      if (Math.abs(rawIndex - (images.length + 1)) < 0.01) {
        setIsResetting(true);
        scrollRef.current.scrollLeft = clientWidth; // Jump to index 1 (actual first image)
        setActiveIndex(0);
        requestAnimationFrame(() => {
          setIsResetting(false);
        });
        return;
      }

      // Map raw index (1 to images.length) to active index (0 to images.length - 1)
      const mappedIndex = index - 1;
      if (mappedIndex !== activeIndex && mappedIndex >= 0 && mappedIndex < images.length) {
        setActiveIndex(mappedIndex);
      }
    }
  };

  const scrollTo = (index: number) => {
    if (scrollRef.current && !isResetting) {
      const clientWidth = scrollRef.current.clientWidth;
      scrollRef.current.scrollTo({
        left: (index + 1) * clientWidth,
        behavior: 'smooth',
      });
      setActiveIndex(index % images.length);
    }
  };

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          overflow: 'hidden',
        }}
      >
        <ShowcaseImageWrapper
          baseColor={isDark ? '#3D3321' : '#EADBB9'}
          accentColor={isDark ? '#7ae8d6ff' : '#57b9abff'}
          isDark={isDark}
        >
          {/* Horizontal Scroll Snap Container */}
          <Box
            ref={scrollRef}
            onScroll={handleScroll}
            sx={{
              display: 'flex',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              msOverflowStyle: 'none',
              scrollbarWidth: 'none',
              width: '100%',
              '&::-webkit-scrollbar': {
                display: 'none',
              },
            }}
          >
            {extendedImages.map((img, index) => (
              <Box
                key={index}
                sx={{
                  flex: '0 0 100%',
                  scrollSnapAlign: 'start',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <Box
                  component="img"
                  src={img}
                  alt={`AgentGuard Dashboard Mockup Slide ${index}`}
                  loading="lazy"
                  sx={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    userSelect: 'none',
                  }}
                />
              </Box>
            ))}
          </Box>
        </ShowcaseImageWrapper>
      </Box>

      {/* Bottom Dot Indicators - Placed outside the card mockup */}
      {images.length > 1 && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            mt: 2.5,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              gap: 1.1,
              zIndex: 2,
              backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.4)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              py: 0.75,
              px: 1.5,
              borderRadius: '999px',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.03)'}`,
            }}
          >
            {images.map((_, index) => (
              <Box
                key={index}
                onClick={() => scrollTo(index)}
                sx={{
                  width: activeIndex === index ? 16 : 6,
                  height: 6,
                  borderRadius: '999px',
                  backgroundColor: activeIndex === index
                    ? '#c79c53' // ActaClad Gold Color
                    : (isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)'),
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
            ))}
          </Box>
        </Box>
      )}
    </>
  );
};

interface PremiumExploreButtonProps {
  href: string;
  label: string;
  color?: string;
}

const PremiumExploreButton: React.FC<PremiumExploreButtonProps> = ({
  href,
  label,
  color = '#c79c53',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Box
      component={motion.a}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.2,
        px: 3,
        py: 1.2,
        borderRadius: '30px',
        border: '1.5px solid',
        borderColor: color,
        color: color,
        backgroundColor: 'transparent',
        textDecoration: 'none',
        cursor: 'pointer',
        fontWeight: 700,
        fontSize: '0.9rem',
        letterSpacing: '0.03em',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        '&:hover': {
          backgroundColor: color,
          color: '#ffffff',
          boxShadow: `0 8px 24px ${color}25`,
        },
      }}
    >
      <span>{label}</span>
      <ArrowForwardIcon
        sx={{
          fontSize: '1.1rem',
          transform: isHovered ? 'translateX(3px)' : 'none',
          transition: 'transform 0.2s ease',
        }}
      />
    </Box>
  );
};

interface ShowcaseImageWrapperProps {
  children: React.ReactNode;
  baseColor: string;
  accentColor: string;
  isDark: boolean;
}

const ShowcaseImageWrapper: React.FC<ShowcaseImageWrapperProps> = ({
  children,
  baseColor,
  accentColor,
  isDark,
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: { xs: 2, sm: 3, md: 4 },
        // Glassmorphic background with shifting highlight animation
        background: isDark
          ? `linear-gradient(135deg, ${alpha(baseColor, 0.45)} 0%, ${alpha(baseColor, 0.3)} 50%, ${alpha(baseColor, 0.55)} 100%)`
          : `linear-gradient(135deg, ${alpha(baseColor, 0.2)} 0%, ${alpha(baseColor, 0.12)} 50%, ${alpha(baseColor, 0.28)} 100%)`,
        backgroundSize: '200% 200%',
        animation: 'glassShimmer 12s infinite alternate ease-in-out',
        '@keyframes glassShimmer': {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        borderRadius: '16px',
        overflow: 'hidden',
        border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.35)'}`,
        boxShadow: isDark
          ? '0 20px 40px -10px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255, 255, 255, 0.08)'
          : '0 20px 40px -10px rgba(0, 0, 0, 0.04), inset 0 1px 1px rgba(255, 255, 255, 0.6)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Dynamic Animated Glowing Bubbles inside the background card */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {/* Glow Bubble 1 */}
        <Box
          sx={{
            position: 'absolute',
            top: '-30%',
            right: '-10%',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: isDark
              ? 'radial-gradient(circle, rgba(199, 156, 83, 0.35) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(199, 156, 83, 0.22) 0%, transparent 70%)',
            filter: 'blur(30px)',
            animation: 'showcaseFloat1 18s infinite alternate ease-in-out',
            '@keyframes showcaseFloat1': {
              '0%': { transform: 'translate(0px, 0px) scale(1)' },
              '100%': { transform: 'translate(-40px, 30px) scale(1.15)' },
            }
          }}
        />

        {/* Glow Bubble 2 */}
        <Box
          sx={{
            position: 'absolute',
            bottom: '-20%',
            left: '20%',
            width: '160px',
            height: '160px',
            borderRadius: '50%',
            background: isDark
              ? 'radial-gradient(circle, rgba(0, 124, 196, 0.24) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(6, 182, 212, 0.14) 0%, transparent 70%)',
            filter: 'blur(25px)',
            animation: 'showcaseFloat2 22s infinite alternate ease-in-out',
            '@keyframes showcaseFloat2': {
              '0%': { transform: 'translate(0px, 0px) scale(1)' },
              '100%': { transform: 'translate(30px, -20px) scale(0.9)' },
            }
          }}
        />

        {/* Noise overlay for glass texture */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: isDark ? 0.02 : 0.015,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: '128px 128px',
          }}
        />
      </Box>

      {/* Tilted Shape at the bottom left */}
      <Box
        sx={{
          position: 'absolute',
          bottom: '-25%',
          left: '-25%',
          width: '55%',
          height: '55%',
          backgroundColor: accentColor,
          transform: 'rotate(-12deg)',
          transformOrigin: 'bottom left',
          zIndex: 0,
        }}
      />

      {/* Decorative semi-transparent circle at top left */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          zIndex: 0,
        }}
      />

      {/* Decorative semi-transparent circle at middle right */}
      <Box
        sx={{
          position: 'absolute',
          top: '45%',
          right: '5%',
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          zIndex: 0,
        }}
      />

      {/* Centered Image with border and shadow */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: isDark
            ? '0 16px 36px rgba(0, 0, 0, 0.6)'
            : '0 16px 36px rgba(0, 0, 0, 0.25)',
          border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'}`,
          display: 'flex',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

interface ProductBackgroundSvgProps {
  productName: string;
  color: string;
}

const ProductBackgroundSvg: React.FC<ProductBackgroundSvgProps> = ({ productName, color }) => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const opacity = isLight ? 0.04 : 0.09;

  const svgStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '-25px',
    left: '-20px',
    width: '180px',
    height: '180px',
    opacity: opacity,
    pointerEvents: 'none',
    transform: 'rotate(-5deg)',
    color: color,
    zIndex: 0,
    transition: 'all 0.35s ease',
  };

  if (productName === 'ShiftLeft') {
    return (
      <svg className="bg-dec-product-svg" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
        <rect x="15" y="15" width="90" height="90" rx="10" strokeDasharray="3 3" />
        <path d="M 25 70 C 45 40, 75 90, 95 60" strokeWidth="1.8" />
        <circle cx="25" cy="70" r="4" fill="currentColor" />
        <circle cx="95" cy="60" r="4" fill="currentColor" />
        <path d="M 60 25 L 62 35 L 72 37 L 62 39 L 60 49 L 58 39 L 48 37 L 58 35 Z" fill="currentColor" opacity="0.8" />
        <line x1="20" y1="20" x2="100" y2="20" strokeWidth="0.8" opacity="0.3" />
        <line x1="20" y1="100" x2="100" y2="100" strokeWidth="0.8" opacity="0.3" />
        <line x1="20" y1="20" x2="20" y2="100" strokeWidth="0.8" opacity="0.3" />
        <line x1="100" y1="20" x2="100" y2="100" strokeWidth="0.8" opacity="0.3" />
      </svg>
    );
  }

  if (productName === 'LangOrch') {
    return (
      <svg className="bg-dec-product-svg" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
        <circle cx="60" cy="30" r="8" strokeWidth="1.5" />
        <circle cx="35" cy="75" r="8" strokeWidth="1.5" />
        <circle cx="85" cy="75" r="8" strokeWidth="1.5" />
        <path d="M 54 36 L 41 69" strokeWidth="1.5" strokeDasharray="2 2" />
        <path d="M 66 36 L 79 69" strokeWidth="1.5" strokeDasharray="2 2" />
        <path d="M 43 75 L 77 75" strokeWidth="1.5" />
        <path d="M 60 10 A 50 50 0 0 1 110 60 A 50 50 0 0 1 60 110 A 50 50 0 0 1 10 60" strokeWidth="0.8" opacity="0.4" />
        <circle cx="60" cy="110" r="3" fill="currentColor" />
        <circle cx="10" cy="60" r="3" fill="currentColor" />
        <circle cx="110" cy="60" r="3" fill="currentColor" />
      </svg>
    );
  }

  return null;
};

const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Modern UI Colors aligned with the global theme
  const modeColors = {
    primary: theme.palette.primary.main,
    secondary: theme.palette.primary.dark || '#0063A6',
    accent: '#2693D4',
    background: theme.palette.background.default,
    card: theme.palette.background.paper,
    text: theme.palette.text.primary,
    border: theme.palette.divider,
    textMuted: theme.palette.text.secondary,
    glow: isDark ? 'rgba(0, 124, 196, 0.15)' : 'rgba(0, 124, 196, 0.04)',
  };



  // Bottom Product Suite Cards
  const productCards = [
    {
      name: 'ShiftLeft',
      category: 'AI Quality & Productivity',
      description: 'ShiftLeft enables business teams to rapidly create and deploy AI agents through intuitive visual workflows.',
      icon: AutoAwesomeOutlinedIcon,
      color: '#EA580C',
      hoverColor: '#FF7C33', // Bright Orange
      glow: 'rgba(234, 88, 12, 0.15)',
      link: 'https://agentgaurd-a0acc6egbhced0dc.centralindia-01.azurewebsites.net/auth/sign-in',
    },
    {
      name: 'LangOrch',
      category: 'AI Orchestration',
      description: 'Build and orchestrate intelligent AI workflows across enterprise systems.',
      icon: AccountTreeOutlinedIcon,
      color: '#9C6644',
      hoverColor: '#B6825F', // Bright Tan/Wood
      glow: 'rgba(156, 102, 68, 0.15)',
      link: 'https://agentgaurd-a0acc6egbhced0dc.centralindia-01.azurewebsites.net/auth/sign-in',
    },
  ];

  return (
    <Box
      id="actaclad-showcase"
      sx={{
        pt: { xs: 6, md: 9 },
        pb: { xs: 4, md: 5 },
        backgroundColor: 'transparent',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background-color 0.4s ease',
      }}
    >


      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>

        {/* Two-Column Hero Showcase */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '4.2fr 5.8fr' },
            gap: { xs: 6, lg: 8 },
            alignItems: 'center',
            mb: { xs: 6, md: 8 },
          }}
        >

          {/* Left Column (40%) */}
          <Box
            component={motion.div}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Section Header */}
            <Box sx={{ mb: { xs: 3, md: 4 }, textAlign: 'left', maxWidth: 860 }}>
              <Typography
                component="span"
                sx={eyebrowSx}
              >
                PART OF THE AANSEAA ECOSYSTEM
              </Typography>

              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  mb: 0,
                  mt: 1,
                }}
              >
                <ActaCladWordmark
                  isDark={isDark}
                  height={{ xs: 24, sm: 30, md: 36 }}
                />
              </Box>
            </Box>

            <Typography
              variant="body1"
              sx={{
                color: modeColors.textMuted,
                lineHeight: 1.7,
                mb: 3,
                fontSize: '1.02rem',
              }}
            >
              ActaClad, an Aanseaa Group company, empowers enterprises with <Box component="span" sx={{ fontWeight: 700, color: modeColors.primary }}>AgentGuard</Box>, a unified platform for securing, monitoring, and governing Agentic AI. Built on four core pillars—<Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Observability</Box>, <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Evaluation</Box>, <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Security</Box>, and <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Governance</Box>—it enables organizations to deploy production-ready AI agents with confidence.
            </Typography>

            {/* CTA Buttons & Trust Text */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
              <PremiumExploreButton
                href="https://actaclad.com/"
                label="Actaclad"
              />
              <Typography
                variant="caption"
                sx={{
                  color: modeColors.textMuted,
                  fontSize: '0.82rem',
                  fontStyle: 'italic',
                }}
              >
                Trusted by enterprises building Agentic AI.
              </Typography>
            </Box>
          </Box>

          {/* Right Column (58%) - AgentGuard Mockup Image Carousel */}
          {/* Right Column (58%) - AgentGuard Mockup Image Carousel */}
          <Box
            component={motion.div}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            sx={{
              width: '100%',
              maxWidth: 780,
              ml: { md: 'auto' },
              position: 'relative', // Position context for background glow
              '@keyframes floatBlob1': {
                '0%': { transform: 'translate(0px, 0px) scale(1)' },
                '100%': { transform: 'translate(40px, 30px) scale(1.15)' },
              },
              '@keyframes floatBlob2': {
                '0%': { transform: 'translate(0px, 0px) scale(1)' },
                '100%': { transform: 'translate(-30px, -40px) scale(1.1)' },
              },
            }}
          >
            {/* Background glowing blobs behind the glass card */}
            <Box
              sx={{
                position: 'absolute',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: isDark
                  ? 'radial-gradient(circle, rgba(0, 124, 196, 0.16) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(0, 124, 196, 0.08) 0%, transparent 70%)',
                top: '-40px',
                left: '-40px',
                zIndex: 0,
                pointerEvents: 'none',
                animation: 'floatBlob1 12s infinite alternate ease-in-out',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: isDark
                  ? 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(168, 85, 247, 0.06) 0%, transparent 70%)',
                bottom: '-50px',
                right: '-40px',
                zIndex: 0,
                pointerEvents: 'none',
                animation: 'floatBlob2 15s infinite alternate ease-in-out',
              }}
            />

            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <ImageScroller
                images={[AgentGuard1, AgentGuard2, AgentGuard3]}
                isDark={isDark}
              />
            </Box>
          </Box>
        </Box>

        {/* Bottom Section - Our Product Suite */}
        <Box sx={{ borderTop: `1px solid ${modeColors.border}`, pt: { xs: 5, md: 6 } }}>
          <Box sx={{ mb: 6, textAlign: 'left' }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1.08,
                pb: 0.5,
                fontSize: { xs: '1.5rem', sm: '1.85rem', md: '2.25rem', lg: '2.5rem' },
                color: 'text.primary',
              }}
            >
              Our{' '}
              <Box
                component="span"
                sx={{
                  display: 'inline',
                  background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)' : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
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
                Product Suite
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: modeColors.textMuted,
                lineHeight: 1.7,
                fontSize: '1.02rem',
                mt: 1.8,
              }}
            >
              Build intelligent Agentic AI faster with{' '}
              <Box
                component="span"
                sx={{
                  color: modeColors.primary,
                  fontWeight: 700,
                }}
              >
                ShiftLeft
              </Box>{' '}
              and{' '}
              <Box
                component="span"
                sx={{
                  color: modeColors.primary,
                  fontWeight: 700,
                }}
              >
                LangOrch
              </Box>
              , Aanseaa's powerful no-code AI platforms.
            </Typography>
          </Box>

          {/* Tabs Navigation Bar */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: { xs: 1.5, sm: 2.5 },
              mb: 6,
              flexWrap: 'wrap',
            }}
          >
            {productCards.map((prod, idx) => {
              const isActive = activeTab === idx;
              const CardIcon = prod.icon;
              return (
                <Box
                  key={prod.name}
                  component="button"
                  onClick={() => setActiveTab(idx)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.2,
                    px: { xs: 2.5, sm: 3.5 },
                    py: 1.25,
                    borderRadius: '999px',
                    border: '1px solid',
                    borderColor: isActive
                      ? prod.color
                      : isDark
                        ? 'rgba(255, 255, 255, 0.08)'
                        : 'rgba(0, 0, 0, 0.08)',
                    backgroundColor: isActive
                      ? `${prod.color}10`
                      : isDark
                        ? '#111827'
                        : '#FFFFFF',
                    color: isActive ? prod.color : 'text.secondary',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: { xs: '0.82rem', sm: '0.88rem' },
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: isActive
                      ? `0 4px 12px ${prod.color}15`
                      : 'none',
                    '&:hover': {
                      borderColor: isActive ? prod.color : isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <CardIcon sx={{ fontSize: { xs: '1.05rem', sm: '1.2rem' } }} />
                  {prod.name}
                </Box>
              );
            })}
          </Box>

          {/* Active Product Panel */}
          {productCards.map((prod, idx) => {
            if (activeTab !== idx) return null;

            // Map visual mockups
            const mockupImg = prod.name === 'ShiftLeft' ? ShiftLeftImg : LangOrcImg;

            // Map bullet features
            const features = prod.name === 'ShiftLeft'
              ? ['No-Code AI Agent Builder', 'Workflow Automation', 'Enterprise Integrations']
              : ['Multi-Agent Flow Orchestration', 'Enterprise API Integration', 'Intelligent Query Routing'];

            return (
              <Box
                key={prod.name}
                component={motion.div}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                sx={{
                  ...premiumGlassCardSx(theme),
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' },
                  gap: { xs: 4, md: 5 },
                  alignItems: 'center',
                  p: { xs: 3, sm: 4 },
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    borderColor: prod.color,
                    boxShadow: isDark
                      ? `0 30px 60px -15px ${prod.color}22, inset 0 1px 0 0 rgba(255, 255, 255, 0.12)`
                      : `0 30px 60px -15px ${prod.color}12, inset 0 1px 0 0 rgba(255, 255, 255, 0.6)`,
                    transform: 'translateY(-4px)',
                    '& .bg-dec-product-svg': {
                      transform: 'rotate(12deg) scale(1.06)',
                      opacity: isDark ? 0.22 : 0.14,
                    }
                  }
                }}
              >
                {/* Background Decorative SVG */}
                <ProductBackgroundSvg productName={prod.name} color={prod.color} />

                {/* Left Side: Mockup Image */}
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 1,
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <ShowcaseImageWrapper
                    baseColor={
                      prod.name === 'ShiftLeft'
                        ? (isDark ? '#4A2A15' : '#FFA07A')
                        : (isDark ? '#3D2F27' : '#D7C3B3')
                    }
                    accentColor={
                      prod.name === 'ShiftLeft'
                        ? (isDark ? '#FF6B00' : '#FF6B00')
                        : (isDark ? '#A16E4E' : '#A16E4E')
                    }
                    isDark={isDark}
                  >
                    <Box
                      component="img"
                      src={mockupImg}
                      alt={`${prod.name} Dashboard Mockup`}
                      loading="lazy"
                      sx={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                      }}
                    />
                  </ShowcaseImageWrapper>
                </Box>

                {/* Right Side: Product Info */}
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                  {/* Category Tag */}
                  <Typography
                    variant="caption"
                    sx={{
                      color: prod.color,
                      fontWeight: 700,
                      fontSize: '0.72rem',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      display: 'block',
                      mb: 1,
                    }}
                  >
                    {prod.category}
                  </Typography>

                  {/* Title */}
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: '1.75rem', sm: '2.1rem' },
                      color: modeColors.text,
                      letterSpacing: '-0.02em',
                      mb: 1.25,
                    }}
                  >
                    {prod.name}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="body1"
                    sx={{
                      color: modeColors.textMuted,
                      lineHeight: 1.65,
                      fontSize: '0.98rem',
                      mb: 2.5,
                    }}
                  >
                    {prod.description}
                  </Typography>

                  {/* Bullet features */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 0 }}>
                    {features.map((feat) => (
                      <Box key={feat} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: prod.color,
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: modeColors.text,
                            fontWeight: 550,
                            fontSize: '0.9rem',
                          }}
                        >
                          {feat}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

      </Container>
    </Box>
  );
};

export default ProductShowcase;
