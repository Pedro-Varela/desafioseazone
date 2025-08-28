import styled from 'styled-components';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import { AppBar, Toolbar, Typography } from '@mui/material';

export const HomeIcon = styled(HomeRoundedIcon)`
  font-size: 2rem;
`;

export const StyledAppBar = styled(AppBar)`
  background: linear-gradient(45deg, #1976d2 30%, #42a5f5 90%);
`;

export const StyledToolbar = styled(Toolbar)`
  justify-content: space-between;
`;

export const LogoText = styled(Typography)`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  color: white;
`;
