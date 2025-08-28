import styled from 'styled-components';
import { Box, Container, Typography } from '@mui/material';

export const LoadingContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  text-align: center;
  padding: 48px 24px;
  background-color: transparent;
  border-radius: 12px;
  margin: 20px 0;
`;

export const EmptyStateContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  text-align: center;
  padding: 48px 24px;
`;

export const SidebarContainer = styled(Box)`
  width: 320px;
  min-width: 320px;
  background-color: #FAFAFA;
  border-right: 1px solid #E0E0E0;
  padding: 20px;
  overflow-y: auto;
  height: calc(100vh - 64px);
  position: sticky;
  top: 0;
  
  @media (max-width: 968px) {
    width: 280px;
    min-width: 280px;
    padding: 16px;
  }
  
  @media (max-width: 768px) {
    width: 100%;
    min-width: 100%;
    height: auto;
    position: relative;
    border-right: none;
    border-bottom: 1px solid #E0E0E0;
    padding: 16px;
  }
`;

export const MainContent = styled(Box)`
  flex: 1;
  overflow-x: hidden;
  
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const PageTitle = styled(Typography)`
  font-weight: 700;
  margin-bottom: 16px;
`;

export const PageSubtitle = styled(Typography)`
  color: text.secondary;
  margin-bottom: 24px;
`;

export const ResultsCount = styled(Typography)`
  margin-bottom: 24px;
  color: text.secondary;
`;

export const EmptyMessage = styled(Typography)`
  color: text.secondary;
  margin-bottom: 24px;
`;

export const PageContainer = styled(Container)`
  padding: 32px 0;
`;

export const PageHeader = styled(Box)`
  margin-bottom: 32px;
`;

export const MainLayout = styled(Box)`
  display: flex;
  flex-direction: row;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const LoadingText = styled(Typography)`
  margin-top: 16px;
`;
