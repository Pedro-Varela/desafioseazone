import styled from 'styled-components';
import { Box, Button, Typography, Paper, Container, Alert, Chip, Divider, Grid } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export const LoadingContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  text-align: center;
`;

export const BackButton = styled(Button)`
  text-transform: none;
  font-weight: 500;
`;

export const PropertyHeader = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
`;

export const PropertyImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

export const PropertyInfo = styled(Box)`
  padding: 0;
`;

export const PriceText = styled(Typography)`
  font-weight: 700;
  color: #FF385C;
`;

export const LocationText = styled(Typography)`
  display: flex;
  align-items: center;
`;

export const RatingContainer = styled(Box)`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`;

export const DescriptionSection = styled(Box)`
  margin-bottom: 24px;
`;

export const AmenitiesContainer = styled(Box)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
  margin-top: 16px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 8px;
  }
`;

export const PropertyInfoCard = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 16px;
  border: 1px solid #E0E0E0;
  border-radius: 16px;
`;

export const PropertyInfoIcon = styled(Box)`
  font-size: 32px;
  margin-bottom: 8px;
  color: #1976D2;
`;

export const PropertyInfoLabel = styled(Typography)`
  margin-bottom: 4px;
`;

export const PropertyInfoValue = styled(Typography)`
  font-weight: 600;
`;

export const PageContainer = styled(Container)`
  padding: 32px 0;
`;

export const ErrorAlert = styled(Alert)`
  margin-bottom: 32px;
`;

export const LoadingText = styled(Typography)`
  margin-top: 16px;
`;

export const PropertyTitle = styled(Typography)`
  font-weight: 700;
  margin-bottom: 8px;
`;

export const PropertyLocation = styled(Typography)`
  margin-bottom: 16px;
  display: flex;
  align-items: center;
`;

export const LocationIcon = styled(LocationOnIcon)`
  margin-right: 8px;
`;

export const RatingValue = styled(Typography)`
  font-weight: 600;
  color: #222222;
`;

export const ReviewText = styled(Typography)`
  font-style: italic;
`;

export const PropertyType = styled(Chip)`
  font-weight: 600;
  margin-left: 16px;
`;

export const PropertyGrid = styled(Grid)`
  margin-top: 16px;
`;

export const PropertyInfoSection = styled(Box)`
  margin-top: 32px;
`;

export const InfoGrid = styled(Grid)`
  margin-bottom: 24px;
`;

export const SectionDivider = styled(Divider)`
  margin: 24px 0;
`;

export const SectionTitle = styled(Typography)`
  font-weight: 600;
  margin-bottom: 16px;
`;

export const DescriptionText = styled(Typography)`
  line-height: 1.7;
`;

export const BookingContent = styled(Box)`
  padding: 24px;
`;

export const BookingButton = styled(Button)`
  margin-top: 24px;
  padding: 12px 0;
`;

export const UnavailableText = styled(Typography)`
  margin-top: 16px;
  text-align: center;
`;

export const BookingSection = styled(Paper)`
  position: sticky;
  top: 24px;
  border-radius: 16px;
  border: 1px solid #DDDDDD;
`;
