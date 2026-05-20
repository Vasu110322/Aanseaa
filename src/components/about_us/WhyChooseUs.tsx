import React, { useRef } from 'react';
import { alpha, Box, Container, Typography, useTheme, Grid } from '@mui/material';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import FeatureCard from './FeatureCard';
import whychoose1 from '../../assets/img.jpg';
import { eyebrowSx, revealUp, sectionSx } from '../../design';

const features = [
    {
        number: '01',
        title: 'Global Experience',
        desc: 'Broad technological capabilities tailored to your specific demands.',
        icon: <PublicRoundedIcon sx={{ fontSize: 24 }} />,
    },
    {
        number: '02',
        title: 'Value for Results',
        desc: 'Maximum output with efficient use of time, money, and effort.',
        icon: <TrendingUpRoundedIcon sx={{ fontSize: 24 }} />,
    },
    {
        number: '03',
        title: 'High-Quality Results',
        desc: 'Enhancing operations while actively lowering expenses.',
        icon: <VerifiedRoundedIcon sx={{ fontSize: 24 }} />,
    },
];

const WhyChooseUs: React.FC = () => {
    const theme = useTheme();
    const sectionRef = useRef<HTMLElement | null>(null);
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const imageY = useTransform(
        scrollYProgress,
        [0, 1],
        shouldReduceMotion ? [0, 0] : [50, -50]
    );

    return (
        <Box
            ref={sectionRef}
            component="section"
            sx={{
                ...sectionSx,
                py: { xs: 8, md: 10 },
                backgroundColor: theme.palette.background.default,
                position: 'relative',
                zIndex: 1,
            }}
        >
            <Box
                sx={{
                    position: 'absolute',
                    top: '10%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80%',
                    height: '60%',
                    background: `radial-gradient(circle at center, ${alpha(theme.palette.primary.main, 0.05)}, transparent 70%)`,
                    filter: 'blur(120px)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <Box
                    sx={{
                        textAlign: 'center',
                        mb: { xs: 6, md: 8 },
                        maxWidth: 800,
                        mx: 'auto',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Typography component="span" sx={eyebrowSx}>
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
                                fontSize: { xs: '2.5rem', md: '4rem' },
                                background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                mb: 3,
                            }}
                        >
                            Reasons to Choose{' '}
                            <Box
                                component="em"
                                sx={{
                                    display: 'inline',
                                    fontStyle: 'italic',
                                    fontWeight: 400,
                                    background: 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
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
                                fontSize: '1.1rem',
                                maxWidth: 600,
                                mx: 'auto',
                            }}
                        >
                            We combine innovation with expertise to deliver exceptional results
                            that propel your business forward.
                        </Typography>
                    </motion.div>
                </Box>

                <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
                    <Grid size={{ xs: 12, md: 7 }} sx={{ order: { xs: 2, md: 1 } }}>
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 3,
                                height: '100%',
                            }}
                        >
                            <motion.div
                                variants={revealUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                <FeatureCard feature={features[0]} isLarge />
                            </motion.div>

                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12, sm: 6 }} sx={{ display: 'flex' }}>
                                    <motion.div
                                        variants={revealUp}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 }}
                                        style={{ width: '100%' }}
                                    >
                                        <FeatureCard feature={features[1]} />
                                    </motion.div>
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }} sx={{ display: 'flex' }}>
                                    <motion.div
                                        variants={revealUp}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 }}
                                        style={{ width: '100%' }}
                                    >
                                        <FeatureCard feature={features[2]} />
                                    </motion.div>
                                </Grid>
                            </Grid>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex', order: { xs: 1, md: 2 } }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{
                                opacity: 1,
                                scale: 1,
                                y: [0, -15, 0],
                                rotate: [0, 1, 0]
                            }}
                            viewport={{ once: true }}
                            transition={{
                                opacity: { duration: 0.8 },
                                scale: { duration: 0.8 },
                                y: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
                                rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                            }}
                            style={{ width: '100%' }}
                        >
                            <Box
                                sx={{
                                    height: '100%',
                                    minHeight: { xs: 320, md: 480 },
                                    borderRadius: '32px',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                                    boxShadow: `0 20px 40px ${alpha('#000', 0.2)}`,
                                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                                    '&:hover': {
                                        boxShadow: `0 0 50px ${alpha(theme.palette.primary.main, 0.35)}, 0 30px 60px ${alpha('#000', 0.4)}`,
                                        borderColor: alpha(theme.palette.primary.main, 0.4),
                                        '& img': {
                                            transform: 'scale(1.1)',
                                        },
                                    },
                                }}
                            >
                                <Box
                                    component={motion.img}
                                    style={{ y: imageY }}
                                    src={whychoose1}
                                    alt="Partnership"
                                    sx={{
                                        width: '100%',
                                        height: '140%',
                                        objectFit: 'cover',
                                        position: 'absolute',
                                        top: '-20%',
                                        left: 0,
                                        transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
                                        willChange: 'transform',
                                    }}
                                />
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: `linear-gradient(to top, ${alpha(theme.palette.background.default, 0.8)}, transparent)`,
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        p: 4,
                                    }}
                                >
                                    <Typography
                                        variant="h5"
                                        sx={{
                                            fontWeight: 800,
                                            color: 'text.primary',
                                        }}
                                    >
                                        Trusted Partnership
                                    </Typography>
                                </Box>
                            </Box>
                        </motion.div>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default WhyChooseUs;
