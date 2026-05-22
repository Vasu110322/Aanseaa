import React from 'react';
import { alpha, Box, Container, Stack, Typography, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import aboutimg from '../../assets/about-img1.jpg';
import { eyebrowSx, revealUp, sectionBgSx, sectionSx, staggerReveal } from '../../design';

const WhoWeAreSection: React.FC = () => {
    const theme = useTheme();

    return (
        <Box
            component="section"
            sx={{
                ...sectionSx,
                py: { xs: 4, md: 6 },
                ...sectionBgSx(theme),
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1.4fr 0.6fr' }, // More space for text to reduce image size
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
                        <Stack spacing={2.5}>
                            <motion.div variants={revealUp}>
                                <Typography component="span" sx={[eyebrowSx, { mb: 0 }]}>
                                    WHO WE ARE
                                </Typography>
                            </motion.div>

                            <motion.div variants={revealUp}>
                                <Typography
                                    variant="h2"
                                    sx={{
                                        mt: 0,
                                        fontWeight: 800,
                                        letterSpacing: '-0.04em',
                                        lineHeight: 1.08,
                                        pb: 0.5,
                                        fontSize: { xs: '2rem', sm: '2.5rem', md: '3.2rem' },
                                        background: (theme) => `linear-gradient(120deg,${theme.palette.text.primary} 40%,${theme.palette.mode === 'light' ? '#7c3aed' : '#c084fc'} 100%)`,
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                        mb: 0,
                                    }}
                                >
                                    Where{' '}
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
                                        Innovation
                                    </Box>{' '}
                                    Meets{' '}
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
                                        Intelligence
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
                                    We create modern digital solutions that blend creativity, technology, and AI-driven innovation to help businesses grow in an evolving digital world. Our focus is on building smart, scalable, and future-ready experiences that deliver real impact.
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
                                    As a service-based company, we are committed to innovation, quality, and customer success. Through strategic thinking and modern technologies, we transform ideas into meaningful digital solutions that drive long-term business value.
                                </Typography>
                            </motion.div>
                        </Stack>
                    </Box>

                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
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
                                component="img"
                                src={aboutimg}
                                alt="Technology Solutions Team"
                                sx={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    display: 'block',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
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
