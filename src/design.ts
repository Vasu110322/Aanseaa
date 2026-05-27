import { alpha } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';
import type { Variants } from 'framer-motion';

/**
 * Shared SX styles for a consistent "premium" look across the app.
 */

// Small uppercase label above headings
export const eyebrowSx = (theme: Theme) => {
    const isLight = theme.palette.mode === 'light';
    const mainColor = isLight ? '#5b21b6' : '#a78bfa'; // Darker violet for light mode
    const mainAlpha28 = isLight ? 'rgba(91, 33, 182, 0.28)' : 'rgba(167,139,250,0.28)';
    const bgAlpha10 = isLight ? 'rgba(91, 33, 182, 0.10)' : 'rgba(124,58,237,0.10)';

    return {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        px: 2.2,
        py: 0.7,
        mb: 3,
        borderRadius: '999px',
        border: `1px solid ${mainAlpha28}`,
        backgroundColor: bgAlpha10,
        color: mainColor,
        fontSize: '0.72rem',
        fontWeight: 700,
        letterSpacing: '0.2em',
        textTransform: 'uppercase' as const,
        '&::before': {
            content: '""',
            display: 'block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: mainColor,
            animation: 'pringRing 2s ease-out infinite',
        },
        '@keyframes pringRing': {
            '0%': { boxShadow: `0 0 0 0px ${isLight ? 'rgba(91, 33, 182, 0.7)' : 'rgba(167,139,250,0.7)'}` },
            '70%': { boxShadow: '0 0 0 8px rgba(167,139,250,0)' },
            '100%': { boxShadow: '0 0 0 0px rgba(167,139,250,0)' },
        }
    };
};

// Gradient text effect using theme colors
export const gradientTextSx = (theme: Theme) => ({
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light || theme.palette.primary.main} 50%, ${theme.palette.secondary.main} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    display: 'inline',
});

// Standard section layout
export const sectionSx = {
    py: { xs: 6, md: 8 },
    position: 'relative' as const,
    overflow: 'hidden' as const,
};

// Subtle background glows for sections
export const sectionBgSx = (theme: Theme) => ({
    bgcolor: 'background.default',
    '&::before': {
        content: '""',
        position: 'absolute' as const,
        inset: 0,
        background: `
      radial-gradient(800px 600px at 10% 20%, ${alpha(theme.palette.primary.main, 0.04)}, transparent 80%),
      radial-gradient(600px 400px at 90% 80%, ${alpha(theme.palette.secondary.main, 0.03)}, transparent 80%)
    `,
        pointerEvents: 'none' as const,
    },
});

// Glassmorphism card effect
export const glassCardSx = (theme: Theme) => ({
    backgroundColor: alpha(theme.palette.background.paper, 0.6),
    backdropFilter: 'blur(16px)',
    border: `1px solid ${alpha(theme.palette.text.primary, 0.06)}`,
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    '&:hover': {
        backgroundColor: alpha(theme.palette.background.paper, 0.8),
        borderColor: alpha(theme.palette.primary.main, 0.24),
        boxShadow: theme.palette.mode === 'dark' ? `0 24px 64px -12px ${alpha('#000', 0.6)}` : `0 24px 64px -12px ${alpha('#000', 0.1)}`,
    },
});

// Icon container styling
export const iconTileSx = (theme: Theme) => ({
    width: 52,
    height: 52,
    borderRadius: 3,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: alpha(theme.palette.primary.main, 0.1),
    color: theme.palette.primary.main,
    border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
    transition: 'all 0.3s ease',
});

/**
 * Framer Motion Variants
 */

export const staggerReveal: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

export const revealUp: Variants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};



