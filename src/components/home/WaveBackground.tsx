import React from 'react';
import { Box, useTheme } from '@mui/material';
import { motion } from 'framer-motion';

const WaveBackground: React.FC = () => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  // Gradient configurations adjusting to Light/Dark modes
  const glow1 = isLight ? 'rgba(0, 124, 196, 0.04)' : 'rgba(0, 124, 196, 0.12)';
  const glow2 = isLight ? 'rgba(139, 92, 246, 0.03)' : 'rgba(139, 92, 246, 0.1)';
  const glow3 = isLight ? 'rgba(16, 185, 129, 0.03)' : 'rgba(16, 185, 129, 0.08)';

  const gridColor = isLight ? 'rgba(0, 124, 196, 0.04)' : 'rgba(102, 182, 229, 0.02)';
  const lineGradientStart = isLight ? '#007CC4' : '#00A8FF';
  const lineGradientMiddle = isLight ? '#8B5CF6' : '#a855f7';
  const lineGradientEnd = isLight ? '#10B981' : '#34d399';

  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
        backgroundColor: 'transparent',
      }}
    >
      {/* 1. Subtle Dotted / Cross Grid Overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(${gridColor} 1.5px, transparent 1.5px)`,
          backgroundSize: '36px 36px',
          opacity: 0.8,
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
      />

      {/* 2. Soft Gradient Glow Blobs */}
      <Box
        sx={{
          position: 'absolute',
          top: '12%',
          left: '-8%',
          width: { xs: '70vw', md: '50vw' },
          height: { xs: '70vw', md: '50vw' },
          maxHeight: { xs: '300px', md: '600px' },
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glow1} 0%, transparent 70%)`,
          filter: { xs: 'blur(40px)', md: 'blur(100px)' },
          pointerEvents: 'none',
          transform: 'translateZ(0)',
          willChange: 'transform',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '48%',
          right: '-12%',
          width: { xs: '80vw', md: '60vw' },
          height: { xs: '80vw', md: '60vw' },
          maxHeight: { xs: '350px', md: '700px' },
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glow2} 0%, transparent 75%)`,
          filter: { xs: 'blur(50px)', md: 'blur(120px)' },
          pointerEvents: 'none',
          transform: 'translateZ(0)',
          willChange: 'transform',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '8%',
          left: '12%',
          width: { xs: '65vw', md: '45vw' },
          height: { xs: '65vw', md: '45vw' },
          maxHeight: { xs: '280px', md: '550px' },
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glow3} 0%, transparent 70%)`,
          filter: { xs: 'blur(35px)', md: 'blur(90px)' },
          pointerEvents: 'none',
          transform: 'translateZ(0)',
          willChange: 'transform',
        }}
      />

      {/* 3. Wavy SVG Lines */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: isLight ? 0.65 : 0.85,
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1440 2400"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <defs>
            <linearGradient id="wave-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={lineGradientStart} stopOpacity="0.25" />
              <stop offset="50%" stopColor={lineGradientMiddle} stopOpacity="0.12" />
              <stop offset="100%" stopColor={lineGradientEnd} stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="wave-grad-2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={lineGradientEnd} stopOpacity="0.2" />
              <stop offset="50%" stopColor={lineGradientStart} stopOpacity="0.08" />
              <stop offset="100%" stopColor={lineGradientMiddle} stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Wave Path 1 - Top section flowing line */}
          <path
            d="M -50,150 
               C 300,280 400,50 800,220 
               C 1100,320 1200,100 1500,180"
            fill="none"
            stroke="url(#wave-grad-1)"
            strokeWidth={isLight ? "1.5" : "2"}
          />

          {/* Wave Path 2 - Top secondary network stream (dashed) */}
          <path
            d="M -50,300 
               C 250,100 500,400 900,250 
               C 1200,150 1300,350 1500,200"
            fill="none"
            stroke="url(#wave-grad-2)"
            strokeWidth="1"
            strokeDasharray="8, 6"
          />

          {/* Wave Path 3 - Middle section flowing line */}
          <path
            d="M -50,900
               C 350,750 450,1100 850,950
               C 1150,850 1250,1050 1500,900"
            fill="none"
            stroke="url(#wave-grad-1)"
            strokeWidth="1.5"
          />

          {/* Wave Path 4 - Middle secondary network stream */}
          <path
            d="M -50,1050
               C 300,1200 600,900 950,1150
               C 1200,1300 1350,1000 1500,1150"
            fill="none"
            stroke="url(#wave-grad-2)"
            strokeWidth={isLight ? "1" : "1.5"}
            strokeDasharray="6, 8"
          />

          {/* Wave Path 5 - Lower section flowing line */}
          <path
            d="M -50,1650
               C 250,1800 550,1500 800,1700
               C 1050,1850 1250,1600 1500,1750"
            fill="none"
            stroke="url(#wave-grad-1)"
            strokeWidth="2"
          />

          {/* Wave Path 6 - Bottom section flowing line */}
          <path
            d="M -50,1950
               C 350,1800 500,2200 900,1900
               C 1200,1750 1300,2100 1500,1950"
            fill="none"
            stroke="url(#wave-grad-2)"
            strokeWidth="1.5"
          />
        </svg>

        {/* 4. Animated Data Packets / Nodes using Framer Motion */}
        {/* Node 1: upper section */}
        <Box
          component={motion.div}
          animate={{
            x: [100, 450, 800, 1200, 1400],
            y: [195, 140, 220, 200, 190],
            scale: [1, 1.3, 1, 1.2, 1],
            opacity: [0.3, 0.9, 0.4, 0.9, 0.3],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          sx={{
            position: 'absolute',
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: lineGradientStart,
            boxShadow: `0 0 12px 3px ${lineGradientStart}`,
            top: 0,
            left: 0,
            transform: 'translateZ(0)',
            willChange: 'transform, opacity',
          }}
        />

        {/* Node 2: middle section */}
        <Box
          component={motion.div}
          animate={{
            x: [1300, 950, 600, 300, 50],
            y: [1000, 1150, 1050, 1100, 1060],
            scale: [1.2, 0.9, 1.2, 1, 1.2],
            opacity: [0.4, 0.8, 0.5, 0.8, 0.4],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          sx={{
            position: 'absolute',
            width: 7,
            height: 7,
            borderRadius: '50%',
            backgroundColor: lineGradientMiddle,
            boxShadow: `0 0 10px 3px ${lineGradientMiddle}`,
            top: 0,
            left: 0,
            transform: 'translateZ(0)',
            willChange: 'transform, opacity',
          }}
        />

        {/* Node 3: lower section */}
        <Box
          component={motion.div}
          animate={{
            x: [50, 400, 800, 1100, 1350],
            y: [1680, 1690, 1700, 1780, 1720],
            scale: [1, 1.4, 1, 1.3, 1],
            opacity: [0.5, 0.9, 0.6, 0.9, 0.5],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          sx={{
            position: 'absolute',
            width: 9,
            height: 9,
            borderRadius: '50%',
            backgroundColor: lineGradientEnd,
            boxShadow: `0 0 12px 4px ${lineGradientEnd}`,
            top: 0,
            left: 0,
            transform: 'translateZ(0)',
            willChange: 'transform, opacity',
          }}
        />
      </Box>
    </Box>
  );
};

export default WaveBackground;
