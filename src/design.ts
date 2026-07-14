import { alpha } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';
import type { Variants } from 'framer-motion';

/**
 * Shared SX styles for a consistent "premium" look across the app.
 */

// Small uppercase label above headings
export const eyebrowSx = (theme: Theme) => {
    const isLight = theme.palette.mode === 'light';
    const mainColor = isLight ? '#0063A6' : '#66B6E5';
    const borderColor = isLight ? 'rgba(0, 124, 196, 0.35)' : 'rgba(0, 124, 196, 0.35)';
    const bgColor = 'rgba(0, 124, 196, 0.1)';
    const dotColor = isLight ? '#0063A6' : '#66B6E5';
 
    return {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        px: { xs: 1.8, sm: 2.5 },
        py: { xs: 0.6, sm: 0.8 },
        mb: { xs: 3, sm: 4 },
        borderRadius: '999px',
        border: `1px solid ${borderColor}`,
        backgroundColor: bgColor,
        backdropFilter: 'blur(8px)',
        color: mainColor,
        fontSize: { xs: '0.72rem', sm: '0.82rem' },
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase' as const,
        cursor: 'default',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
            transform: 'scale(1.05)',
            boxShadow: `0 0 16px ${isLight ? 'rgba(0, 99, 166, 0.22)' : 'rgba(0, 124, 196, 0.28)'}`,
        },
        '&::before': {
            content: '""',
            display: 'block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: dotColor,
            animation: 'pringRing 2s ease-out infinite',
        },
        '@keyframes pringRing': {
            '0%': { boxShadow: `0 0 0 0px ${isLight ? 'rgba(0, 99, 166, 0.7)' : 'rgba(102, 182, 229, 0.7)'}` },
            '70%': { boxShadow: '0 0 0 8px rgba(102, 182, 229,0)' },
            '100%': { boxShadow: '0 0 0 0px rgba(102, 182, 229,0)' },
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
    py: { xs: 4, md: 6 },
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

// Premium high-fidelity glassmorphism card styling with inner borders and multi-layered shadows
export const premiumGlassCardSx = (theme: Theme) => {
    const isDark = theme.palette.mode === 'dark';
    return {
        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.35)',
        backdropFilter: 'blur(24px) saturate(120%)',
        WebkitBackdropFilter: 'blur(24px) saturate(120%)',
        border: '1px solid',
        borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
        boxShadow: isDark
            ? '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)'
            : '0 8px 32px 0 rgba(0, 124, 196, 0.04), inset 0 1px 0 0 rgba(255, 255, 255, 0.4)',
        borderRadius: '24px',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        '&:hover': {
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.5)' : 'rgba(255, 255, 255, 0.45)',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 124, 196, 0.22)',
            boxShadow: isDark
                ? '0 24px 48px -12px rgba(0, 0, 0, 0.55), inset 0 1px 0 0 rgba(255, 255, 255, 0.12)'
                : '0 24px 48px -12px rgba(0, 99, 166, 0.12), inset 0 1px 0 0 rgba(255, 255, 255, 0.6)',
            transform: 'translateY(-6px)',
        },
    };
};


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

// ── Shared Glowing Ripple Icon Animations ─────────────────────────────────────

export const iconRippleKeyframes = {
    '@keyframes iconRipple1': {
        '0%': { transform: 'scale(1)', opacity: 0.5 },
        '100%': { transform: 'scale(1.55)', opacity: 0 },
    },
    '@keyframes iconRipple2': {
        '0%': { transform: 'scale(1)', opacity: 0.4 },
        '100%': { transform: 'scale(1.7)', opacity: 0 },
    }
};

export const iconRippleEffectsSx = {
    position: 'relative' as const,
    '&::before, &::after': {
        content: '""',
        position: 'absolute' as const,
        inset: -6,
        borderRadius: 'inherit',
        opacity: 0,
        pointerEvents: 'none' as const,
    },
    '&::before': {
        border: '1.5px solid #66B6E5',
    },
    '&::after': {
        border: '1.5px solid #007CC4',
    }
};

export const iconRippleTriggerSx = (selector: string = '.icon-wrapper') => ({
    [`& ${selector}`]: {
        background: (theme: Theme) => theme.palette.mode === 'light'
            ? 'linear-gradient(135deg, #0063A6, #007CC4)'
            : 'linear-gradient(135deg, #007CC4, #89CAF0)',
        borderColor: 'transparent',
        color: '#FFFFFF',
        transform: 'scale(1.12) rotate(-4deg)',
        boxShadow: `0 0 20px rgba(0, 124, 196, 0.45)`,
    },
    [`& ${selector}::before`]: {
        animation: 'iconRipple1 1.2s ease-out infinite',
    },
    [`& ${selector}::after`]: {
        animation: 'iconRipple2 1.2s ease-out 0.35s infinite',
    }
});



