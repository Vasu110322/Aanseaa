import React from 'react';
import { Box, Typography, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';

type Feature = {
    number: string;
    title: string;
    desc: string;
    icon: React.ReactNode;
};

interface FeatureCardProps {
    feature: Feature;
    isLarge?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, isLarge: originalIsLarge }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isLarge = originalIsLarge && !isMobile;

    return (
        <Box
            className="feature-card-root"
            component={motion.div}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            sx={{
                display: 'flex',
                flexDirection: isLarge ? { xs: 'column', sm: 'row' } : 'column',
                alignItems: isLarge ? { xs: 'flex-start', sm: 'center' } : 'flex-start',
                position: 'relative',
                gap: isLarge ? 3 : 2,
                p: { xs: 2.5, md: isLarge ? 4 : 3 },
                borderRadius: '32px',
                backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(17, 17, 17, 0.4)',
                backdropFilter: 'blur(20px)',
                border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.12)' : 'rgba(255, 255, 255, 0.06)'}`,
                boxShadow: (theme) => theme.palette.mode === 'light'
                    ? '0 10px 30px -10px rgba(0, 124, 196, 0.05)'
                    : '0 20px 40px -15px rgba(0, 0, 0, 0.3)',
                height: '100%',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                '&:hover': {
                    borderColor: 'rgba(0, 124, 196,0.45)',
                    boxShadow: (theme) => theme.palette.mode === 'light'
                        ? '0 20px 40px -10px rgba(0, 124, 196, 0.18)'
                        : '0 30px 60px -15px rgba(0, 0, 0, 0.6), 0 0 50px rgba(0, 124, 196, 0.15)',
                    '& .feature-icon-container': {
                        background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(135deg, #0063A6, #007CC4)' : 'linear-gradient(135deg, #007CC4, #89CAF0)',
                        borderColor: 'transparent',
                        color: '#FFFFFF',
                        transform: 'scale(1.12) rotate(-4deg)',
                        boxShadow: `0 0 20px rgba(0, 124, 196,0.45)`,
                    },
                    '& .feature-icon-container::before': {
                        animation: 'iconRipple1 1.2s ease-out infinite',
                    },
                    '& .feature-icon-container::after': {
                        animation: 'iconRipple2 1.2s ease-out 0.35s infinite',
                    },
                    '& .feature-glow': {
                        opacity: 1,
                    },
                    '& .feature-title': {
                        color: 'text.primary',
                    },
                    '& .violet-rule': {
                        width: '100%',
                    }
                },
                '@keyframes iconRipple1': {
                    '0%': { transform: 'scale(1)', opacity: 0.5 },
                    '100%': { transform: 'scale(1.55)', opacity: 0 },
                },
                '@keyframes iconRipple2': {
                    '0%': { transform: 'scale(1)', opacity: 0.4 },
                    '100%': { transform: 'scale(1.7)', opacity: 0 },
                }
            }}
        >
            {/* Interactive Glow Effect on Hover */}
            <Box
                className="feature-glow"
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: `radial-gradient(ellipse at 0% 0%, rgba(0, 124, 196,0.13) 0%, transparent 60%)`,
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {/* Icon Container with Interaction */}
            <Box
                className="feature-icon-container"
                sx={{
                    width: isLarge ? 56 : 48,
                    height: isLarge ? 56 : 48,
                    borderRadius: isLarge ? '24px' : '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    background: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                    border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.18)' : 'rgba(255, 255, 255, 0.05)'}`,
                    color: (theme) => theme.palette.mode === 'light' ? 'primary.main' : 'rgba(255, 255, 255, 0.7)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    zIndex: 1,
                    position: 'relative',
                    '&::before, &::after': {
                        content: '""',
                        position: 'absolute',
                        inset: -6,
                        borderRadius: isLarge ? '28px' : '20px',
                        opacity: 0,
                        pointerEvents: 'none',
                    },
                    '&::before': {
                        border: '1.5px solid #66B6E5',
                    },
                    '&::after': {
                        border: '1.5px solid #007CC4',
                    }
                }}
            >
                {feature.icon}
            </Box>

            {/* Text Content */}
            <Box sx={{ zIndex: 1, position: 'relative', width: '100%' }}>
                <Typography
                    className="feature-title"
                    variant={isLarge ? "h4" : "h6"}
                    sx={{
                        fontWeight: 700,
                        mb: 1.5,
                        color: 'text.primary',
                        letterSpacing: '-0.01em',
                        transition: 'color 0.3s ease',
                        fontSize: isLarge ? { xs: '1.25rem', md: '1.4rem' } : '1.1rem'
                    }}
                >
                    {feature.title}
                </Typography>

                <Box
                    className="violet-rule"
                    sx={{
                        height: '1px',
                        width: '32px',
                        background: 'linear-gradient(to right, #007CC4, transparent)',
                        mb: 2.5,
                        transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
                    }}
                />

                <Typography
                    variant="body1"
                    sx={{
                        color: 'text.secondary',
                        lineHeight: 1.6,
                        fontSize: isLarge ? '0.95rem' : '0.85rem',
                        maxWidth: isLarge ? '80%' : '100%'
                    }}
                >
                    {feature.desc}
                </Typography>
            </Box>
        </Box>
    );
};

export default FeatureCard;
