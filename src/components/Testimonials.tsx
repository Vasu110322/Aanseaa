import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Container, Avatar } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import StarIcon from '@mui/icons-material/Star';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { eyebrowSx } from '../design';

// ── Testimonials Original Data ────────────────────────────────────────────────
const testimonials = [
  {
    name: 'Floyd Miles',
    role: 'VP, Marketing',
    rating: 4.5,
    text: 'Aanseaa transformed our data infrastructure completely. Their team delivered practical AI solutions that drove measurable business outcomes from day one.',
    avatar: 'FM',
    color: '#7C3AED',
  },
  {
    name: 'Robert Fox',
    role: 'CTO, FinTech Corp',
    rating: 4.5,
    text: 'Following up on complex data pipelines is so seamless now. The automation and cloud sync features save us hours every week.',
    avatar: 'RF',
    color: '#9B59B6',
  },
  {
    name: 'Brooklyn Simmons',
    role: 'Head of Engineering',
    rating: 4,
    text: "Sharing our data through Aanseaa's enterprise platform is effortless. The QR-code integrations and API suite are best-in-class.",
    avatar: 'BS',
    color: '#6366F1',
  },
  {
    name: 'Esther Howard',
    role: 'Data Scientist',
    rating: 5,
    text: "What sets Aanseaa apart is their deep understanding of real-world business constraints. Their solutions are not just technically sound — they're practical.",
    avatar: 'EH',
    color: '#8B5CF6',
  },
  {
    name: 'Jenny Wilson',
    role: 'Product Manager',
    rating: 4.5,
    text: 'The tagging, filtering, and analytics dashboards are brilliant. I can quickly find insights by skill, industry, or event — everything is now structured and accessible.',
    avatar: 'JW',
    color: '#A855F7',
  },
  {
    name: 'Cameron Williamson',
    role: 'CEO, RetailChain',
    rating: 4,
    text: 'Aanseaa completely changed how we manage our customer data. Their scanning and cloud sync feature is a lifesaver for retail professionals.',
    avatar: 'CW',
    color: '#7C3AED',
  },
];

const testimonials2 = [
  {
    name: 'Marvin McKinney',
    role: 'Operations Lead',
    rating: 4,
    text: 'Aanseaa completely changed how I manage my contacts. Their enterprise tools helped us save hours every week. Clean design, powerful features, and super easy to use.',
    avatar: 'MM',
    color: '#6366F1',
  },
  {
    name: 'Leslie Alexander',
    role: 'Healthcare Analyst',
    rating: 4.5,
    text: "I lost several months of patient data due to a system failure, but Aanseaa's cloud backup had everything covered. A true lifesaver for professionals.",
    avatar: 'LA',
    color: '#8B5CF6',
  },
  {
    name: 'Darrell Steward',
    role: 'Enterprise Architect',
    rating: 4.5,
    text: 'The tagging and filtering in Aanseaa are brilliant. I can quickly find contacts by skill, industry, or event. My entire network is now structured and accessible.',
    avatar: 'DS',
    color: '#A855F7',
  },
  {
    name: 'Savannah Nguyen',
    role: 'Banking Consultant',
    rating: 5,
    text: 'The security and compliance features gave us the confidence to migrate our entire data stack to Aanseaa. A game changer for regulated industries.',
    avatar: 'SN',
    color: '#7C3AED',
  },
  {
    name: 'Wade Warren',
    role: 'Cloud Architect',
    rating: 4,
    text: "Aanseaa is more than a data platform — it's a complete business intelligence solution. From strategy to execution, they stay focused on measurable results.",
    avatar: 'WW',
    color: '#9B59B6',
  },
  {
    name: 'Kristin Watson',
    role: 'E-Commerce Director',
    rating: 4.5,
    text: 'The integration with our existing stack was surprisingly smooth. Aanseaa\'s team was responsive, knowledgeable, and delivered ahead of schedule.',
    avatar: 'KW',
    color: '#6366F1',
  },
];

// Combine all 12 original reviews into a single list
const allTestimonials = [...testimonials, ...testimonials2];

// Triplicate the combined array to create a seamless infinite scrolling loop
const duplicatedTestimonials = [...allTestimonials, ...allTestimonials, ...allTestimonials];

// ── Star Rating Component ───────────────────────────────────────────────────
const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<StarIcon key={i} sx={{ fontSize: 14, color: '#7C3AED' }} />);
    } else if (rating >= i - 0.5) {
      stars.push(<StarHalfIcon key={i} sx={{ fontSize: 14, color: '#7C3AED' }} />);
    } else {
      stars.push(<StarBorderIcon key={i} sx={{ fontSize: 14, color: 'rgba(124, 58, 237, 0.3)' }} />);
    }
  }
  return <Box sx={{ display: 'flex', gap: '2px', mt: 0.5 }}>{stars}</Box>;
};

// ── Single Testimonial Card ──────────────────────────────────────────────────
const TestimonialCard: React.FC<{
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
  color: string;
}> = ({ name, role, rating, text, avatar, color }) => (
  <Box
    sx={{
      p: 2.6,
      borderRadius: '20px',
      border: '1px solid',
      borderColor: 'divider',
      backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.65)' : 'rgba(15, 15, 15, 0.52)',
      backdropFilter: 'blur(16px)',
      position: 'relative',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      cursor: 'default',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      gap: 1.6,
      '&:hover': {
        transform: 'translateY(-5px)',
        borderColor: 'rgba(124, 58, 237, 0.4)',
        boxShadow: '0 16px 40px rgba(124, 58, 237, 0.12)',
        backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(20, 20, 20, 0.72)',
        '& .card-glow': { opacity: 0.12 }
      },
    }}
  >
    {/* Spotlight Glow Overlay */}
    <Box
      className="card-glow"
      sx={{
        position: 'absolute',
        inset: 0,
        borderRadius: 'inherit',
        background: 'radial-gradient(circle at 50% 50%, #7C3AED, transparent 65%)',
        opacity: 0,
        pointerEvents: 'none',
        transition: 'opacity 0.4s ease',
        zIndex: 0
      }}
    />

    <Box sx={{ zIndex: 1, position: 'relative' }}>
      {/* Header Row: Avatar, Name, Role Info */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar
            sx={{
              width: 42,
              height: 42,
              backgroundColor: color,
              fontSize: '0.8rem',
              fontWeight: 700,
              border: '2px solid rgba(124, 58, 237, 0.25)',
              boxShadow: `0 4px 10px ${color}20`
            }}
          >
            {avatar}
          </Avatar>
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: 'text.primary', lineHeight: 1.2 }}>
              {name}
            </Typography>
            <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary' }}>
              {role}
            </Typography>
          </Box>
        </Box>
        <StarRating rating={rating} />
      </Box>

      {/* Review Text */}
      <Typography
        sx={{
          fontSize: '0.86rem',
          color: 'text.primary',
          lineHeight: 1.6,
        }}
      >
        "{text}"
      </Typography>
    </Box>
  </Box>
);

// ── Animated Counter Component ───────────────────────────────────────────────
interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, decimals = 0, suffix = '', duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { margin: "-50px 0px" });
  const countRef = useRef(0);
  countRef.current = count;

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const startValue = countRef.current;
    const targetValue = isInView ? value : 0;
    const valueDifference = targetValue - startValue;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / 1000;
      const progressPercentage = Math.min(progress / duration, 1);
      const easedProgress = progressPercentage * (2 - progressPercentage);
      const currentValue = startValue + easedProgress * valueDifference;
      setCount(currentValue);

      if (progress < duration) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(targetValue);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isInView, value, duration]);

  return <span ref={ref}>{count.toFixed(decimals)}{suffix}</span>;
};

// ── Main Testimonials Component ──────────────────────────────────────────────
const Testimonials: React.FC = () => {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 14 },
        backgroundColor: 'transparent',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Aurora / Blurred Gradient Orbs */}
      <Box sx={{
        position: 'absolute',
        top: '20%',
        left: '5%',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, transparent 70%)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
        zIndex: 1
      }} />
      <Box sx={{
        position: 'absolute',
        bottom: '15%',
        right: '5%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(79, 70, 229, 0.06) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
        zIndex: 1
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '4fr 6fr' },
          gap: { xs: 6, md: 8 },
          alignItems: 'center'
        }}>

          {/* ── Left Content Section (40% width) ── */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
          >
            <Typography
              component="span"
              sx={eyebrowSx}
            >
              Client Reviews
            </Typography>

            <Typography
              variant="h2"
              sx={{
                mt: 1,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1.08,
                pb: 0.5,
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3.2rem' },
                color: 'text.primary',
                mb: 2.5,
                textAlign: 'left',
              }}
            >
              Voices Behind
              <br />
              Our{' '}
              <Box
                component="em"
                sx={{
                  display: 'inline',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  backgroundSize: '200%',
                  animation: 'shimmer 5s ease infinite',
                  pr: '0.08em',
                  '@keyframes shimmer': {
                    '0%': { backgroundPosition: '0%' },
                    '100%': { backgroundPosition: '200%' },
                  },
                }}
              >
                Success
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: '1.02rem',
                color: 'text.secondary',
                lineHeight: 1.7,
                textAlign: 'left',
                mb: 4
              }}
            >
              Our clients’ success stories reflect our commitment to innovation, quality, and delivering technology solutions that create measurable business impact.
            </Typography>

            {/* Premium Live Stats Grid */}
            <Box sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: { xs: 2, sm: 3 },
              width: '100%',
              maxWidth: '280px',
              mb: 5,
              borderTop: '1px solid divider',
              pt: 4
            }}>
              <Box>
                <Typography sx={{ fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.1rem' }, fontWeight: 900, color: '#7C3AED', lineHeight: 1 }}>
                  <AnimatedCounter value={99.8} decimals={1} suffix="%" />
                </Typography>
                <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary', mt: 0.8, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>
                  Satisfaction
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.1rem' }, fontWeight: 900, color: '#7C3AED', lineHeight: 1 }}>
                  <AnimatedCounter value={150} decimals={0} suffix="+" />
                </Typography>
                <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary', mt: 0.8, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>
                  Deployments
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* ── Right Testimonials Section (60% width) ── */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            sx={{
              position: 'relative',
              height: { xs: 450, md: 560 },
              overflow: 'hidden',
              // Premium Fade Masking at Top and Bottom
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          >
            {/* Infinite Vertical Scrolling Track */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                animation: 'scrollUpVertical 40s linear infinite',
                '&:hover': {
                  animationPlayState: 'paused'
                },
                '@keyframes scrollUpVertical': {
                  '0%': { transform: 'translateY(0)' },
                  '100%': { transform: 'translateY(-33.333%)' }
                }
              }}
            >
              {duplicatedTestimonials.map((item, idx) => (
                <TestimonialCard key={`${item.name}-${idx}`} {...item} />
              ))}
            </Box>
          </Box>

        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials;
