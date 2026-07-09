import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import type { Theme } from '@mui/material';
import { motion } from 'framer-motion';

// Import logos
import accentureLogo from '../../assets/clients/Accenture.webp';
import leretaLogo from '../../assets/clients/LERETA.webp';
import lorvenLogo from '../../assets/clients/Lorven.webp';
import paraxelLogo from '../../assets/clients/PARAXEL.webp';
import pslLogo from '../../assets/clients/PSL.webp';
import promantusLogo from '../../assets/clients/Promantus.webp';
import savicLogo from '../../assets/clients/Savic.webp';
import techMahindraLogo from '../../assets/clients/Tech_Mahindra.webp';
import xactlyLogo from '../../assets/clients/Xactly.webp';
import agilitweLogo from '../../assets/clients/agilitwe.webp';
import baxterLogo from '../../assets/clients/baxter.webp';
import dexigaLogo from '../../assets/clients/dexiga.webp';
import finderecLogo from '../../assets/clients/finderec.webp';
import powerschoolLogo from '../../assets/clients/powerschool.webp';
import solarsysLogo from '../../assets/clients/solarsys.webp';
import wiproLogo from '../../assets/clients/wipro.webp';
import topcoderLogo from '../../assets/clients/topcoder.webp';


const clients = [
  { name: 'Accenture', logo: accentureLogo, scale: 1.25 },
  { name: 'LERETA', logo: leretaLogo, scale: 1.15 }, // slightly taller aspect ratio, needs a small boost
  { name: 'Lorven', logo: lorvenLogo, scale: 1.0 }, // High vertical transparent padding, needs scale up
  { name: 'PARAXEL', logo: paraxelLogo, scale: 2.0 },
  { name: 'PSL', logo: pslLogo, scale: 1.25 }, // PSL is square/compact, needs more height
  { name: 'Promantus', logo: promantusLogo, scale: 1.75 },
  { name: 'Savic', logo: savicLogo, scale: 2.0 }, // Square logo, needs scale to match visual weight
  { name: 'Tech Mahindra', logo: techMahindraLogo, scale: 0.75 }, // Very wide logo, needs reduction to not look huge
  { name: 'Xactly', logo: xactlyLogo, scale: 0.5 }, // Wide logo, needs slight reduction
  { name: 'Agilite Group', logo: agilitweLogo, scale: 2.0 }, // agilitwe is compact icon+text (square)
  { name: 'Baxter', logo: baxterLogo, scale: 1.5 }, // slightly taller aspect ratio
  { name: 'Dexiga', logo: dexigaLogo, scale: 1.25 }, // Square logo, needs scale to match visual weight
  { name: 'FindeRec', logo: finderecLogo, scale: 1.3 }, // finderec has high padding, needs scale up
  { name: 'PowerSchool', logo: powerschoolLogo, scale: 2.0 },
  { name: 'Solarsys', logo: solarsysLogo, scale: 1.75, filter: (theme: Theme) => theme.palette.mode === 'light' ? 'brightness(0)' : 'brightness(0) invert(1)' }, // solarsys square badge makes it smaller
  { name: 'Wipro', logo: wiproLogo, scale: 2.8 }, // Round logo, needs more height
  { name: 'Topcoder', logo: topcoderLogo, scale: 2.6 }
];

const LogoChip: React.FC<{ logo: string; name: string; scale?: number; filter?: string | ((theme: Theme) => string) }> = ({ logo, name, scale = 1.0, filter }) => {
  const theme = useTheme();
  
  // Resolve filter based on light/dark mode
  const resolvedFilter = filter
    ? (typeof filter === 'function' ? filter(theme) : filter)
    : (theme.palette.mode === 'dark' ? 'brightness(0) invert(1)' : 'none');

  return (
    <Box
      sx={{
        flexShrink: 0,
        mx: { xs: 4, md: 7 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '65px',
        transition: 'transform 0.3s ease',
        '&:hover': {
          transform: 'scale(1.08)',
        },
      }}
    >
      <Box
        component="img"
        src={logo}
        alt={name}
        sx={{
          maxHeight: { xs: `${36 * scale}px`, md: `${48 * scale}px` },
          maxWidth: { xs: `${120 * scale}px`, md: `${180 * scale}px` },
          objectFit: 'contain',
          opacity: 0.85,
          filter: resolvedFilter,
          transition: 'opacity 0.3s ease, filter 0.3s ease',
          '&:hover': {
            opacity: 1.0,
          },
        }}
      />
    </Box>
  );
};

const LogoMarquee: React.FC = () => {
  // Double the array to make the marquee transition seamless
  const doubled = [...clients, ...clients];

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.5 }}
      sx={{
        py: { xs: 3, md: 5 },
        backgroundColor: 'transparent',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Section label */}
      <Typography
        sx={{
          textAlign: 'center',
          fontSize: '0.78rem',
          fontWeight: 600,
          color: (theme: Theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          mb: 3,
        }}
      >
        Our Clients
      </Typography>

      {/* Edge fade masks */}
      <Box
        sx={{
          position: 'relative',
          maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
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
              '100%': { transform: 'translateX(-50%)' },
            },
            animation: 'marqueeBrands 40s linear infinite',
          }}
        >
          {doubled.map((client, i) => (
            <LogoChip key={`${client.name}-${i}`} logo={client.logo} name={client.name} scale={client.scale} filter={client.filter} />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default LogoMarquee;
