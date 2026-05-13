import React from 'react';
import { Box, Typography, useTheme, alpha } from '@mui/material';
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

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, isLarge }) => {
    const theme = useTheme();

    return (
        <Box
            component={motion.div}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            sx={{
                display: 'flex',
                flexDirection: isLarge ? { xs: 'column', sm: 'row' } : 'column',
                alignItems: isLarge ? { xs: 'flex-start', sm: 'center' } : 'flex-start',
                position: 'relative',
                gap: isLarge ? 4 : 2,
                p: { xs: 3, md: isLarge ? 5 : 4 },
                borderRadius: '32px',
                ...glassCardSx(theme),
                backgroundColor: alpha(theme.palette.background.paper, 0.4),
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                height: '100%',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                '&:hover': {
                    borderColor: alpha(theme.palette.primary.main, 0.5),
                    boxShadow: `0 0 30px ${alpha(theme.palette.primary.main, 0.15)}, 0 20px 40px ${alpha(theme.palette.common.black, 0.4)}`,
                    '& .feature-icon-container': {
                        background: theme.palette.primary.main,
                        color: theme.palette.common.white,
                        transform: 'scale(1.1) rotate(15deg)', // Added rotation
                        boxShadow: `0 0 25px ${alpha(theme.palette.primary.main, 0.8)}`,
                    },
                    '& .feature-glow': {
                        opacity: 1,
                        transform: 'scale(1.2)',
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
                    background: `radial-gradient(circle at center, ${alpha(theme.palette.primary.main, 0.2)}, transparent 70%)`,
                    opacity: 0,
                    transition: 'all 0.6s ease',
                    pointerEvents: 'none',
                    zIndex: 0,
                    transform: 'scale(0.8)',
                }}
            />

            {/* Icon Container with Interaction */}
            <Box
                className="feature-icon-container"
                sx={{
                    width: isLarge ? 72 : 56,
                    height: isLarge ? 72 : 56,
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
                }}
            >
                {feature.icon}
            </Box>

            {/* Text Content */}
            <Box sx={{ zIndex: 1, position: 'relative' }}>
                <Typography
                    variant={isLarge ? "h4" : "h6"}
                    sx={{
                        fontWeight: 800,
                        mb: 1.5,
                        color: 'text.primary',
                        letterSpacing: '-0.01em',
                        fontSize: isLarge ? { xs: '1.5rem', md: '1.8rem' } : '1.25rem'
                    }}
                >
                    {feature.title}
                </Typography>
                <Typography
                    variant="body1"
                    sx={{
                        color: 'text.secondary',
                        lineHeight: 1.6,
                        fontSize: isLarge ? '1.1rem' : '0.95rem',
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
