import React, { useMemo, useRef, useState } from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AdjustIcon from '@mui/icons-material/Adjust';
import SettingsSuggestOutlinedIcon from '@mui/icons-material/SettingsSuggestOutlined';
import TipsAndUpdatesOutlinedIcon from '@mui/icons-material/TipsAndUpdatesOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import { eyebrowSx } from '../../design';

type TabKey = 'mission' | 'vision' | 'values';

const ACCENT = '#7C3AED';

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: 'mission', label: 'Our Mission' },
  { key: 'vision', label: 'Our Vision' },
  { key: 'values', label: 'Core Values' },
];

const contentData: Record<TabKey, {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets: string[];
}> = {
  mission: {
    eyebrow: 'OUR MISSION',
    heading: 'Empowering Customer Success',
    paragraphs: [
      'We build solutions that empower organizations to operate efficiently and effectively, enabling individuals to achieve remarkable feats.',
    ],
    bullets: [
      'Optimizing workflows to automate processes and enhance efficiency.',
      "Provide outstanding services tailored to our customers' needs",
      'Accelerate growth through the collaborative integration of people, processes, and technology',
    ],
  },
  vision: {
    eyebrow: 'OUR VISION',
    heading: 'To evolve innovative and sustainable solutions',
    paragraphs: [],
    bullets: [
      'Our vision is to fulfill the worldwide demand for IT services and solutions.',
      'We prioritize supporting companies whose values align with ours.',
      'Our overarching goal is to excel in every aspect of our work. We strive diligently to ensure that every client, irrespective of budget or size, receives the utmost care and attention.',
    ],
  },
  values: {
    eyebrow: 'OUR CORE VALUE',
    heading: 'Enhancing Operations, Reducing Costs',
    paragraphs: [],
    bullets: [
      'We combine industry expertise with innovative thinking to understand business challenges deeply and deliver strategic technology solutions tailored to organizational goals.',
      'From consulting and custom software development to AI solutions, cloud integration, and quality assurance, we provide comprehensive digital services that support scalable business growth.',
      'Our focus is on delivering high-quality, future-ready solutions that ensure reliability, performance, and complete client satisfaction while aligning with long-term business vision.',
    ],
  },
};

const softEase = [0.16, 1, 0.3, 1] as const;

const floaters = [
  {
    icon: SettingsSuggestOutlinedIcon,
    top: '18%',
    left: '46%',
    size: 54,
    strength: 12,
  },
  {
    icon: TipsAndUpdatesOutlinedIcon,
    top: '52%',
    left: '50%',
    size: 46,
    strength: -8,
  },
  {
    icon: RocketLaunchOutlinedIcon,
    top: '73%',
    left: '42%',
    size: 62,
    strength: 16,
  },
];

const MissionVision: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('mission');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const textInView = useInView(textRef, { once: true, margin: '-12% 0px -12% 0px' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 82%', 'center 48%'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [28, -4]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);
  const imageShadow = useTransform(
    scrollYProgress,
    [0, 0.52, 1],
    [
      'inset 14px 14px 34px rgba(0,0,0,0.9), inset -10px -10px 28px rgba(255,255,255,0.035), 0 0 0 rgba(0,0,0,0)',
      'inset 2px 2px 10px rgba(0,0,0,0.35), 0 10px 24px rgba(0,0,0,0.32)',
      '22px 30px 70px rgba(0,0,0,0.68), -10px -10px 30px rgba(255,255,255,0.045), 0 0 44px rgba(124,58,237,0.18)',
    ],
  );
  const glassOpacity = useTransform(scrollYProgress, [0, 1], [0.42, 0.06]);
  const glassBlur = useTransform(scrollYProgress, [0, 1], ['blur(8px)', 'blur(0px)']);

  const activeIndex = useMemo(
    () => Math.max(0, tabs.findIndex((tab) => tab.key === activeTab)),
    [activeTab],
  );
  const activeContent = contentData[activeTab];
  const headingWords = activeContent.heading.split(' ');

  return (
    <Box
      ref={sectionRef}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        });
      }}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      sx={{
        py: { xs: 6, md: 9 },
        backgroundColor: '#030303',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(720px 460px at 20% 38%, rgba(124, 58, 237, 0.095), transparent 62%),
            radial-gradient(760px 520px at 84% 58%, rgba(255, 255, 255, 0.045), transparent 64%),
            linear-gradient(180deg, rgba(255,255,255,0.018), rgba(0,0,0,0))
          `,
          pointerEvents: 'none',
        }}
      />

      {floaters.map((floater) => {
        const Icon = floater.icon;
        return (
          <Box
            key={`${floater.top}-${floater.left}`}
            sx={{
              display: { xs: 'none', md: 'flex' },
              position: 'absolute',
              top: floater.top,
              left: floater.left,
              width: floater.size,
              height: floater.size,
              borderRadius: '18px',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.18)',
              border: '1px solid rgba(255,255,255,0.045)',
              background: 'linear-gradient(145deg, rgba(18,18,18,0.72), rgba(5,5,5,0.78))',
              boxShadow: '8px 8px 22px rgba(0,0,0,0.5), -6px -6px 18px rgba(255,255,255,0.025)',
              transform: `translate3d(${pointer.x * floater.strength}px, ${pointer.y * floater.strength}px, 0)`,
              transition: 'transform 160ms ease-out',
              pointerEvents: 'none',
              opacity: 0.42,
              zIndex: 1,
            }}
          >
            <Icon sx={{ fontSize: floater.size * 0.46 }} />
          </Box>
        );
      })}

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' },
            gap: { xs: 6, md: 7.5 },
            alignItems: 'center',
          }}
        >
          <Box
            ref={textRef}
            sx={{
              textAlign: { xs: 'center', md: 'left' },
              transform: { md: `translate3d(${pointer.x * -5}px, ${pointer.y * -5}px, 0)` },
              transition: 'transform 220ms ease-out',
            }}
          >
            <Box key={activeTab}>
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 28 }}
                animate={textInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                transition={{ duration: 0.42, ease: softEase }}
                sx={eyebrowSx}
              >
                {activeContent.eyebrow}
              </Box>

              <Typography
                variant="h2"
                component="h2"
                sx={{
                  mt: 1,
                  mb: 2.5,
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.08,
                  pb: 0.5,
                  background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontSize: { xs: '2.2rem', sm: '2.85rem', md: '3.45rem' },
                }}
              >
                {headingWords.map((word, index) => (
                  <Box
                    key={`${word}-${index}`}
                    component="span"
                    sx={{
                      display: 'inline-block',
                      overflow: 'hidden',
                      verticalAlign: 'bottom',
                      mr: index === headingWords.length - 1 ? 0 : '0.26em',
                    }}
                  >
                    <Box
                      component={motion.span}
                      initial={{ y: '105%', opacity: 0.15 }}
                      animate={textInView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0.15 }}
                      transition={{
                        duration: 0.64,
                        delay: 0.12 + index * 0.08,
                        ease: softEase,
                      }}
                      sx={{ 
                        display: 'inline-block',
                        ...(index === headingWords.length - 1 && {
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
                        })
                      }}
                    >
                      {word}
                    </Box>
                  </Box>
                ))}
              </Typography>

              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 12 }}
                animate={textInView ? { opacity: 0.42, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.56, delay: 0.54, ease: softEase }}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  gap: 1,
                  mb: 3,
                }}
              >
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', border: '1px solid', borderColor: ACCENT }} />
                <Box sx={{ width: 14, height: '1px', backgroundColor: ACCENT }} />
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', border: '1px solid', borderColor: ACCENT }} />
                <Box sx={{ width: 14, height: '1px', backgroundColor: ACCENT }} />
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', border: '1px solid', borderColor: ACCENT }} />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {activeContent.paragraphs.map((paragraph, idx) => (
                  <Typography
                    key={idx}
                    component={motion.p}
                    initial={{ opacity: 0, y: 16 }}
                    animate={textInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.52, delay: 0.66 + idx * 0.08, ease: softEase }}
                    variant="body1"
                    sx={{ color: '#a3a3a3', lineHeight: 1.7, fontSize: '1.08rem', m: 0 }}
                  >
                    {paragraph}
                  </Typography>
                ))}
              </Box>

              {activeContent.bullets.length > 0 && (
                <Box
                  sx={{
                    mt: activeContent.paragraphs.length ? 4 : 3,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.8,
                    alignItems: { xs: 'center', md: 'flex-start' },
                  }}
                >
                  {activeContent.bullets.map((bullet, idx) => (
                    <Box
                      key={bullet}
                      component={motion.div}
                      initial={{ opacity: 0, y: 24 }}
                      animate={textInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.78 + idx * 0.12,
                        ease: softEase,
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: { xs: 'center', md: 'flex-start' },
                        gap: 2,
                        maxWidth: 620,
                        width: '100%',
                      }}
                    >
                      <Box
                        component={motion.div}
                        initial={{ opacity: 0, scale: 0.7, y: 10 }}
                        animate={textInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.7, y: 10 }}
                        transition={{
                          duration: 0.36,
                          delay: 0.7 + idx * 0.12,
                          ease: softEase,
                        }}
                        sx={{
                          mt: 0.35,
                          color: ACCENT,
                          display: 'flex',
                          filter: 'drop-shadow(0 0 12px rgba(124, 58, 237, 0.34))',
                        }}
                      >
                        <AdjustIcon fontSize="small" />
                      </Box>
                      <Typography variant="body1" sx={{ color: '#a6a6a6', lineHeight: 1.62, textAlign: 'left' }}>
                        {bullet}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Box>

          <Box
            sx={{
              position: 'relative',
              height: { xs: 340, sm: 400, md: 450 },
              transform: { md: `translate3d(${pointer.x * 7}px, ${pointer.y * 7}px, 0)` },
              transition: 'transform 220ms ease-out',
            }}
          >
            <Box
              component={motion.div}
              style={{ y: imageY, scale: imageScale, boxShadow: imageShadow }}
              sx={{
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 84,
                left: 0,
                borderRadius: { xs: '22px', md: '28px' },
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.075)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(145deg, #050505, #111111)',
                isolation: 'isolate',
              }}
            >
              <Box
                component={motion.div}
                style={{ opacity: glassOpacity, backdropFilter: glassBlur, WebkitBackdropFilter: glassBlur }}
                sx={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 2,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.12), rgba(124,58,237,0.1) 42%, rgba(0,0,0,0.14))',
                  pointerEvents: 'none',
                }}
              />
              <Box
                component="img"
                src={`/images/mission-vision/${activeTab}-image.png`}
                alt={`${activeContent.eyebrow.toLowerCase()} visual`}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 640ms cubic-bezier(0.16, 1, 0.3, 1), filter 640ms cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: 'scale(1.005)',
                  filter: 'saturate(1.08) contrast(1.05) brightness(1.04)',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 3,
                  background: 'linear-gradient(180deg, transparent 58%, rgba(0,0,0,0.28))',
                  pointerEvents: 'none',
                }}
              />
            </Box>

            <Box
              sx={{
                position: 'absolute',
                bottom: 28,
                left: { xs: 10, sm: 18, md: 24 },
                right: { xs: 10, sm: 18, md: 24 },
                display: 'flex',
                alignItems: 'stretch',
                background: 'rgba(13,13,13,0.68)',
                backdropFilter: 'blur(24px) saturate(1.25)',
                WebkitBackdropFilter: 'blur(24px) saturate(1.25)',
                border: '1px solid rgba(255,255,255,0.075)',
                borderRadius: '16px',
                boxShadow: '0 24px 70px rgba(0,0,0,0.56), inset 0 1px 0 rgba(255,255,255,0.04)',
                overflow: 'hidden',
              }}
            >
              <Box
                component={motion.div}
                animate={{ x: `${activeIndex * 100}%` }}
                transition={{ duration: 0.42, ease: softEase }}
                sx={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  width: '33.333%',
                  height: 3,
                  backgroundColor: ACCENT,
                  boxShadow: '0 0 22px rgba(124,58,237,0.85)',
                  zIndex: 2,
                }}
              />

              {tabs.map((tab, idx) => {
                const isActive = activeTab === tab.key;
                return (
                  <React.Fragment key={tab.key}>
                    <Button
                      onClick={() => setActiveTab(tab.key)}
                      sx={{
                        flex: 1,
                        minWidth: 0,
                        py: { xs: 1.6, sm: 1.8, md: 2.2 },
                        px: { xs: 0.6, sm: 1 },
                        textTransform: 'none',
                        color: isActive ? '#fff' : 'rgba(255,255,255,0.48)',
                        fontWeight: isActive ? 800 : 500,
                        fontSize: { xs: '0.78rem', sm: '0.9rem', md: '1.04rem' },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: { xs: 0.65, sm: 1.25 },
                        borderRadius: 0,
                        transition: 'color 260ms ease, background-color 260ms ease, opacity 260ms ease',
                        backgroundColor: isActive ? 'rgba(124, 58, 237, 0.09)' : 'transparent',
                        opacity: isActive ? 1 : 0.68,
                        whiteSpace: 'nowrap',
                        '&:hover': {
                          color: '#fff',
                          opacity: 1,
                          backgroundColor: 'rgba(124, 58, 237, 0.07)',
                        },
                      }}
                    >
                      {isActive ? (
                        <CheckCircleIcon sx={{ color: ACCENT, fontSize: { xs: 17, sm: 19 } }} />
                      ) : (
                        <CheckCircleOutlinedIcon sx={{ fontSize: { xs: 17, sm: 19 } }} />
                      )}
                      {tab.label}
                    </Button>
                    {idx < tabs.length - 1 && (
                      <Box sx={{ width: '1px', my: 2, backgroundColor: 'rgba(255,255,255,0.065)' }} />
                    )}
                  </React.Fragment>
                );
              })}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default MissionVision;
