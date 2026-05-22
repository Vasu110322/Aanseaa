import React, { useRef } from 'react';
import { alpha, Box, Container, Typography, useTheme, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import FeatureCard from './FeatureCard';
import { eyebrowSx, revealUp, sectionSx } from '../../design';

const features = [
    {
        number: '01',
        title: 'Global Experience',
        desc: 'A broad range of technological capabilities to provide solutions tailored to your company demands',
        icon: <PublicRoundedIcon sx={{ fontSize: 20 }} />,
    },
    {
        number: '02',
        title: 'Value for Results',
        desc: 'Getting the most out of your business with the least amount of time, money, and effort.',
        icon: <TrendingUpRoundedIcon sx={{ fontSize: 20 }} />,
    },
    {
        number: '03',
        title: 'High-Quality Results',
        desc: 'Enhancing the quality of everyday operations and management while lowering expenses.',
        icon: <VerifiedRoundedIcon sx={{ fontSize: 20 }} />,
    },
];

const WhyChooseUs: React.FC = () => {
    const theme = useTheme();
    const sectionRef = useRef<HTMLElement | null>(null);

    return (
        <Box
            ref={sectionRef}
            component="section"
            sx={{
                ...sectionSx,
                py: { xs: 4, md: 6 },
                backgroundColor: theme.palette.background.default,
                position: 'relative',
                zIndex: 1,
            }}
        >
            {/* Premium Mesh/Grid and Glow Background */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background: `
                        radial-gradient(circle at 50% 50%, ${alpha(theme.palette.primary.main, 0.07)}, transparent 65%),
                        linear-gradient(to right, rgba(255, 255, 255, 0.015) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255, 255, 255, 0.015) 1px, transparent 1px)
                    `,
                    backgroundSize: '100% 100%, 48px 48px, 48px 48px',
                    maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 40%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 40%, transparent 100%)',
                    opacity: 0.8,
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                {/* Section Header */}
                <Box
                    sx={{
                        textAlign: 'left',
                        mb: { xs: 4, md: 5 },
                        maxWidth: 850,
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Typography component="span" sx={[eyebrowSx, { mb: 2 }]}>
                            WHY CHOOSE US
                        </Typography>
                        <Typography
                            variant="h2"
                            sx={{
                                mt: 1,
                                fontWeight: 800,
                                letterSpacing: '-0.04em',
                                lineHeight: 1.08,
                                pb: 0.5,
                                fontSize: { xs: '2rem', sm: '2.5rem', md: '3.2rem' },
                                background: (theme) => `linear-gradient(120deg,${theme.palette.text.primary} 40%,${theme.palette.mode === 'light' ? '#7c3aed' : '#c084fc'} 100%)`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                mb: 2,
                            }}
                        >
                            Reasons to Choose{' '}
                            <Box
                                component="em"
                                sx={{
                                    display: 'inline',
                                    fontStyle: 'italic',
                                    fontWeight: 400,
                                    background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#7c3aed,#8b5cf6,#a78bfa)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                    backgroundSize: '200%',
                                    animation: 'shimmer 5s ease infinite',
                                    '@keyframes shimmer': {
                                        '0%': { backgroundPosition: '0%' },
                                        '100%': { backgroundPosition: '200%' },
                                    }
                                }}
                            >
                                Our Team
                            </Box>
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                color: 'text.secondary',
                                fontSize: { xs: '0.9rem', md: '1rem' },
                                maxWidth: 550,
                            }}
                        >
                            We combine innovation with expertise to deliver exceptional results
                            that propel your business forward.
                        </Typography>
                    </motion.div>
                </Box>

                {/* Uniform 3-Column Features Grid */}
                <Grid container spacing={2.5} sx={{ mb: 0 }}>
                    {features.map((feature, idx) => (
                        <Grid size={{ xs: 12, sm: 4 }} sx={{ display: 'flex' }} key={idx}>
                            <motion.div
                                variants={revealUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15 }}
                                style={{ width: '100%' }}
                            >
                                {/* Passing isLarge={false} so they are uniformly compact vertical cards */}
                                <FeatureCard feature={feature} isLarge={false} />
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>

            </Container>
        </Box>
    );
};

export default WhyChooseUs;
