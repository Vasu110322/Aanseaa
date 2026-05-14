import React, { useRef } from 'react';
import { Box, Typography, Container, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import StarIcon from '@mui/icons-material/Star';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

export interface TestimonialsProps {
  quote?: string;
  author?: string;
  company?: string;
}

// ── testimonial data ──────────────────────────────────────────────────────────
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
    text: 'Sharing our data through Aanseaa\'s enterprise platform is effortless. The QR-code integrations and API suite are best-in-class.',
    avatar: 'BS',
    color: '#6366F1',
  },
  {
    name: 'Esther Howard',
    role: 'Data Scientist',
    rating: 5,
    text: 'What sets Aanseaa apart is their deep understanding of real-world business constraints. Their solutions are not just technically sound — they\'re practical.',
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
    text: 'I lost several months of patient data due to a system failure, but Aanseaa\'s cloud backup had everything covered. A true lifesaver for professionals.',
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
    text: 'Aanseaa is more than a data platform — it\'s a complete business intelligence solution. From strategy to execution, they stay focused on measurable results.',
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

// ── star renderer ─────────────────────────────────────────────────────────────
const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<StarIcon key={i} sx={{ fontSize: 16, color: '#7C3AED' }} />);
    } else if (rating >= i - 0.5) {
      stars.push(<StarHalfIcon key={i} sx={{ fontSize: 16, color: '#7C3AED' }} />);
    } else {
      stars.push(<StarBorderIcon key={i} sx={{ fontSize: 16, color: 'rgba(124, 58, 237, 0.3)' }} />);
    }
  }
  return <Box sx={{ display: 'flex', gap: '1px', mt: 0.5 }}>{stars}</Box>;
};

// ── single testimonial card ────────────────────────────────────────────────────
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
      flexShrink: 0,
      width: { xs: 224, sm: 256, md: 272 },
      mx: 1.5,
      p: 2.8,
      borderRadius: '24px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      backgroundColor: '#111111',
      position: 'relative',
      transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.4s ease, box-shadow 0.4s ease',
      cursor: 'default',
      '&:hover': {
        transform: 'translateY(-8px)',
        borderColor: 'rgba(124, 58, 237, 0.4)',
        boxShadow: '0 16px 48px rgba(124, 58, 237, 0.12)',
      },
    }}
  >
    {/* Quote icon */}
    <FormatQuoteIcon
      sx={{
        position: 'absolute',
        top: 20,
        right: 20,
        fontSize: 28,
        color: 'rgba(124, 58, 237, 0.2)',
        transform: 'scaleX(-1)',
      }}
    />

    {/* Avatar + Name */}
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.6 }}>
      <Avatar
        sx={{
          width: 48,
          height: 48,
          backgroundColor: color,
          fontSize: '0.85rem',
          fontWeight: 700,
          border: '2px solid rgba(124, 58, 237, 0.2)',
        }}
      >
        {avatar}
      </Avatar>
      <Box>
        <Typography
          sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff', lineHeight: 1.2 }}
        >
          {name}
        </Typography>
        <Typography sx={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)' }}>
          {role}
        </Typography>
      </Box>
    </Box>

    {/* Stars */}
    <StarRating rating={rating} />

    {/* Quote text */}
    <Typography
      sx={{
        mt: 2,
        fontSize: '0.9rem',
        color: 'rgba(255,255,255,0.6)',
        lineHeight: 1.7,
        display: '-webkit-box',
        WebkitLineClamp: 4,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}
    >
      {text}
    </Typography>
  </Box>
);

// ── marquee row ───────────────────────────────────────────────────────────────
const MarqueeRow: React.FC<{
  items: typeof testimonials;
  direction?: 'left' | 'right';
  speed?: number;
}> = ({ items, direction = 'left', speed = 40 }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  // We duplicate items 3× so the loop is seamless
  const repeated = [...items, ...items, ...items];
  const totalCards = items.length;
  // Each card width + margin: ~355px (340 + 2*15 margin)
  const cardWidth = 355;
  const duration = (totalCards * cardWidth) / speed;

  const animationName = direction === 'left' ? 'marqueeLeft' : 'marqueeRight';

  return (
    <Box
      sx={{
        overflow: 'hidden',
        width: '100%',
        position: 'relative',
        py: 4, // Add vertical padding to prevent hover translation/shadow from being clipped
        // Fade edges
        maskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        '&:hover .marquee-track': {
          animationPlayState: 'paused',
        },
      }}
    >
      <Box
        ref={trackRef}
        className="marquee-track"
        sx={{
          display: 'flex',
          alignItems: 'stretch',
          animation: `${animationName} ${duration}s linear infinite`,
          width: 'max-content',
          '@keyframes marqueeLeft': {
            '0%': { transform: 'translateX(0)' },
            '100%': { transform: `translateX(-${totalCards * cardWidth}px)` },
          },
          '@keyframes marqueeRight': {
            '0%': { transform: `translateX(-${totalCards * cardWidth}px)` },
            '100%': { transform: 'translateX(0)' },
          },
        }}
      >
        {repeated.map((item, idx) => (
          <TestimonialCard key={`${item.name}-${idx}`} {...item} />
        ))}
      </Box>
    </Box>
  );
};

// ── main component ─────────────────────────────────────────────────────────────
const Testimonials: React.FC<TestimonialsProps> = () => {
  return (
    <Box
      sx={{
        py: { xs: 6.4, md: 9.6 },
        backgroundColor: '#000000',
        overflow: 'hidden',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 0%, rgba(124, 58, 237, 0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg">
        {/* Section header — left-aligned */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            mb: { xs: 3.2, md: 4.8 },
          }}
        >
          {/* Left column: all text */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <Typography
              component="span"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2.2,
                py: 0.7,
                mb: 2.4,
                borderRadius: '999px',
                border: '1px solid rgba(167,139,250,0.28)',
                background: 'rgba(124,58,237,0.10)',
                color: '#a78bfa',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#a78bfa',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    inset: -3,
                    borderRadius: '50%',
                    border: '1.5px solid #a78bfa',
                    animation: 'pring 2s ease-out infinite',
                  },
                  '@keyframes pring': {
                    '0%': { transform: 'scale(1)', opacity: 0.7 },
                    '70%': { transform: 'scale(2.4)', opacity: 0 },
                    '100%': { opacity: 0 },
                  },
                }}
              />
              CLIENT REVIEWS
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.2rem', md: '3rem' },
                lineHeight: 1.08,
                letterSpacing: '-0.04em',
                mb: 2,
                pb: 0.5,
                textAlign: 'left',
                background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              What Our Clients Say{' '}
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
                  pr: '0.08em',
                  '@keyframes shimmer': {
                    '0%': { backgroundPosition: '0%' },
                    '100%': { backgroundPosition: '200%' },
                  },
                }}
              >
                About Us
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: '1.1rem',
                color: '#999999',
                lineHeight: 1.7,
                textAlign: 'left',
              }}
            >
              Trusted by industry leaders across retail, healthcare, banking, and e-commerce.
            </Typography>
          </Box>
          {/* Right column: intentionally empty */}
          <Box />
        </Box>
      </Container>

      {/* Marquee rows — full bleed, no container constraint */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.4 }}>
        <MarqueeRow items={testimonials} direction="left" speed={38} />
        <MarqueeRow items={testimonials2} direction="right" speed={32} />
      </Box>
    </Box>
  );
};

export default Testimonials;
