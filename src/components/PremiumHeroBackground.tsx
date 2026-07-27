import React from 'react';
import { Box, useTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';

const PremiumHeroBackground: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        backgroundColor: isDark ? '#071126' : '#ffffff', // Pure white in light, theme default navy-blue in dark
        transition: 'background-color 0.3s ease',
      }}
    >
      {/* ── SPHERICAL GRADIENTS (GLOWING BALLS OF DEPTH) ── */}
      
      {/* Sphere 1: Purple-Blue Glow (Top Left) */}
      <Box
        sx={{
          position: 'absolute',
          top: '5%',
          left: '8%',
          width: { xs: '180px', md: '280px' },
          height: { xs: '180px', md: '280px' },
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(147, 51, 234, 0.16) 0%, rgba(59, 130, 246, 0.08) 50%, transparent 100%)'
            : 'radial-gradient(circle, rgba(192, 132, 252, 0.22) 0%, rgba(147, 51, 234, 0.1) 50%, transparent 100%)',
          filter: 'blur(35px)',
          animation: 'bgFloat1 24s infinite alternate ease-in-out',
          '@keyframes bgFloat1': {
            '0%': { transform: 'translate(0px, 0px) scale(1)' },
            '100%': { transform: 'translate(30px, 20px) scale(1.1)' },
          }
        }}
      />

      {/* Sphere 2: Overlapping Bright Cyan-Blue Glow (Top Left) */}
      <Box
        sx={{
          position: 'absolute',
          top: '12%',
          left: '14%',
          width: { xs: '100px', md: '160px' },
          height: { xs: '100px', md: '160px' },
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(6, 182, 212, 0.22) 0%, rgba(59, 130, 246, 0.06) 60%, transparent 100%)'
            : 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(6, 182, 212, 0.08) 60%, transparent 100%)',
          filter: 'blur(20px)',
          animation: 'bgFloat2 18s infinite alternate ease-in-out',
          '@keyframes bgFloat2': {
            '0%': { transform: 'translate(0px, 0px) scale(1)' },
            '100%': { transform: 'translate(-20px, -15px) scale(1.15)' },
          }
        }}
      />

      {/* Sphere 3: Soft Cyan-Blue Glow (Center Right) */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          right: '8%',
          width: { xs: '200px', md: '340px' },
          height: { xs: '200px', md: '340px' },
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(59, 130, 246, 0.16) 0%, rgba(147, 51, 234, 0.1) 50%, transparent 100%)'
            : 'radial-gradient(circle, rgba(6, 182, 212, 0.22) 0%, rgba(59, 130, 246, 0.12) 50%, transparent 100%)',
          filter: 'blur(40px)',
          animation: 'bgFloat3 28s infinite alternate ease-in-out',
          '@keyframes bgFloat3': {
            '0%': { transform: 'translate(0px, 0px) scale(1)' },
            '100%': { transform: 'translate(-40px, 30px) scale(1.05)' },
          }
        }}
      />

      {/* ── BOTTOM-LEFT CORNER SYSTEM (CONCENTRIC ARCS & DOTS) ── */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: { sm: '220px', md: '450px' },
          height: { sm: '220px', md: '450px' },
          display: { xs: 'none', sm: 'block' },
        }}
      >
        {/* Curved white/dark corner mask (gives depth like the image) */}
        <Box
          sx={{
            position: 'absolute',
            bottom: { sm: '-100px', md: '-150px' },
            left: { sm: '-100px', md: '-150px' },
            width: { sm: '200px', md: '300px' },
            height: { sm: '200px', md: '300px' },
            borderRadius: '50%',
            backgroundColor: isDark ? alpha('#007CC4', 0.05) : '#f4f9fc',
            border: isDark ? '1px solid rgba(0, 124, 196, 0.12)' : '1px solid rgba(0, 124, 196, 0.08)',
          }}
        />

        {/* Concentric Lines */}
        <svg
          viewBox="0 0 450 450"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '100%',
            color: isDark ? 'rgba(0, 124, 196, 0.12)' : 'rgba(0, 99, 166, 0.06)',
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="0" cy="450" r="120" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="0" cy="450" r="200" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="0" cy="450" r="280" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="0" cy="450" r="360" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* Corner Dot Grid */}
        <Box
          sx={{
            position: 'absolute',
            bottom: { sm: '35px', md: '70px' },
            left: { sm: '60px', md: '120px' },
            width: { sm: '56px', md: '112px' },
            height: { sm: '32px', md: '64px' },
            opacity: isDark ? 0.25 : 0.45,
            backgroundImage: isDark
              ? 'radial-gradient(circle, #00e5c1 1.5px, transparent 1.5px)'
              : 'radial-gradient(circle, #007cc4 1.5px, transparent 1.5px)',
            backgroundSize: '16px 16px',
          }}
        />
      </Box>

      {/* ── TOP-RIGHT CORNER SYSTEM (THICK BANDS & DOTS) ── */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: { sm: '220px', md: '450px' },
          height: { sm: '220px', md: '450px' },
          display: { xs: 'none', sm: 'block' },
        }}
      >
        {/* Concentric Thick Bands */}
        <svg
          viewBox="0 0 450 450"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '100%',
            height: '100%',
            color: isDark ? 'rgba(0, 124, 196, 0.08)' : 'rgba(0, 99, 166, 0.04)',
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="450" cy="0" r="160" fill="none" stroke="currentColor" strokeWidth="26" />
          <circle cx="450" cy="0" r="280" fill="none" stroke="currentColor" strokeWidth="16" />
        </svg>

        {/* Top-Right Dot Grid */}
        <Box
          sx={{
            position: 'absolute',
            top: { sm: '40px', md: '80px' },
            right: { sm: '90px', md: '180px' },
            width: { sm: '56px', md: '112px' },
            height: { sm: '32px', md: '64px' },
            opacity: isDark ? 0.22 : 0.4,
            backgroundImage: isDark
              ? 'radial-gradient(circle, #007cc4 1.5px, transparent 1.5px)'
              : 'radial-gradient(circle, #66b6e5 1.5px, transparent 1.5px)',
            backgroundSize: '16px 16px',
          }}
        />
      </Box>

      {/* Tactile Noise Overlay for Premium Depth */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: isDark ? 0.025 : 0.015,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />
      {/* Smooth bottom gradient fade to blend the hero background elements with the page body */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: { xs: '80px', sm: '120px', md: '160px' },
          background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default PremiumHeroBackground;
