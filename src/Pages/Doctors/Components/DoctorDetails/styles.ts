import type { CSSProperties } from "@mui/material";
import { colors } from "../../../../styles/colors";
import { fontSizes } from "../../../../styles/fontSizes";
import { spacing } from "../../../../styles/spacing";

export const styles = {
  statusContainer: {
    minHeight: "300px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  hero: {
    backgroundColor: colors.primaryTeal,
  },

  heroContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: spacing.lg,
  },

  backButton: {
    display: "flex",
    alignItems: "center",
    gap: spacing.sm,
    cursor: "pointer",
    width: "fit-content",
    marginBottom: spacing.lg,
  },

  backIcon: {
    fontSize: fontSizes.base,
    color: colors.white,
  },

  backText: {
    cursor: "pointer",
  },

  doctorHeader: {
    display: "flex",
    alignItems: "center",
    gap: spacing.lg,
  },

  doctorImage: {
    width: "220px",
    height: "220px",
    objectFit: "cover",
    borderRadius: "50%",
  } satisfies CSSProperties,
  speciality: {
    marginTop: spacing.sm,
  },

  experience: {
    display: "flex",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.md,
  },

  lightIcon: {
    color: colors.light,
  },

  body: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 16px",
  },

  sectionTitle: {
    marginBottom: spacing.md,
  },

  about: {
    marginBottom: spacing.xl,
    lineHeight: 1.3,
    padding: "0 16px",
  },

  // HTML content styling for rich text editor output
  htmlContent: {
    // Headings
    "& h1, & h2, & h3, & h4, & h5, & h6": {
      fontWeight: 700,
      lineHeight: 1.4,
      marginTop: spacing.lg,
      marginBottom: spacing.md,
      color: colors.textPrimary,
    },
    "& h1": { fontSize: fontSizes.xl },
    "& h2": { fontSize: fontSizes.lg },
    "& h3": { fontSize: fontSizes.md },
    "& h4": { fontSize: fontSizes.base },
    "& h5, & h6": { fontSize: fontSizes.sm },

    // Paragraphs
    "& p": {
      marginBottom: spacing.md,
      lineHeight: 1.3,
      color: colors.textPrimary,
      fontSize: fontSizes.base,
    },

    // Bold text
    "& strong, & b": {
      fontWeight: 700,
      color: colors.textPrimary,
    },

    // Lists
    "& ul, & ol": {
      marginBottom: spacing.md,
      paddingLeft: spacing.xl,
      lineHeight: 1.3,
    },
    "& li": {
      marginBottom: spacing.xs,
      fontSize: fontSizes.base,
      color: colors.textPrimary,
    },
    "& ul": {
      listStyleType: "disc",
    },
    "& ol": {
      listStyleType: "decimal",
    },

    // Nested lists
    "& ul ul, & ol ol, & ul ol, & ol ul": {
      marginTop: spacing.xs,
      marginBottom: spacing.xs,
    },

    // Links
    "& a": {
      color: colors.primary,
      textDecoration: "underline",
    },

    // Blockquotes
    "& blockquote": {
      borderLeft: `4px solid ${colors.primary}`,
      paddingLeft: spacing.md,
      marginLeft: 0,
      marginRight: 0,
      marginBottom: spacing.md,
      fontStyle: "italic",
      color: colors.textSecondary,
    },

    // Code
    "& code": {
      backgroundColor: colors.background,
      padding: "2px 6px",
      borderRadius: "4px",
      fontFamily: "monospace",
      fontSize: fontSizes.sm,
    },
    "& pre": {
      backgroundColor: colors.background,
      padding: spacing.md,
      borderRadius: "8px",
      overflowX: "auto",
      marginBottom: spacing.md,
    },
    "& pre code": {
      backgroundColor: "transparent",
      padding: 0,
    },
  },

  infoItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },

  primaryIcon: {
    color: colors.primary,
  },

  gallery: {
    backgroundColor: colors.iceBlue,
    padding: `${spacing.md} 16px`,
    margin: 0,
  },

  galleryTitle: {
    marginBottom: spacing.lg,
  },

  galleryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: spacing.md,
    padding: "0 16px",

    "@media (max-width: 900px)": {
      gridTemplateColumns: "repeat(3, 1fr)",
    },

    "@media (max-width: 600px)": {
      gridTemplateColumns: "repeat(2, 1fr)",
    },
  },

  galleryItem: {
    overflow: "hidden",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
    cursor: "pointer",
  },

  contentWrapper: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 16px",
  },

  galleryImage: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.3s ease",

    ":hover": {
      transform: "scale(1.05)",
    },
  } satisfies CSSProperties,
};
