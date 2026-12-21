import { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";

import IMCBox from "../../../../components/IMCBox";
import IMCTypography from "../../../../components/IMCTypography";
import ContactCTA from "../../../../components/ContactCTA";

import { colors } from "../../../../styles/colors";
import { fontWeights } from "../../../../styles/fontWeights";
import { fontSizes } from "../../../../styles/fontSizes";
import { styles } from "./styles";

import { apiCallUnsecureGet, apiUrl } from "../../../../utils/api";
import { commonStyles } from "../../../../constants/commonStyles";
import NoDataFound from "../../../../components/NoDataFound";
import type { Doctor } from "./types";
const DoctorsDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const api = `${apiUrl.doctorDetails}?id=${id}`;

    apiCallUnsecureGet<Doctor>(
      api,
      (response) => {
        if (response.data) {
          setDoctor(response.data);
        } else {
          setDoctor(null);
        }
        setLoading(false);
      },
      () => {
        setLoading(false);
      },
    );
  }, [id, loading]);

  if (loading) {
    return (
      <IMCBox style={styles.statusContainer}>
        <IMCTypography>{t("common.loading")}</IMCTypography>
      </IMCBox>
    );
  }

  if (!doctor) {
    return (
      <IMCBox style={styles.statusContainer}>
        <IMCTypography>{t("doctorsDetails.notFound")}</IMCTypography>
      </IMCBox>
    );
  }

  return (
    <>
      {/* Hero */}
      <IMCBox style={styles.hero}>
        <IMCBox style={styles.heroContainer}>
          {/* Back Button */}
          <IMCBox
            onClick={() => navigate("/doctors")}
            style={styles.backButton}
          >
            {isArabic ? (
              <ArrowForwardIcon style={styles.backIcon} />
            ) : (
              <ArrowBackIcon style={styles.backIcon} />
            )}

            <IMCTypography
              variant="body"
              size={fontSizes.md}
              color={colors.white}
              style={styles.backText}
            >
              {t("doctorsDetails.allDoctors")}
            </IMCTypography>
          </IMCBox>

          {/* Doctor Info */}
          <IMCBox style={styles.doctorHeader}>
            <img
              src={doctor.image}
              alt={isArabic ? doctor.name_ar : doctor.name_en}
              style={styles.doctorImage}
            />

            <IMCBox>
              <IMCTypography
                variant="h2"
                size="42"
                weight={fontWeights.black}
                color={colors.white}
              >
                {isArabic ? doctor.name_ar : doctor.name_en}
              </IMCTypography>

              <IMCTypography
                variant="h3"
                size={fontSizes.lg}
                color={colors.light}
                style={{ ...styles.speciality, fontWeight: fontWeights.bold }}
              >
                {isArabic ? doctor.position_ar : doctor.position_en}
              </IMCTypography>

              <IMCBox style={styles.experience}>
                <AccessTimeIcon style={styles.lightIcon} />

                <IMCTypography variant="body" size="18" color={colors.light}>
                  {isArabic ? doctor.experience_ar : doctor.experience_en}{" "}
                  {t("doctorsDetails.yearsExperience")}
                </IMCTypography>
              </IMCBox>
            </IMCBox>
          </IMCBox>
        </IMCBox>
      </IMCBox>

      {/* Body */}
      <IMCBox style={styles.body}>
        <IMCBox style={styles.contentWrapper}>
          <IMCTypography style={commonStyles.sectionLabel}>
            {t("doctorsDetails.about")}
          </IMCTypography>

          <IMCBox
            style={{
              ...styles.about,
              direction: isArabic ? "rtl" : "ltr",
              textAlign: isArabic ? "right" : "left",
            }}
          >
            <div
              className="doctor-about-content"
              style={
                {
                  wordWrap: "break-word",
                  overflowWrap: "anywhere",
                  whiteSpace: "normal",
                } as React.CSSProperties
              }
              dangerouslySetInnerHTML={{
                __html: isArabic ? doctor.about_ar : doctor.about_en,
              }}
            />
          </IMCBox>

          {/* Apply HTML content styling globally via style tag */}
          <style
            dangerouslySetInnerHTML={{
              __html: `
              .doctor-about-content h1,
              .doctor-about-content h2,
              .doctor-about-content h3,
              .doctor-about-content h4,
              .doctor-about-content h5,
              .doctor-about-content h6 {
                font-weight: 700;
                line-height: 1.4;
                margin-top: 24px;
                margin-bottom: 16px;
                color: #3F3F3F;
              }
              .doctor-about-content h1 { font-size: 36px; }
              .doctor-about-content h2 { font-size: 30px; }
              .doctor-about-content h3 { font-size: 24px; }
              .doctor-about-content h4 { font-size: 20px; }
              .doctor-about-content h5,
              .doctor-about-content h6 { font-size: 18px; }

              .doctor-about-content p {
                margin-bottom: 16px;
                line-height: 1.3;
                color: #3F3F3F;
                font-size: 18px;
              }

              .doctor-about-content strong,
              .doctor-about-content b {
                font-weight: 700;
                color: #3F3F3F;
              }

              .doctor-about-content ul,
              .doctor-about-content ol {
                margin-bottom: 16px;
                padding-left: 32px;
                line-height: 1.3;
              }
              .doctor-about-content li {
                margin-bottom: 8px;
                font-size: 18px;
                color: #3F3F3F;
              }
              .doctor-about-content ul { list-style-type: disc; }
              .doctor-about-content ol { list-style-type: decimal; }

              .doctor-about-content ul ul,
              .doctor-about-content ol ol,
              .doctor-about-content ul ol,
              .doctor-about-content ol ul {
                margin-top: 8px;
                margin-bottom: 8px;
              }

              .doctor-about-content a {
                color: #005897;
                text-decoration: underline;
              }

              .doctor-about-content blockquote {
                border-left: 4px solid #005897;
                padding-left: 16px;
                margin-left: 0;
                margin-right: 0;
                margin-bottom: 16px;
                font-style: italic;
                color: #6B7280;
              }

              .doctor-about-content code {
                background-color: #D9D9D9;
                padding: 2px 6px;
                border-radius: 4px;
                font-family: monospace;
                font-size: 15px;
              }
              .doctor-about-content pre {
                background-color: #D9D9D9;
                padding: 16px;
                border-radius: 8px;
                overflow-x: auto;
                margin-bottom: 16px;
              }
              .doctor-about-content pre code {
                background-color: transparent;
                padding: 0;
              }
            `,
            }}
          />

          <Grid container spacing={4}>
            {/* Qualifications */}
            <Grid size={{ xs: 12, md: 4 }}>
              <IMCTypography style={commonStyles.sectionLabel}>
                {t("doctorsDetails.qualifications")}
              </IMCTypography>

              {doctor.qualifications?.length > 0 ? (
                doctor.qualifications.map((qualification) => (
                  <IMCBox key={qualification.id} style={styles.infoItem}>
                    <SchoolOutlinedIcon style={styles.primaryIcon} />

                    <IMCTypography variant="body" size={fontSizes.md}>
                      {isArabic ? qualification.name_ar : qualification.name_en}
                    </IMCTypography>
                  </IMCBox>
                ))
              ) : (
                <NoDataFound message={t("noData")} />
              )}
            </Grid>

            {/* Specializations */}
            <Grid size={{ xs: 12, md: 4 }}>
              <IMCTypography
                variant="h3"
                weight={fontWeights.bold}
                size="30"
                style={commonStyles.sectionLabel}
              >
                {t("doctorsDetails.specializations")}
              </IMCTypography>

              {doctor.specialists?.length > 0 ? (
                doctor.specialists.map((specialist) => (
                  <IMCBox key={specialist.id} style={styles.infoItem}>
                    <BookmarkBorderIcon style={styles.primaryIcon} />

                    <IMCTypography variant="body" size={fontSizes.md}>
                      {isArabic ? specialist.name_ar : specialist.name_en}
                    </IMCTypography>
                  </IMCBox>
                ))
              ) : (
                <NoDataFound message={t("noData")} />
              )}
            </Grid>

            {/* Awards */}
            <Grid size={{ xs: 12, md: 4 }}>
              <IMCTypography
                variant="h3"
                weight={fontWeights.bold}
                size="30"
                style={commonStyles.sectionLabel}
              >
                {t("doctorsDetails.awards")}
              </IMCTypography>

              {doctor.awards?.length > 0 ? (
                doctor.awards.map((award) => (
                  <IMCBox key={award.id} style={styles.infoItem}>
                    <EmojiEventsOutlinedIcon style={styles.primaryIcon} />

                    <IMCTypography variant="body" size={fontSizes.md}>
                      {isArabic ? award.name_ar : award.name_en}
                    </IMCTypography>
                  </IMCBox>
                ))
              ) : (
                <NoDataFound message={t("noData")} />
              )}
            </Grid>

            {/* Specializations */}
          </Grid>

          {/* Gallery */}
          <IMCTypography variant="h3" style={commonStyles.sectionTitle}>
            {t("doctorsDetails.gallery")}
          </IMCTypography>

          {doctor.images?.length > 0 ? (
            <IMCBox style={styles.galleryGrid}>
              {doctor.images.map((img) => (
                <IMCBox key={img.id} style={styles.galleryItem}>
                  <img
                    src={img.image}
                    alt={`Gallery ${img.id}`}
                    style={styles.galleryImage}
                  />
                </IMCBox>
              ))}
            </IMCBox>
          ) : (
            <NoDataFound message={t("noData")} />
          )}
        </IMCBox>
        <ContactCTA />
      </IMCBox>
    </>
  );
};

export default DoctorsDetails;
