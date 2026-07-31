// ZeroPlate AI - Global Design System Tokens & Theme Configuration

export const COLORS = {
  // Primary Emerald Palette (matching Linear/Stripe/Apple premium style)
  primary: {
    50: "#ECFDF5",
    100: "#D1FAE5",
    200: "#A7F3D0",
    300: "#6EE7B7",
    400: "#34D399",
    500: "#10B981", // Core Emerald
    600: "#059669", // Primary Button/Active state
    700: "#047857",
    800: "#065F46",
    900: "#064E3B",
  },
  
  // Neutral Grays (Soft White & Minimal Canvas)
  neutral: {
    0: "#FFFFFF",
    50: "#F8FAFC",  // Page Background
    100: "#F1F5F9", // Card/Section Sub-background
    200: "#E2E8F0", // Minimal Borders
    300: "#CBD5E1",
    400: "#94A3B8", // Muted Text
    500: "#64748B",
    600: "#475569", // Secondary Text
    700: "#334155",
    800: "#1E293B", // Body Text
    900: "#0F172A", // Dark Titles
  },

  // Semantic Status Colors
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#3B82F6",
  accent: "#8B5CF6",

  // Soft Pastel Gradients
  gradients: {
    emeraldSoft: "linear-gradient(135deg, #ECFDF5 0%, #E6F4EA 100%)",
    emeraldGlow: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
    glass: "linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.5) 100%)",
    heroCard: "linear-gradient(135deg, #F0FDF4 0%, #FFFFFF 100%)",
  }
};

export const BORDER_RADIUS = {
  sm: "8px",
  md: "12px",
  button: "14px",
  lg: "16px",
  xl: "20px",
  card: "24px", // Core 24px Card Radius
  full: "9999px",
};

export const SHADOWS = {
  sm: "0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)",
  md: "0 4px 12px -2px rgba(0, 0, 0, 0.04), 0 2px 6px -1px rgba(0, 0, 0, 0.02)",
  card: "0 10px 30px -5px rgba(0, 0, 0, 0.04), 0 4px 12px -2px rgba(0, 0, 0, 0.02)",
  cardHover: "0 20px 45px -10px rgba(16, 185, 129, 0.12), 0 8px 20px -4px rgba(0, 0, 0, 0.04)",
  glow: "0 0 25px rgba(16, 185, 129, 0.25)",
  glass: "0 8px 32px 0 rgba(31, 38, 135, 0.05)",
};

export const MOTION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    transition: { duration: 0.25, ease: "easeOut" }
  },
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 15 },
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1.0] }
  },
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.08
      }
    }
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
    transition: { duration: 0.2, ease: "easeOut" }
  }
};