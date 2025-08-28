import { HomeIcon, LogoText, StyledAppBar, StyledToolbar } from '@/components/Header/styles';
import { Container } from '@mui/material';
import Link from 'next/link';
import React from 'react';

export const Header: React.FC = () => {
  return (
    <StyledAppBar position="sticky" elevation={1}>
      <Container maxWidth="xl">
        <StyledToolbar>
          <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <LogoText
              variant="h5"
            >
              <HomeIcon />
              Seazone Portal
            </LogoText>
          </Link>
        </StyledToolbar>
      </Container>
    </StyledAppBar>
  );
};
