import React from 'react';
import {
  Box,
  Typography,
  Container,
  Button,
  Card,
  CardContent,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import PolicyOutlinedIcon from '@mui/icons-material/PolicyOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import ActacladImg from '../../assets/Actaclad.webp';
import ActacladLogoImg from '../../assets/Logo.svg';

// Actaclad Logo SVG imported from assets

const ProductShowcase: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Modern UI Colors
  const modeColors = {
    primary: '#2563EB',
    secondary: '#3B82F6',
    accent: '#60A5FA',
    background: isDark ? '#0F172A' : '#F8FAFC',
    card: isDark ? '#1E293B' : '#FFFFFF',
    text: isDark ? '#F8FAFC' : '#0F172A',
    border: isDark ? '#334155' : '#E2E8F0',
    textMuted: isDark ? '#94A3B8' : '#64748B',
    glow: isDark ? 'rgba(37, 99, 235, 0.22)' : 'rgba(37, 99, 235, 0.08)',
  };

  // Feature Points Left Column
  const leftFeatures = [
    { title: 'AI Governance', desc: 'Policy-aware runtime guardrails.', icon: ShieldOutlinedIcon, color: '#2563EB' },
    { title: 'Security & Compliance', desc: 'Enterprise trust and data protection.', icon: PolicyOutlinedIcon, color: '#10B981' },
    { title: 'Observability', desc: 'Real-time trace logs and metrics.', icon: VisibilityOutlinedIcon, color: '#3B82F6' },
    { title: 'Enterprise Ready', desc: 'Scalable infrastructure and SSO.', icon: BusinessOutlinedIcon, color: '#8B5CF6' },
  ];

  // Bottom Product Suite Cards
  const productCards = [
    {
      name: 'AgentGuard',
      category: 'AI Safety & Compliance',
      description: 'Policy-aware AI governance, runtime protection, observability, and enterprise compliance.',
      icon: SecurityOutlinedIcon,
      color: '#2563EB',
      glow: 'rgba(37, 99, 235, 0.15)',
    },
    {
      name: 'ShiftLeft',
      category: 'AI Quality & Productivity',
      description: 'Improve AI quality with testing, evaluation, benchmarking, and continuous optimization.',
      icon: AutoAwesomeOutlinedIcon,
      color: '#0D9488',
      glow: 'rgba(13, 148, 136, 0.15)',
    },
    {
      name: 'LangOrch',
      category: 'AI Orchestration',
      description: 'Build and orchestrate intelligent AI workflows across enterprise systems.',
      icon: AccountTreeOutlinedIcon,
      color: '#7C3AED',
      glow: 'rgba(124, 58, 237, 0.15)',
    },
  ];

  return (
    <Box
      id="actaclad-showcase"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: modeColors.background,
        position: 'relative',
        overflow: 'hidden',
        transition: 'background-color 0.4s ease',
      }}
    >
      {/* Soft Blue Radial Background Gradients */}
      <Box
        sx={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, rgba(96, 165, 250, 0.03) 50%, rgba(0,0,0,0) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          left: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(96, 165, 250, 0.06) 0%, rgba(37, 99, 235, 0.02) 60%, rgba(0,0,0,0) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>

        {/* Section Header */}
        <Box sx={{ mb: { xs: 6, md: 9 }, textAlign: 'center' }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.2,
              px: 2,
              py: 0.8,
              borderRadius: '999px',
              border: `1.5px solid ${isDark ? 'rgba(37, 99, 235, 0.3)' : 'rgba(37, 99, 235, 0.15)'}`,
              backgroundColor: isDark ? 'rgba(37, 99, 235, 0.12)' : 'rgba(37, 99, 235, 0.06)',
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: modeColors.primary,
                boxShadow: `0 0 10px ${modeColors.primary}`,
              }}
            />
            <Typography
              variant="caption"
              sx={{
                color: modeColors.primary,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontSize: '0.72rem',
              }}
            >
              PART OF THE AANSEAA ECOSYSTEM
            </Typography>
          </Box>

          <Typography
            variant="h2"
            component={motion.h2}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            sx={{
              fontWeight: 800,
              color: modeColors.text,
              fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' },
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              mb: 2.5,
            }}
          >
            Discover Actaclad
          </Typography>

          <Typography
            variant="body1"
            component={motion.p}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            sx={{
              color: modeColors.textMuted,
              fontSize: { xs: '1.1rem', md: '1.25rem' },
              maxWidth: '750px',
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Enterprise AI Governance Platform helping organizations build, govern, and scale trusted Agentic AI solutions.
          </Typography>
        </Box>

        {/* Two-Column Hero Showcase */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '0.7fr 1.3fr' },
            gap: { xs: 6, lg: 8 },
            alignItems: 'center',
            mb: { xs: 10, md: 16 },
          }}
        >

          {/* Left Column (40%) */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Actaclad Logo */}
            <Box sx={{ mb: 4.5, mt: 1 }}>
              <Box
                component="img"
                src={ActacladLogoImg}
                alt="Actaclad Logo"
                sx={{
                  height: { xs: 55, md: 68 },
                  width: 'auto',
                  display: 'block',
                  filter: isDark ? 'invert(0.9) brightness(2)' : 'none',
                }}
              />
            </Box>

            <Typography
              variant="body1"
              sx={{
                color: modeColors.textMuted,
                lineHeight: 1.7,
                mb: 4.5,
                fontSize: '1.02rem',
              }}
            >
              Actaclad delivers a comprehensive platform designed to manage the safety, reliability, and lifecycle of Agentic AI. We empower the enterprise with modular tools to evaluate, protect, and orchestrate AI applications securely.
            </Typography>

            {/* Feature Icons Grid */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 3.5,
                mb: 5,
              }}
            >
              {leftFeatures.map((feat) => {
                const FeatIcon = feat.icon;
                return (
                  <Box
                    key={feat.title}
                    sx={{
                      display: 'flex',
                      gap: 2,
                      alignItems: 'flex-start',
                      p: 1.5,
                      borderRadius: '12px',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'grid',
                        placeItems: 'center',
                        p: 1,
                        borderRadius: '10px',
                        backgroundColor: `${feat.color}15`,
                        color: feat.color,
                        boxShadow: `0 4px 12px ${feat.color}08`,
                      }}
                    >
                      <FeatIcon fontSize="small" />
                    </Box>
                    <Box>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700, color: modeColors.text, mb: 0.25 }}
                      >
                        {feat.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: modeColors.textMuted, fontSize: '0.85rem', lineHeight: 1.4 }}
                      >
                        {feat.desc}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>

            {/* CTA Buttons & Trust Text */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, alignItems: 'center' }}>
              <Button
                variant="contained"
                component="a"
                href="https://actaclad.com/"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  backgroundColor: modeColors.primary,
                  color: '#FFFFFF',
                  borderRadius: '999px',
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textTransform: 'none',
                  boxShadow: `0 8px 24px -6px ${modeColors.primary}45`,
                  '&:hover': {
                    backgroundColor: '#1D4ED8',
                    boxShadow: `0 12px 30px -4px ${modeColors.primary}60`,
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Explore Actaclad
              </Button>
            </Box>

            <Typography
              variant="caption"
              sx={{
                display: 'block',
                mt: 3.5,
                color: modeColors.textMuted,
                fontSize: '0.82rem',
                fontStyle: 'italic',
              }}
            >
              Trusted by enterprises building Agentic AI.
            </Typography>
          </Box>

          {/* Right Column (60%) - SaaS Dashboard Mockup Image */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            sx={{
              position: 'relative',
              width: '100%',
            }}
          >
            {/* Soft Shadow Glow behind Dashboard */}
            <Box
              sx={{
                position: 'absolute',
                inset: '20px',
                borderRadius: '24px',
                background: 'rgba(37, 99, 235, 0.15)',
                filter: 'blur(45px)',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            />

            {/* Browser Wrapper showing the full image directly */}
            <Box
              sx={{
                position: 'relative',
                borderRadius: '20px',
                border: `1px solid ${modeColors.border}`,
                boxShadow: isDark ? '0 25px 60px -15px rgba(0,0,0,0.6)' : '0 25px 60px -15px rgba(0,0,0,0.08)',
                overflow: 'hidden',
                zIndex: 1,
                transition: 'all 0.3s ease',
                backgroundColor: 'transparent',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: isDark ? '0 30px 70px -10px rgba(0,0,0,0.7)' : '0 30px 70px -10px rgba(0,0,0,0.12)',
                },
              }}
            >
              {/* Mockup Image */}
              <Box
                component="img"
                src={ActacladImg}
                alt="Actaclad Dashboard Mockup"
                sx={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* Bottom Section - Our Product Suite */}
        <Box sx={{ borderTop: `1px solid ${modeColors.border}`, pt: { xs: 8, md: 10 } }}>
          <Box sx={{ mb: 6, textAlign: 'center' }}>

            <Typography
              variant="caption"
              sx={{
                color: modeColors.textMuted,
                fontWeight: 700,
                fontSize: '0.78rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'block',
                mb: 1.5,
              }}
            >
              Built by Actaclad
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' },
                color: modeColors.text,
                letterSpacing: '-0.02em',
              }}
            >
              Our Product Suite
            </Typography>
          </Box>

          {/* Grid Layout on Desktop / Horizontal Swipe Scroll Snap on Mobile */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(3, 85%)', sm: 'repeat(3, 1fr)' },
              gap: 4,
              overflowX: { xs: 'auto', sm: 'visible' },
              scrollSnapType: { xs: 'x mandatory', sm: 'none' },
              pb: { xs: 3, sm: 0 },
              px: { xs: 2, sm: 0 },
              mx: { xs: -2, sm: 0 },
              // Hide Scrollbars
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
            }}
          >
            {productCards.map((prod, idx) => {
              const CardIcon = prod.icon;
              return (
                <Card
                  key={prod.name}
                  component={motion.div}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  sx={{
                    scrollSnapAlign: 'start',
                    minWidth: { xs: '80vw', sm: 'auto' },
                    backgroundColor: modeColors.card,
                    border: `1.5px solid ${modeColors.border}`,
                    borderRadius: '24px',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.01)',
                    transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      borderColor: prod.color,
                      boxShadow: isDark
                        ? `0 20px 45px -12px ${prod.glow}, 0 4px 15px -4px rgba(0,0,0,0.4)`
                        : `0 20px 45px -12px ${prod.glow}, 0 4px 15px -4px rgba(0,0,0,0.03)`,
                      '& .prod-icon-box': {
                        transform: 'scale(1.1) rotate(2deg)',
                        boxShadow: `0 4px 16px ${prod.color}25`,
                      },
                    },
                  }}
                >
                  {/* Subtle Top Gradient Accent line */}
                  <Box
                    sx={{
                      height: 4,
                      width: '100%',
                      background: `linear-gradient(90deg, ${prod.color}70, ${prod.color})`,
                      position: 'absolute',
                      top: 0,
                      left: 0,
                    }}
                  />

                  <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    {/* Icon & Category Row */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>

                      {/* Icon Tile */}
                      <Box
                        className="prod-icon-box"
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: '12px',
                          display: 'grid',
                          placeItems: 'center',
                          backgroundColor: `${prod.color}12`,
                          color: prod.color,
                          border: `1px solid ${prod.color}20`,
                          transition: 'all 0.3s ease',
                        }}
                      >
                        <CardIcon sx={{ fontSize: '1.4rem' }} />
                      </Box>

                      {/* Category Label */}
                      <Box
                        sx={{
                          px: 1.6,
                          py: 0.5,
                          borderRadius: '999px',
                          border: `1.5px solid ${prod.color}15`,
                          backgroundColor: `${prod.color}08`,
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            color: prod.color,
                            fontWeight: 700,
                            fontSize: '0.7rem',
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                          }}
                        >
                          {prod.category}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Title & Description */}
                    <Box sx={{ mb: 3.5 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 800,
                          fontSize: '1.35rem',
                          color: modeColors.text,
                          letterSpacing: '-0.02em',
                          mb: 1.5,
                        }}
                      >
                        {prod.name}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: modeColors.textMuted,
                          lineHeight: 1.6,
                          fontSize: '0.92rem',
                          fontWeight: 500,
                        }}
                      >
                        {prod.description}
                      </Typography>
                    </Box>

                    {/* Bottom CTA inline link */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mt: 'auto', color: prod.color, cursor: 'pointer', fontWeight: 650, fontSize: '0.88rem' }}>
                      Learn more
                      <PlayArrowIcon sx={{ fontSize: '0.9rem', transition: 'transform 0.25s ease' }} className="arrow-play" />
                    </Box>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        </Box>

      </Container>
    </Box>
  );
};

export default ProductShowcase;
