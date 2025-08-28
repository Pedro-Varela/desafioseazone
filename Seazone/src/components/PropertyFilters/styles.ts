import styled from 'styled-components';
import { Paper, Box, Typography, FormControlLabel } from '@mui/material';

export const FiltersPaper = styled(Paper)`
  padding: 0;
  margin-bottom: 0;
  border-radius: 0;
  box-shadow: none;
  background-color: transparent;
  elevation: 0;
`;

export const FilterSection = styled(Box)`
  margin-bottom: 12px;
`;

export const PriceRangeContainer = styled(Box)`
  padding: 0 8px;
`;

export const FiltersTitle = styled(Typography)`
  font-weight: 600;
  margin-bottom: 16px;
`;

export const AvailabilityCheckbox = styled(FormControlLabel)`
  margin-top: 8px;
`;

export const PriceLabelsContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
`;

export const ClearButtonContainer = styled(Box)`
  display: flex;
  justify-content: center;
  margin-top: 16px;
`;
