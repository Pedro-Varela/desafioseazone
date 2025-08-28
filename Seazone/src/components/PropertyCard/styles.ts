import styled from 'styled-components';
import { Card, Typography, Chip, CardContent, Box } from '@mui/material';

export const StyledCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  }
`;

export const CardContentStyled = styled(CardContent)`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  padding: 16px;
  height: 100%;
  min-height: 160px;
  justify-content: space-between;
`;

export const PriceText = styled(Typography)`
  font-weight: 600;
  color: #FF385C;
`;

export const LocationText = styled(Typography)`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const RatingContainer = styled(Box)`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  gap: 4px;
`;

interface AvailabilityChipProps {
  available: boolean;
}

export const AvailabilityChip = styled(Chip)<AvailabilityChipProps>`
  background-color: ${props => props.available ? '#E8F5E8' : '#FFEBEE'};
  color: ${props => props.available ? '#2E7D32' : '#C62828'};
  font-weight: 500;
  border: 1px solid ${props => props.available ? '#4CAF50' : '#F44336'};
  position: static;
  display: inline-flex;
`;

export const CardHeader = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

export const CardTitle = styled(Typography)`
  font-weight: 600;
  flex-grow: 1;
  margin-right: 8px;
`;

export const CardFooter = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 16px;
`;

export const PriceContainer = styled(Box)`
  display: flex;
  align-items: baseline;
  gap: 4px;
`;

export const PricePerNight = styled(Typography)`
  color: text.secondary;
`;
