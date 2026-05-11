import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

/**
 * Nubien-style scrolling trust bar with partner/client brand names.
 * Pure CSS marquee — no JS, zero layout shift.
 */
const brands = [
  'Agilite Group', 'Snap One', 'Manapuram Finance Ltd', 'AbleLight', '4TEK',
  'Promantus', 'Appify', 'Yectra', 'PowerSchool', 'Tech Mahindra', 'FindeRec',
  'Accenture', 'Savic', 'Xactly', 'Solarsys', 'wipro', 'Lorven', 'Lereta', 'paraxel',
  'Persistent'
];

const BrandChip: React.FC<{ name: string }> = ({ name }) => (
  <Box
    sx={{
      flexShrink: 0,
      mx: 3,
      px: 3.5,
      py: 1.2,
      borderRadius: '999px',
      border: '1px solid rgba(255,255,255,0.07)',
      backgroundColor: 'rgba(255,255,255,0.02)',
      whiteSpace: 'nowrap',
      transition: 'border-color 0.3s ease, background 0.3s ease',
      '&:hover': {
        borderColor: 'rgba(124,58,237,0.3)',
        backgroundColor: 'rgba(124,58,237,0.05)',
      },
    }}
  >
    <Typography
      sx={{
        fontSize: '0.85rem',
        fontWeight: 600,
        color: 'rgba(255,255,255,0.4)',
        letterSpacing: '0.04em',
        transition: 'color 0.3s ease',
        '&:hover': { color: 'rgba(255,255,255,0.7)' },
      }}
    >
      {name}
    </Typography>
  </Box>
);

const LogoMarquee: React.FC = () => {
  const doubled = [...brands, ...brands, ...brands];

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.5 }}
      sx={{
        py: { xs: 3, md: 4 },
        backgroundColor: '#000000',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {/* Section label */}
      <Typography
        sx={{
          textAlign: 'center',
          fontSize: '0.78rem',
          fontWeight: 600,
          color: 'rgba(255,255,255,0.2)',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          mb: 2.5,
        }}
      >
        Our Clients
      </Typography>

      {/* Edge fade masks */}
      <Box
        sx={{
          position: 'relative',
          maskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          '&:hover .track': { animationPlayState: 'paused' },
        }}
      >
        <Box
          className="track"
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: 'max-content',
            '@keyframes marqueeBrands': {
              '0%': { transform: 'translateX(0)' },
              '100%': { transform: `translateX(-${brands.length * 180}px)` },
            },
            animation: 'marqueeBrands 30s linear infinite',
          }}
        >
          {doubled.map((brand, i) => (
            <BrandChip key={`${brand}-${i}`} name={brand} />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default LogoMarquee;
