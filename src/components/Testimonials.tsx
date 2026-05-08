import React, { useRef } from 'react';
import { Box, Typography, Container, Avatar } from '@mui/material';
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
    color: '#7B68EE',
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
    color: '#3498DB',
  },
  {
    name: 'Esther Howard',
    role: 'Data Scientist',
    rating: 5,
    text: 'What sets Aanseaa apart is their deep understanding of real-world business constraints. Their solutions are not just technically sound — they\'re practical.',
    avatar: 'EH',
    color: '#1ABC9C',
  },
  {
    name: 'Jenny Wilson',
    role: 'Product Manager',
    rating: 4.5,
    text: 'The tagging, filtering, and analytics dashboards are brilliant. I can quickly find insights by skill, industry, or event — everything is now structured and accessible.',
    avatar: 'JW',
    color: '#E74C3C',
  },
  {
    name: 'Cameron Williamson',
    role: 'CEO, RetailChain',
    rating: 4,
    text: 'Aanseaa completely changed how we manage our customer data. Their scanning and cloud sync feature is a lifesaver for retail professionals.',
    avatar: 'CW',
    color: '#F39C12',
  },
];

const testimonials2 = [
  {
    name: 'Marvin McKinney',
    role: 'Operations Lead',
    rating: 4,
    text: 'Aanseaa completely changed how I manage my contacts. Their enterprise tools helped us save hours every week. Clean design, powerful features, and super easy to use.',
    avatar: 'MM',
    color: '#E67E22',
  },
  {
    name: 'Leslie Alexander',
    role: 'Healthcare Analyst',
    rating: 4.5,
    text: 'I lost several months of patient data due to a system failure, but Aanseaa\'s cloud backup had everything covered. A true lifesaver for professionals.',
    avatar: 'LA',
    color: '#27AE60',
  },
  {
    name: 'Darrell Steward',
    role: 'Enterprise Architect',
    rating: 4.5,
    text: 'The tagging and filtering in Aanseaa are brilliant. I can quickly find contacts by skill, industry, or event. My entire network is now structured and accessible.',
    avatar: 'DS',
    color: '#2980B9',
  },
  {
    name: 'Savannah Nguyen',
    role: 'Banking Consultant',
    rating: 5,
    text: 'The security and compliance features gave us the confidence to migrate our entire data stack to Aanseaa. A game changer for regulated industries.',
    avatar: 'SN',
    color: '#8E44AD',
  },
  {
    name: 'Wade Warren',
    role: 'Cloud Architect',
    rating: 4,
    text: 'Aanseaa is more than a data platform — it\'s a complete business intelligence solution. From strategy to execution, they stay focused on measurable results.',
    avatar: 'WW',
    color: '#16A085',
  },
  {
    name: 'Kristin Watson',
    role: 'E-Commerce Director',
    rating: 4.5,
    text: 'The integration with our existing stack was surprisingly smooth. Aanseaa\'s team was responsive, knowledgeable, and delivered ahead of schedule.',
    avatar: 'KW',
    color: '#C0392B',
  },
];

// ── star renderer ─────────────────────────────────────────────────────────────
const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<StarIcon key={i} sx={{ fontSize: 16, color: '#65D8C4' }} />);
    } else if (rating >= i - 0.5) {
      stars.push(<StarHalfIcon key={i} sx={{ fontSize: 16, color: '#65D8C4' }} />);
    } else {
      stars.push(<StarBorderIcon key={i} sx={{ fontSize: 16, color: 'rgba(101,216,196,0.35)' }} />);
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
      width: { xs: 280, sm: 320, md: 340 },
      mx: 1.5,
      p: 3,
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      backgroundColor: '#111111',
      position: 'relative',
      transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
      cursor: 'default',
      '&:hover': {
        transform: 'translateY(-4px)',
        borderColor: 'rgba(101, 216, 196, 0.3)',
        boxShadow: '0 8px 32px rgba(101, 216, 196, 0.08)',
      },
    }}
  >
    {/* Quote icon */}
    <FormatQuoteIcon
      sx={{
        position: 'absolute',
        top: 16,
        right: 16,
        fontSize: 28,
        color: 'rgba(101, 216, 196, 0.2)',
        transform: 'scaleX(-1)',
      }}
    />

    {/* Avatar + Name */}
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
      <Avatar
        sx={{
          width: 44,
          height: 44,
          backgroundColor: color,
          fontSize: '0.85rem',
          fontWeight: 700,
          border: '2px solid rgba(255,255,255,0.08)',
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
        <Typography sx={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
          {role}
        </Typography>
      </Box>
    </Box>

    {/* Stars */}
    <StarRating rating={rating} />

    {/* Quote text */}
    <Typography
      sx={{
        mt: 1.5,
        fontSize: '0.875rem',
        color: 'rgba(255,255,255,0.65)',
        lineHeight: 1.65,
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
        py: { xs: 10, md: 14 },
        backgroundColor: 'background.default',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        {/* Section header — left-aligned, occupies left half */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            mb: { xs: 6, md: 8 },
          }}
        >
          {/* Left column: all text */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <Typography
              variant="overline"
              sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}
            >
              CLIENT REVIEWS
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 500,
                fontSize: { xs: '2rem', md: '2.8rem' },
                lineHeight: 1.2,
                mb: 2,
                textAlign: 'left',
              }}
            >
              What Our Clients Say{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #65D8C4 0%, #4ab8a8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                About Us
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.7,
                textAlign: 'left',
              }}
            >
              Trusted by industry leaders across retail, healthcare, banking, and e-commerce.
            </Typography>
          </Box>
          {/* Right column: intentionally empty — space for future content */}
          <Box />
        </Box>
      </Container>

      {/* Marquee rows — full bleed, no container constraint */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <MarqueeRow items={testimonials} direction="left" speed={38} />
        <MarqueeRow items={testimonials2} direction="right" speed={32} />
      </Box>

      {/* Bottom stats */}
      <Container maxWidth="lg">
        <Box
          sx={{
            mt: { xs: 8, md: 10 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {[
            { value: '50+', label: 'Projects Completed', sub: 'Across 12 industries' },
            { value: '98%', label: 'Client Satisfaction', sub: 'Based on project reviews' },
            { value: '110+', label: 'Expert Professionals', sub: 'Seasoned tech specialists' },
          ].map((stat) => (
            <Box
              key={stat.label}
              sx={{
                p: 3,
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                backgroundColor: '#111111',
                textAlign: 'center',
                transition: 'border-color 0.3s, box-shadow 0.3s',
                '&:hover': {
                  borderColor: 'rgba(101,216,196,0.3)',
                  boxShadow: '0 4px 24px rgba(101,216,196,0.07)',
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: '2.2rem', md: '2.8rem' },
                  fontWeight: 800,
                  lineHeight: 1,
                  mb: 0.5,
                  background: 'linear-gradient(135deg, #65D8C4 0%, #4ab8a8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {stat.value}
              </Typography>
              <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff', mb: 0.3 }}>
                {stat.label}
              </Typography>
              <Typography sx={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)' }}>
                {stat.sub}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials;
