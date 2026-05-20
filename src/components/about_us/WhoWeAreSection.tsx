import React, { useRef } from 'react';
import { alpha, Box, Container, Stack, Typography, useTheme } from '@mui/material';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import aboutimg from '../../assets/about-img1.jpg';
import { eyebrowSx, revealUp, sectionBgSx, sectionSx, staggerReveal } from '../../design';

const WhoWeAreSection: React.FC = () => {
    const theme = useTheme();
    const sectionRef = useRef<HTMLElement | null>(null);
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });
    const imageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-30, 30]);

    return (
        <Box
            ref={sectionRef}
            component="section"
            sx={{
                ...sectionSx,
                pt: { xs: 4, md: 6 },
                pb: { xs: 8, md: 10 },
                ...sectionBgSx(theme),
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' }, // Slightly more space for text to balance the tall image
                        gap: { xs: 6, md: 10 },
                        alignItems: 'center',
                    }}
                >
                    <Box
                        component={motion.div}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                        variants={staggerReveal}
                        sx={{ order: { xs: 2, md: 1 } }}
                    >
                        <Stack spacing={4}>
                            <motion.div variants={revealUp}>
                                <Typography component="span" sx={eyebrowSx}>
                                    WHO WE ARE
                                </Typography>
                            </motion.div>

                            <motion.div variants={revealUp}>
                                <Typography
                                    variant="h2"
                                    sx={{
                                        mt: 1,
                                        fontWeight: 800,
                                        letterSpacing: '-0.04em',
                                        lineHeight: 1.08,
                                        pb: 0.5,
                                        fontSize: { xs: '2.4rem', md: '3.8rem' },
                                        background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                        mb: 1,
                                    }}
                                >
                                    We Provide{' '}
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
                                        Technology Solutions
                                    </Box>
                                </Typography>
                            </motion.div>

                            <motion.div variants={revealUp}>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: 'text.secondary',
                                        fontSize: '1.05rem',
                                        lineHeight: 1.8,
                                    }}
                                >
                                    We are a team of highly seasoned tech enthusiasts, confident in our ability to deliver optimal solutions for our clients. With a wealth of experience and innovative thinking, we position ourselves as the ideal partner for your software requirements.
                                </Typography>
                            </motion.div>

                            <motion.div variants={revealUp}>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: 'text.secondary',
                                        fontSize: '1.05rem',
                                        lineHeight: 1.8,
                                    }}
                                >
                                    Central to our ethos is a commitment to continuous improvement and excellence through a dedicated learning agenda. We tackle challenges with unwavering determination, persisting until each problem is effectively resolved.
                                </Typography>
                            </motion.div>
                        </Stack>
                    </Box>

                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                            y: [0, -15, 0],
                            rotate: [-1, 1, -1]
                        }}
                        viewport={{ once: true }}
                        transition={{
                            opacity: { duration: 0.8 },
                            x: { duration: 0.8 },
                            y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                            rotate: { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
                        }}
                        sx={{ order: { xs: 1, md: 2 } }}
                    >
                        <Box
                            sx={{
                                position: 'relative',
                                borderRadius: '32px',
                                overflow: 'hidden',
                                aspectRatio: { xs: '4/3', md: '10/13' }, // Tall portrait aspect ratio
                                boxShadow: `0 40px 80px ${alpha(theme.palette.common.black, 0.5)}`,
                                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                                '&:hover': {
                                    boxShadow: `0 0 60px ${alpha(theme.palette.primary.main, 0.4)}, 0 50px 100px ${alpha(theme.palette.common.black, 0.6)}`,
                                    borderColor: alpha(theme.palette.primary.main, 0.5),
                                }
                            }}
                        >
                            <Box
                                component={motion.img}
                                style={{ y: imageY }}
                                src={aboutimg}
                                alt="Technology Solutions Team"
                                sx={{
                                    width: '100%',
                                    height: '130%',
                                    objectFit: 'cover',
                                    display: 'block',
                                    position: 'absolute',
                                    top: '-15%',
                                    left: 0,
                                    transition: 'transform 0.6s ease-out',
                                }}
                            />
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default WhoWeAreSection;
