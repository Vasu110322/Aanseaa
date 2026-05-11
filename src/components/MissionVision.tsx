import React, { useState } from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import { keyframes } from '@mui/system';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AdjustIcon from '@mui/icons-material/Adjust';

type TabKey = 'mission' | 'vision' | 'values';

const contentData = {
  mission: {
    eyebrow: 'OUR MISSION',
    heading: 'Provide profitable product to customers',
    paragraphs: [
      'We build solutions that empower organizations to operate efficiently and effectively, enabling individuals to achieve remarkable feats.'
    ],
    bullets: [
      'Optimizing workflows to automate processes and enhance efficiency.',
      "Provide outstanding services tailored to our customers' needs",
      'Accelerate growth through the collaborative integration of people, processes, and technology'
    ]
  },
  vision: {
    eyebrow: 'OUR VISION',
    heading: 'To evolve innovative and sustainable solutions',
    paragraphs: [
    ],
    bullets: ['Our vision is to fulfill the worldwide demand for IT services and solutions.',
      'We prioritize supporting companies whose values align with ours.',
      'Our overarching goal is to excel in every aspect of our work. We strive diligently to ensure that every client, irrespective of budget or size, receives the utmost care and attention.'
    ]
  },
  values: {
    eyebrow: 'OUR CORE VALUE',
    heading: 'Enhancing the quality of everyday operations and management while lowering expenses.',
    paragraphs: [

    ],
    bullets: ['Our commitment is to bring a consultative and innovative approach to tackle every organizational challenge by providing an extensive array of consulting, development, and quality services, all geared towards ensuring 100% client satisfaction while maintaining our vision.']
  }
};

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); filter: blur(4px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
`;

const MissionVision: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('mission');
  const activeContent = contentData[activeTab];

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#000000', position: 'relative', overflow: 'hidden' }}>
      {/* Background Glow */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(800px 500px at 20% 40%, rgba(124, 58, 237, 0.08), transparent 60%),
            radial-gradient(800px 500px at 80% 60%, rgba(124, 58, 237, 0.05), transparent 60%)
          `,
          pointerEvents: 'none',
        }}
      />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' },
            gap: { xs: 8, md: 10 },
            alignItems: 'center',
          }}
        >
          {/* Left Side Text Content */}
          <Box
            key={activeTab}
            sx={{
              animation: `${fadeUp} 600ms cubic-bezier(0.2, 0.8, 0.2, 1) both`,
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            <Typography
              component="span"
              sx={{
                display: 'inline-block',
                px: 2,
                py: 0.6,
                mb: 3,
                borderRadius: '999px',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                backgroundColor: 'rgba(124, 58, 237, 0.08)',
                color: '#7C3AED',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {activeContent.eyebrow}
            </Typography>
            <Typography variant="h2" sx={{ mt: 1.5, mb: 3, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15, color: '#fff' }}>
              {activeContent.heading}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', md: 'flex-start' },
                gap: 1,
                mb: 4,
                opacity: 0.4,
              }}
            >
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', border: '1px solid', borderColor: '#7C3AED' }} />
              <Box sx={{ width: 14, height: '1px', backgroundColor: '#7C3AED' }} />
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', border: '1px solid', borderColor: '#7C3AED' }} />
              <Box sx={{ width: 14, height: '1px', backgroundColor: '#7C3AED' }} />
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', border: '1px solid', borderColor: '#7C3AED' }} />
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {activeContent.paragraphs.map((p, idx) => (
                <Typography key={idx} variant="body1" sx={{ color: '#999999', lineHeight: 1.7, fontSize: '1.1rem' }}>
                  {p}
                </Typography>
              ))}
            </Box>

            {activeContent.bullets.length > 0 && (
              <Box
                sx={{
                  mt: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2.5,
                  alignItems: { xs: 'center', md: 'flex-start' },
                }}
              >
                {activeContent.bullets.map((b, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: { xs: 'center', md: 'flex-start' },
                      gap: 2,
                      maxWidth: 620,
                      width: '100%',
                    }}
                  >
                    <Box sx={{ mt: 0.5, color: '#7C3AED', display: 'flex' }}>
                      <AdjustIcon fontSize="small" />
                    </Box>
                    <Typography variant="body1" sx={{ color: '#999999', lineHeight: 1.6, textAlign: 'left' }}>
                      {b}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Box>

          {/* Right Side Visual and Tabs */}
          <Box sx={{ position: 'relative', height: { xs: 420, md: 540 } }}>
            {/* Image Placeholder */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 80,
                left: 0,
                borderRadius: '24px',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(99, 102, 241, 0.08) 100%)',
                border: '1px solid rgba(124, 58, 237, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                transition: 'all 0.5s ease',
              }}
            >
              <Typography variant="h5" sx={{ color: '#999999', opacity: 0.6, letterSpacing: 2 }}>
                [ {activeTab.toUpperCase()} IMAGE ]
              </Typography>
            </Box>

            {/* Tab Navigation Overlay */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 30,
                left: { xs: 16, md: 24 },
                right: { xs: 16, md: 24 },
                display: 'flex',
                alignItems: 'stretch',
                background: 'rgba(17,17,17,0.92)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '16px',
                boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
                overflow: 'hidden',
              }}
            >
              {[
                { key: 'mission', label: 'Our Mission' },
                { key: 'vision', label: 'Our Vision' },
                { key: 'values', label: 'Core Values' }
              ].map((tab, idx, arr) => {
                const isActive = activeTab === tab.key;
                return (
                  <React.Fragment key={tab.key}>
                    <Button
                      onClick={() => setActiveTab(tab.key as TabKey)}
                      sx={{
                        flex: 1,
                        py: 3,
                        px: 1,
                        textTransform: 'none',
                        color: isActive ? '#fff' : '#999999',
                        fontWeight: isActive ? 700 : 500,
                        fontSize: { xs: '0.9rem', md: '1.05rem' },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 1.5,
                        borderBottom: '3px solid',
                        borderColor: isActive ? '#7C3AED' : 'transparent',
                        borderRadius: 0,
                        transition: 'all 0.3s ease',
                        backgroundColor: isActive ? 'rgba(124, 58, 237, 0.08)' : 'transparent',
                        '&:hover': {
                          color: '#fff',
                          backgroundColor: 'rgba(124, 58, 237, 0.05)',
                        }
                      }}
                    >
                      {isActive ? (
                        <CheckCircleIcon sx={{ color: '#7C3AED' }} fontSize="small" />
                      ) : (
                        <CheckCircleOutlinedIcon fontSize="small" />
                      )}
                      {tab.label}
                    </Button>
                    {idx < arr.length - 1 && (
                      <Box sx={{ width: '1px', my: 2, backgroundColor: 'rgba(255,255,255,0.06)' }} />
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
