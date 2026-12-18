import { colors } from "../../../../styles/colors";
import { fontSizes } from "../../../../styles/fontSizes";
import { spacing } from "../../../../styles/spacing";
import { fontWeights } from "../../../../styles/fontWeights";
import type { CSSProperties } from "react";
import type { SystemStyleObject, Theme } from "@mui/system";
export const styles: Record<string, SystemStyleObject<Theme>> = {
  heroContainer: {
    mx: "auto",
    px: 3,
    py: 5,
    background: colors.primaryTeal,
  },
  alignCenter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    boxSizing: "border-box",
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      md: "60% 2fr",
    },
    gap: 4,
    alignItems: "center",
  },

  hospitalImage: {
    width: "100%",
    height: {
      xs: 250,
      md: 350,
    },
    objectFit: "cover",
    borderRadius: 3,
    boxShadow: 3,
  },

  hospitalInfo: {
    display: "flex",
    flexDirection: "column",
  },

  backButton: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    cursor: "pointer",
    width: "fit-content",
    mb: 2,
  },

  backText: {
    cursor: "pointer",
  },

  hospitalTitle: {
    fontWeight: fontWeights.bold,
    color: colors.white,
  },

  location: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    mb: 2,
    mt: 2,
  },
  imageGallery: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  mainHospitalImage: {
    width: "100%",
    maxWidth: "100%",
    height: {
      xs: 250,
      sm: 350,
      md: "auto",
      lg: 500,
    },
    maxHeight: {
      xs: 200,
      sm: 400,
      md: 500,
      lg: "auto",
    },
    objectFit: "contain",
    objectPosition: "center",
    borderRadius: "16px",
    display: "block",
    boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.15)",
  },

  thumbnailContainer: {
    display: "flex",
    gap: "10px",
    overflowX: "auto",
  },

  thumbnailImage: {
    width: "90px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "12px",
    cursor: "pointer",
    flexShrink: 0,
    border: "2px solid transparent",
    transition: "all 0.2s ease",
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",

    "&:hover": {
      opacity: 0.8,
    },
  },

  activeThumbnail: {
    border: "2px solid",
    borderColor: "primary.main",
  },
  content: {
    px: spacing.lg,
    py: 4,
    maxWidth: "1200px",
    width: "100%",
    boxSizing: "border-box",
    overflow: "hidden",
  },

  description: {
    mb: 4,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      md: "1fr 1fr",
    },
    gap: 4,
  },

  sectionTitle: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    mb: 2,
  },

  facilityIcon: {
    color: colors.primaryDarkBlue,
    fontSize: fontSizes.md,
  },

  facilityItem: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    mb: 1,
  },

  facilityCheckIcon: {
    color: colors.primary,
    fontSize: 20,
    flexShrink: 0,
  },

  facility: {
    flex: 1,
  },

  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: 1,
  },

  chip: {
    borderRadius: 2,
  },

  proceduresSection: {
    px: spacing.base,
    py: 4,
    background: colors.lightBlue,
  },

  cardsGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "repeat(2, 1fr)",
      sm: "repeat(3, 1fr)",
      md: "repeat(4, 1fr)",
      lg: "repeat(6, 1fr)",
    },
    gap: 2,
    mt: 3,
  },

  doctorsSection: {
    px: spacing.base,
    py: 4,
  },
  governmentLogos: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "18px",
  },

  governmentLogo: {
    width: "50px",
    height: "50px",
    objectFit: "contain",
    backgroundColor: colors.white,
    // borderRadius: "8px",
    padding: "5px",
    borderRadius: "50%",
  },
};
export const backTextStyle: CSSProperties = {
  cursor: "pointer",
};
export const backButtonStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  cursor: "pointer",
  width: "fit-content",
  marginBottom: "16px",
};
