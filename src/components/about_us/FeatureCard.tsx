import React from 'react';
import { Box, Typography, useTheme, alpha, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import { glassCardSx } from '../../design';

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
                ...glassCardSx(theme),
                backgroundColor: alpha(theme.palette.background.paper, 0.4),
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                height: '100%',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'border-color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                    borderColor: 'rgba(124,58,237,0.45)',
                    boxShadow: '0 20px 40px -15px rgba(124, 58, 237, 0.15)',
                    backgroundColor: alpha(theme.palette.background.paper, 0.55),
                    '& .feature-icon-container': {
                        background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(135deg, #6d28d9, #7c3aed)' : 'linear-gradient(135deg, #7c3aed, #c084fc)',
                        borderColor: 'transparent',
                        color: 'text.primary',
                        transform: 'scale(1.12) rotate(-4deg)',
                        boxShadow: `0 0 20px rgba(124,58,237,0.55), 0 0 40px rgba(124,58,237,0.25)`,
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
                    background: `radial-gradient(ellipse at 0% 0%, rgba(124,58,237,0.13) 0%, transparent 60%)`,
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
                    background: alpha(theme.palette.primary.main, 0.1),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                    color: theme.palette.primary.main,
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
                        border: '1.5px solid #a78bfa',
                    },
                    '&::after': {
                        border: '1.5px solid #7c3aed',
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
                        fontWeight: 800,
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
                        background: 'linear-gradient(to right, #7c3aed, transparent)',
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
