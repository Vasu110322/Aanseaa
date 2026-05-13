import React, { useState, useRef } from 'react';
import { Box, Typography, Container } from '@mui/material';
import { motion, AnimatePresence, type Variants, useInView } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import WorkOutlinedIcon from '@mui/icons-material/WorkOutlined';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import GroupsIcon from '@mui/icons-material/Groups';
import BalanceIcon from '@mui/icons-material/Balance';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';

// ── Design Tokens ────────────────────────────────────────────────────────────
const V = {
  deep: '#7c3aed',
  mid: '#a78bfa',
  light: '#c084fc',
  tagBg: 'rgba(124,58,237,0.10)',
  tagBd: 'rgba(167,139,250,0.28)',
  glow: 'rgba(124,58,237,0.18)',
  glowMd: 'rgba(124,58,237,0.30)',
};

const FONT = '"Inter", "Segoe UI", sans-serif';

// ── Data ─────────────────────────────────────────────────────────────────────
const openings = [
  {
    title: 'UI/UX Developer',
    type: 'Full Time',
    mode: 'Hybrid',
    exp: '5 Years',
    skills: 'HTML5, JavaScript, jQuery, CSS',
    icon: <CodeIcon sx={{ fontSize: 20 }} />,
    summary: 'We are looking for a creative and detail-oriented UI/UX Developer to design and implement intuitive, pixel-perfect interfaces. You will collaborate with product and engineering teams to bring great user experiences to life across web and mobile platforms.',
  },
  {
    title: 'Senior C# Engineer',
    subtitle: 'Cloud & Microservices Experience',
    type: 'Full Time',
    mode: 'Remote',
    exp: '5+ Years',
    skills: 'C#, .NET, Cloud (Azure/AWS), Microservices, Docker',
    icon: <StorageIcon sx={{ fontSize: 20 }} />,
    summary: 'We need a seasoned C# engineer experienced with distributed systems and cloud-native architectures. You will design scalable microservices, lead technical discussions, and mentor junior engineers in a fast-moving product environment.',
  },
  {
    title: 'DevOps Engineer',
    type: 'Full Time',
    mode: 'On-site',
    exp: '4+ Years',
    skills: 'AWS, Docker, Kubernetes, CI/CD, Terraform',
    icon: <WorkOutlinedIcon sx={{ fontSize: 20 }} />,
    summary: 'Join our infrastructure team to build, automate, and maintain robust deployment pipelines. You will own CI/CD processes, cloud infrastructure, container orchestration, and observability tooling that powers our global product suite.',
  },
];

const offers = [
  {
    title: 'Exciting Projects',
    number: '01',
    desc: 'We focus on industries like High-Tech, communication, media, healthcare, retail and telecom. Our customer list is full of fantastic global brands.',
    icon: <RocketLaunchIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: 'Collaborative Team',
    number: '02',
    desc: 'You can expand your skills by collaborating with a diverse team of highly talented people in an open, laidback environment.',
    icon: <GroupsIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: 'Work-Life Balance',
    number: '03',
    desc: 'AANSEAA prioritizes work-life balance, which is why we offer flexible work schedules, and opportunities to work from home.',
    icon: <BalanceIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: 'Excellent Benefits',
    number: '04',
    desc: 'We provide our employees with competitive salaries, family medical insurance, periodic health awareness programs, and more.',
    icon: <CardGiftcardIcon sx={{ fontSize: 24 }} />,
  },
];

const easeOutQuint = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: easeOutQuint },
  }),
};

// ── Components ───────────────────────────────────────────────────────────────

function JobCard({ job, index, open, onToggle }: {
  job: typeof openings[0];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div variants={fadeUp} custom={index} initial="hidden" whileInView="show" viewport={{ once: true }}>
      <Box
        onClick={onToggle}
        sx={{
          mb: 2.5, borderRadius: '18px',
          border: `1px solid ${open ? V.tagBd : 'rgba(255,255,255,0.06)'}`,
          background: open ? 'linear-gradient(135deg,rgba(124,58,237,0.09) 0%,rgba(18,18,28,1) 100%)' : 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(12px)', cursor: 'pointer', overflow: 'hidden',
          transition: 'all 0.35s', boxShadow: open ? `0 0 32px ${V.glow}` : 'none',
          '&:hover': { borderColor: V.tagBd, boxShadow: `0 0 24px ${V.glow}` },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2.5, gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 40, height: 40, borderRadius: '12px', background: V.tagBg, border: `1px solid ${V.tagBd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: V.mid, flexShrink: 0 }}>
              {job.icon}
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 700, color: '#fff', fontSize: '1rem', lineHeight: 1.2 }}>{job.title}</Typography>
              {(job as any).subtitle && <Typography sx={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', mt: 0.3 }}>{(job as any).subtitle}</Typography>}
              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                {[job.type, job.mode, `${job.exp} exp`].map((tag) => (
                  <Box key={tag} sx={{ px: 1.2, py: 0.3, borderRadius: '100px', background: V.tagBg, border: `1px solid ${V.tagBd}`, color: V.mid, fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {tag}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
          <Box sx={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, background: open ? V.tagBg : 'rgba(255,255,255,0.05)', border: `1px solid ${open ? V.tagBd : 'rgba(255,255,255,0.08)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: open ? V.mid : 'rgba(255,255,255,0.5)', transition: 'all 0.3s' }}>
            {open ? <RemoveIcon sx={{ fontSize: 16 }} /> : <AddIcon sx={{ fontSize: 16 }} />}
          </Box>
        </Box>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} style={{ overflow: 'hidden' }}>
              <Box sx={{ px: 3, pb: 3, pt: 0, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <Box sx={{ width: '100%', height: '1px', mb: 2.5, background: `linear-gradient(90deg, ${V.deep}, transparent)`, opacity: 0.5 }} />
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2.5 }}>
                  {[{ label: 'Key Skills', value: job.skills }, { label: 'Experience', value: job.exp }].map((item) => (
                    <Box key={item.label} sx={{ p: 2, borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: V.mid, letterSpacing: '0.1em', textTransform: 'uppercase', mb: 0.5 }}>{item.label}</Typography>
                      <Typography sx={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', fontWeight: 400 }}>{item.value}</Typography>
                    </Box>
                  ))}
                </Box>
                <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: V.mid, letterSpacing: '0.1em', textTransform: 'uppercase', mb: 1 }}>Position Summary</Typography>
                <Typography sx={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>{job.summary}</Typography>
                <Box component="a" href="mailto:info@aansea.com" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mt: 3, px: 3, py: 1.2, borderRadius: '100px', background: `linear-gradient(135deg,${V.deep},${V.light})`, color: '#fff', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 6px 24px ${V.glowMd}` } }}>
                  Apply Now →
                </Box>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </motion.div>
  );
}

// ── OfferCard (Redesigned like ContactUs) ────────────────────────────────────
function OfferCard({ offer, index }: { offer: typeof offers[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ height: '100%' }}
    >
      <Box sx={{
        p: { xs: 3.5, md: 4 },
        borderRadius: '16px',
        backgroundColor: '#131313',
        border: `1px solid ${hovered ? 'rgba(124,58,237,0.45)' : 'rgba(255,255,255,0.07)'}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.3s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        height: '100%',
      }}>
        {/* Ghost number */}
        <Typography sx={{ position: 'absolute', top: 16, right: 20, fontFamily: FONT, fontSize: '3.8rem', fontWeight: 800, color: 'rgba(124,58,237,0.05)', lineHeight: 1, userSelect: 'none' }}>
          {offer.number}
        </Typography>
        {/* Icon badge */}
        <Box sx={{ width: 48, height: 48, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2.5, background: V.tagBg, border: `1px solid ${V.tagBd}`, color: V.mid }}>
          {offer.icon}
        </Box>
        {/* Title */}
        <Typography sx={{ fontFamily: FONT, fontSize: '1.05rem', fontWeight: 600, color: '#fff', mb: 1.5 }}>
          {offer.title}
        </Typography>
        {/* Violet rule */}
        <Box sx={{ height: '1px', width: hovered ? '100%' : '32px', background: `linear-gradient(to right, ${V.deep}, transparent)`, mb: 2.5, transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)' }} />
        <Typography sx={{
          fontSize: '0.875rem',
          color: 'rgba(255,255,255,0.55)',
          lineHeight: 1.7,
          textAlign: 'left'
        }}>
          {offer.desc}
        </Typography>
      </Box>
    </motion.div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const email = 'info@aansea.com';
  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Box onClick={handleCopy} sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, cursor: 'pointer', mt: 3, px: 3.5, py: 1.8, borderRadius: '100px', background: `linear-gradient(135deg,${V.deep},${V.light})`, transition: 'all 0.2s', '&:hover': { transform: 'translateY(-3px)', boxShadow: `0 8px 36px ${V.glowMd}` } }}>
      <Typography sx={{ fontWeight: 700, color: '#fff', fontSize: '1.05rem', letterSpacing: '-0.01em' }}>{email}</Typography>
      <Box sx={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {copied ? <CheckIcon sx={{ fontSize: 15, color: '#fff' }} /> : <ContentCopyIcon sx={{ fontSize: 15, color: '#fff' }} />}
      </Box>
    </Box>
  );
}

const Careers: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Box sx={{ backgroundColor: '#000000', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ position: 'fixed', width: 700, height: 700, top: -250, left: -200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,.09) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0, animation: 'drift1 22s ease-in-out infinite', '@keyframes drift1': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(60px,50px)' } } }} />
      <Box sx={{ position: 'fixed', width: 500, height: 500, bottom: -120, right: -140, borderRadius: '50%', background: 'radial-gradient(circle,rgba(192,132,252,.07) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0, animation: 'drift2 26s ease-in-out infinite', '@keyframes drift2': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(-50px,-60px)' } } }} />
      <Box sx={{ position: 'fixed', inset: 0, opacity: 0.025, pointerEvents: 'none', zIndex: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

      <Box sx={{ position: 'relative', zIndex: 2, py: { xs: 14, md: 18 } }}>
        <Container maxWidth="lg">
          {/* HERO */}
          <Box component={motion.div} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} sx={{ textAlign: 'center', mb: { xs: 10, md: 14 } }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2.2, py: 0.7, mb: 4, borderRadius: '999px', border: `1px solid ${V.tagBd}`, background: V.tagBg, color: V.mid, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', background: V.mid, position: 'relative', '&::after': { content: '""', position: 'absolute', inset: -3, borderRadius: '50%', border: `1.5px solid ${V.mid}`, animation: 'pring 2s ease-out infinite' }, '@keyframes pring': { '0%': { transform: 'scale(1)', opacity: 0.7 }, '70%': { transform: 'scale(2.4)', opacity: 0 }, '100%': { opacity: 0 } } }} />
              Careers
            </Box>
            <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '3.5rem', md: '5.5rem' }, letterSpacing: '-0.04em', lineHeight: 1, mb: 2, background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              We're <Box component="em" sx={{ fontStyle: 'italic', fontWeight: 400, background: `linear-gradient(120deg,${V.light},${V.mid},${V.deep})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200%', animation: 'shimmer 5s ease infinite', '@keyframes shimmer': { '0%': { backgroundPosition: '0%' }, '100%': { backgroundPosition: '200%' } } }}>Hiring</Box>
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '1rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>Join Our Team</Typography>
          </Box>

          {/* TWO-COLUMN CONTENT */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 8, md: 10 }, mb: { xs: 10, md: 16 } }}>
            {/* Openings */}
            <Box>
              <Box sx={{ mb: 4 }}>
                <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: V.mid, mb: 1.5 }}>Open Positions</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff', letterSpacing: '-0.02em' }}>Current Openings</Typography>
                <Box sx={{ width: 40, height: 2, mt: 1.5, background: `linear-gradient(90deg,${V.deep},transparent)`, borderRadius: 2 }} />
              </Box>
              {openings.map((job, i) => (
                <JobCard
                  key={i}
                  job={job}
                  index={i}
                  open={expandedIndex === i}
                  onToggle={() => setExpandedIndex(expandedIndex === i ? null : i)}
                />
              ))}
            </Box>

            {/* Offer Section */}
            <Box>
              <Box sx={{ mb: 4 }}>
                <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: V.mid, mb: 1.5 }}>Why Aanseaa</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff', letterSpacing: '-0.02em' }}>What We Offer</Typography>
                <Box sx={{ width: 40, height: 2, mt: 1.5, background: `linear-gradient(90deg,${V.deep},transparent)`, borderRadius: 2 }} />
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
                {offers.map((offer, i) => <OfferCard key={i} offer={offer} index={i} />)}
              </Box>
            </Box>
          </Box>

          {/* CTA BANNER */}
          <Box sx={{ textAlign: 'center', p: { xs: 5, md: 9 }, borderRadius: '28px', background: 'rgba(255,255,255,0.02)', border: `1px solid ${V.tagBd}`, position: 'relative', overflow: 'hidden' }}>
            <Box sx={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center, rgba(124,58,237,0.12) 0%, transparent 70%)` }} />
            <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: V.mid, mb: 2.5, position: 'relative' }}>Join Us</Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#fff', mb: 2, position: 'relative', fontSize: { xs: '1.5rem', md: '2rem' } }}>
              Be Part of Aanseaa's <Box component="span" sx={{ background: `linear-gradient(120deg,${V.mid},${V.light})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Robust & Growing Team</Box>
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.95rem', mb: 1, position: 'relative' }}>If you are interested in applying, please forward your resume to the email below.</Typography>
            <CopyEmail />
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Careers;