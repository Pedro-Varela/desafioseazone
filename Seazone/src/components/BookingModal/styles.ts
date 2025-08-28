import styled from 'styled-components';
import { Box, Paper, Typography, DialogTitle, Alert, Button } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export const ModalContent = styled(Box)`
  padding: 0;
`;

export const StyledDialogTitle = styled(DialogTitle)`
  padding-bottom: 16px;
`;

export const StyledAlert = styled(Alert)`
  margin-bottom: 24px;
`;

export const PropertySummary = styled(Box)`
  display: flex;
  align-items: flex-start;
  padding: 16px;
  background-color: #F9F9F9;
  border-radius: 12px;
`;

export const PropertyImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
`;

export const PropertyInfo = styled(Box)`
  flex-grow: 1;
  margin-left: 16px;
`;

export const LocationContainer = styled(Box)`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;

export const DatesPaper = styled(Paper)`
  padding: 24px;
  border: 1px solid #E0E0E0;
  height: 100%;
`;

export const GuestsPaper = styled(Paper)`
  padding: 24px;
  border: 1px solid #E0E0E0;
  height: 100%;
`;

export const SectionHeader = styled(Box)`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
`;

export const DateSummary = styled(Box)`
  margin-top: 16px;
  padding: 16px;
  background-color: #F5F5F5;
  border-radius: 8px;
`;

export const GuestCounter = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const GuestInfo = styled(Box)``;

export const CounterControls = styled(Box)`
  display: flex;
  align-items: center;
`;

export const CounterDisplay = styled(Typography)`
  margin: 0 16px;
  min-width: 20px;
  text-align: center;
`;

export const GuestSummary = styled(Box)`
  margin-top: 16px;
  padding: 16px;
  background-color: #F5F5F5;
  border-radius: 8px;
`;

export const ReviewSummaryPaper = styled(Paper)`
  padding: 24px;
  border: 1px solid #E0E0E0;
`;

export const PriceBreakdown = styled(Box)`
  background-color: #FAFAFA;
  padding: 20px;
  border-radius: 12px;
`;

export const PriceRow = styled(Box)`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

export const TotalPrice = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const SuccessIcon = styled(Box)`
  color: #4CAF50;
  margin-bottom: 16px;
`;

export const SuccessContent = styled(Box)`
  text-align: center;
  padding: 32px 0;
`;

export const SuccessCard = styled(Box)`
  max-width: 400px;
  margin: 0 auto 16px auto;
`;

export const SuccessTitle = styled(Typography)`
  font-weight: 600;
  color: #4CAF50;
  margin-bottom: 8px;
`;

export const SuccessSubtitle = styled(Typography)`
  color: text.secondary;
  margin-bottom: 8px;
`;

export const SuccessDescription = styled(Typography)`
  color: text.secondary;
  margin-bottom: 24px;
`;

export const SuccessCardContent = styled(Box)`
  margin-bottom: 16px;
`;

export const DialogTitleStyled = styled(Typography)`
  font-weight: 600;
`;

export const CalendarIconWrapper = styled(Box)`
  display: flex;
  align-items: center;
  cursor: pointer;
  margin-right: 8px;
  
  &:hover {
    opacity: 0.8;
  }
`;

export const PersonIconStyled = styled(PersonIcon)`
  margin-right: 8px;
  color: primary.main;
`;

export const SectionTitleStyled = styled(Typography)`
  font-weight: 600;
`;

export const GuestTypeTitle = styled(Typography)`
  font-weight: 500;
`;

export const WarningAlert = styled(Alert)`
  margin-top: 16px;
`;

export const ReviewTitle = styled(Typography)`
  font-weight: 600;
  margin-bottom: 16px;
`;

export const PropertyTitleStyled = styled(Typography)`
  font-weight: 600;
  margin-bottom: 8px;
`;

export const ReviewInfoValue = styled(Typography)`
  font-weight: 500;
`;

export const PriceTitleStyled = styled(Typography)`
  font-weight: 600;
  margin-bottom: 16px;
`;

export const TotalPriceStyled = styled(Typography)`
  font-weight: 700;
`;

export const DialogActionsStyled = styled(Box)`
  padding: 24px;
  padding-top: 0;
`;

export const BackButton = styled(Button)`
  margin-right: 8px;
`;

export const CancelButton = styled(Button)`
  margin-right: 8px;
`;

export const ActionButton = styled(Button)`
  min-width: 120px;
`;

export const InfoAlert = styled(Alert)`
  margin-bottom: 24px;
`;

export const PropertyInfoBox = styled(Box)`
  flex-grow: 1;
  margin-left: 16px;
`;

export const PropertyLocationBox = styled(Box)`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;

export const LocationIconStyled = styled(LocationOnIcon)`
  font-size: 16px;
  color: text.secondary;
  margin-right: 4px;
`;

export const DatePaper = styled(Paper)`
  padding: 24px;
  border: 1px solid #E0E0E0;
  height: 100%;
`;

export const SectionHeaderBox = styled(Box)`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
`;

export const DateSummaryBox = styled(Box)`
  margin-top: 16px;
  padding: 16px;
  background-color: #F5F5F5;
  border-radius: 8px;
`;

export const GuestPaper = styled(Paper)`
  padding: 24px;
  border: 1px solid #E0E0E0;
  height: 100%;
`;

export const GuestRowBox = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const GuestControlsBox = styled(Box)`
  display: flex;
  align-items: center;
`;

export const GuestCountText = styled(Typography)`
  margin: 0 16px;
  min-width: 20px;
  text-align: center;
`;

export const ReviewSummaryTitle = styled(Typography)`
  font-weight: 600;
  margin-bottom: 16px;
`;

export const ReviewPropertyBox = styled(Box)`
  flex-grow: 1;
  margin-left: 16px;
`;

export const ReviewInfoPaper = styled(Paper)`
  padding: 24px;
  border: 1px solid #E0E0E0;
`;

export const PriceRowBox = styled(Box)`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

export const TotalPriceRow = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
