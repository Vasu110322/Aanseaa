import React from 'react';
import { Box, Typography, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import { iconRippleKeyframes, iconRippleEffectsSx, iconRippleTriggerSx } from '../../design';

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
                ...iconRippleKeyframes,
                display: 'flex',
                flexDirection: isLarge ? { xs: 'column', sm: 'row' } : 'column',
                alignItems: isLarge ? { xs: 'flex-start', sm: 'center' } : 'flex-start',
                position: 'relative',
                gap: isLarge ? 3 : 2,
                p: { xs: 2.5, md: isLarge ? 4 : 3 },
                borderRadius: '32px',
                backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(17, 17, 17, 0.4)',
                backdropFilter: 'blur(20px)',
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: (theme) => theme.palette.mode === 'light'
                    ? '0 10px 30px -10px rgba(0, 124, 196, 0.05)'
                    : '0 20px 40px -15px rgba(0, 0, 0, 0.3)',
                height: '100%',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                '&:hover': {
                    borderColor: 'rgba(0, 124, 196,0.45)',
                    boxShadow: (theme) => theme.palette.mode === 'light'
                        ? '0 20px 40px -10px rgba(0, 124, 196, 0.18)'
                        : '0 30px 60px -15px rgba(0, 0, 0, 0.6), 0 0 50px rgba(0, 124, 196, 0.15)',
                    ...iconRippleTriggerSx('.feature-icon-container'),
                    '& .feature-glow': {
                        opacity: 1,
                    },
                    '& .feature-title': {
                        color: 'text.primary',
                    },
                    '& .blue-rule': {
                        width: '100%',
                    }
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
                    ...iconRippleEffectsSx,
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
                }}>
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
                    className="blue-rule"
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
