import React, { useRef } from 'react';
import { alpha, Box, Container, Typography, useTheme } from '@mui/material';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import solarsys from '../../assets/solarsys.png';
import microfix from '../../assets/microfix.png';
import { eyebrowSx, gradientTextSx, revealUp, sectionSx, staggerReveal } from '../../design';

const companies = [
    {
        title: 'SolarSys Innovation',
        desc: 'A bunch of technically enthusiastic, widely experience, logically focused group of professionals –that pretty much summarizes team SolarSys We are ever re-inventing ourselves in terms of technology, and eager to help out customers in achieving the digital transformation which they wish for. All in all, we strive ourselves to be the best technological partner our clients wish for.',
        image: solarsys,
        accent: '#FFC107', // Sun-Gold Yellow
        link: 'https://solarsystek.com/',
    },
    {
        title: 'Microflix Solutions',
        desc: 'We are located in Akron, OH. 25+ years of experience in the IT industry and helping various industry client on their IT needs. We currently offer solutions in system planning, 2 tier, Multi tier applications, Cloud migrations and Staff augmentation in the solution areas.',
        image: microfix,
        accent: '#8B5CF6', // Vibrant Violet
        link: 'https://www.microflixsolutions.com/',
    },
];

const CompanyCard: React.FC<{ company: typeof companies[0], index: number }> = ({ company, index }) => {
    const theme = useTheme();
    const cardRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ['start end', 'end start']
    });

    const springScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    // Parallax effects - reduced zoom to prevent cropping
    const imgScale = useTransform(springScroll, [0, 1], [1.02, 1]);
    const contentY = useTransform(springScroll, [0, 1], shouldReduceMotion ? [0, 0] : [60, -60]);

    return (
        <Box
            ref={cardRef}
            sx={{
                position: 'relative',
                minHeight: { xs: 'auto', md: 500 },
                display: 'flex',
                alignItems: 'center',
                mb: { xs: 4, md: 6 },
            }}
        >
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    gap: { xs: 4, md: 10 },
                    alignItems: 'center',
                    width: '100%',
                }}
            >
                {/* Imagery Side */}
                <Box
                    sx={{
                        order: { xs: 1, md: index % 2 === 0 ? 1 : 2 },
                        position: 'relative',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                            y: [0, -12, 0],
                            rotate: [0, index % 2 === 0 ? 1 : -1, 0]
                        }}
                        viewport={{ once: true }}
                        transition={{
                            opacity: { duration: 1 },
                            x: { duration: 1 },
                            y: { duration: 2.5 + index * 0.5, repeat: Infinity, ease: "easeInOut" },
                            rotate: { duration: 3.5 + index * 0.5, repeat: Infinity, ease: "easeInOut" }
                        }}
                    >
                        <Box
                            component={motion.div}
                            whileHover="hover"
                            sx={{
                                position: 'relative',
                                borderRadius: '32px',
                                overflow: 'hidden',
                                aspectRatio: '16/10',
                                boxShadow: `0 40px 80px -20px ${alpha(theme.palette.common.black, 0.6)}`,
                                border: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,
                                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                                cursor: 'pointer',
                                '&:hover': {
                                    borderColor: alpha(company.accent, 0.5),
                                    boxShadow: `0 0 60px ${alpha(company.accent, 0.35)}, 0 40px 80px ${alpha(theme.palette.common.black, 0.6)}`,
                                },
                            }}
                        >
                            <Box
                                component={motion.img}
                                variants={{
                                    hover: { scale: 1.1 }
                                }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                style={{ scale: imgScale }}
                                src={company.image}
                                alt={company.title}
                                className="company-image"
                                sx={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    display: 'block',
                                }}
                            />
                            <Box
                                sx={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: `linear-gradient(to top, ${alpha(theme.palette.common.black, 0.4)} 0%, transparent 60%)`,
                                    pointerEvents: 'none',
                                }}
                            />
                        </Box>
                    </motion.div>
                </Box>

                {/* Content Side */}
                <Box
                    sx={{
                        order: { xs: 2, md: index % 2 === 0 ? 2 : 1 },
                    }}
                >
                    <motion.div
                        style={{ y: contentY }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerReveal}
                    >
                        <motion.div variants={revealUp}>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 900,
                                    fontSize: { xs: '2.5rem', md: '3.8rem' },
                                    color: 'text.primary',
                                    mb: 3,
                                    lineHeight: 1,
                                    letterSpacing: '-0.03em',
                                }}
                            >
                                {company.title.split(' ')[0]}{' '}
                                <Box
                                    component="span"
                                    sx={{
                                        background: `linear-gradient(135deg, ${company.accent} 0%, ${alpha(company.accent, 0.7)} 50%, ${alpha(company.accent, 0.4)} 100%)`,
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                        display: 'inline',
                                    }}
                                >
                                    {company.title.split(' ').slice(1).join(' ')}
                                </Box>
                            </Typography>
                        </motion.div>

                        <motion.div variants={revealUp}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 5 }}>
                                {/* Animated Vertical Accent Line */}
                                <Box
                                    sx={{
                                        width: '3px',
                                        alignSelf: 'stretch',
                                        bgcolor: alpha(company.accent, 0.15),
                                        mr: 4,
                                        borderRadius: '999px',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        '&::after': {
                                            content: '""',
                                            position: 'absolute',
                                            top: '-100%',
                                            left: 0,
                                            width: '100%',
                                            height: '50%',
                                            background: `linear-gradient(to bottom, transparent, ${company.accent}, transparent)`,
                                            animation: 'pulse 3s infinite ease-in-out',
                                        },
                                        '@keyframes pulse': {
                                            '0%': { top: '-100%' },
                                            '100%': { top: '100%' }
                                        }
                                    }}
                                />
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: 'text.secondary',
                                        fontSize: '1.15rem',
                                        lineHeight: 1.8,
                                        opacity: 0.8,
                                        maxWidth: 520,
                                    }}
                                >
                                    {company.desc}
                                </Typography>
                            </Box>
                        </motion.div>

                        <motion.div variants={revealUp}>
                            <Box
                                component="a"
                                href={company.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    color: company.accent,
                                    fontWeight: 800,
                                    fontSize: '0.9rem',
                                    letterSpacing: 2,
                                    cursor: 'pointer',
                                    textTransform: 'uppercase',
                                    textDecoration: 'none',
                                    '&:hover': {
                                        '& .link-bar': {
                                            width: 50,
                                        }
                                    }
                                }}
                            >
                                <motion.span whileHover={{ x: 5 }} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    Learn More
                                    <Box className="link-bar" sx={{ width: 30, height: 2, bgcolor: company.accent, transition: 'width 0.3s ease' }} />
                                </motion.span>
                            </Box>
                        </motion.div>
                    </motion.div>
                </Box>
            </Box>
        </Box>
    );
};

const GroupCompanies: React.FC = () => {
    const theme = useTheme();

    return (
        <Box
            component="section"
            sx={{
                ...sectionSx,
                py: { xs: 8, md: 10 },
                bgcolor: '#000000',
            }}
        >
            <Container maxWidth="lg">
                {/* Section Header */}
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 }, maxWidth: 1000, mx: 'auto' }}>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerReveal}
                    >
                        <motion.div variants={revealUp}>
                            <Typography component="span" sx={eyebrowSx}>
                                OUR NETWORKS
                            </Typography>
                        </motion.div>
                        <motion.div variants={revealUp}>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 900,
                                    fontSize: { xs: '2.8rem', md: '4.8rem' },
                                    color: 'text.primary',
                                    lineHeight: 1,
                                    letterSpacing: '-0.04em',
                                }}
                            >
                                Partnering for <Box component="span" sx={gradientTextSx(theme)}>Excellence</Box>
                            </Typography>
                        </motion.div>
                    </motion.div>
                </Box>

                <Box>
                    {companies.map((company, index) => (
                        <CompanyCard key={company.title} company={company} index={index} />
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default GroupCompanies;
