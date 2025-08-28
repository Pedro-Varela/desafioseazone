import { Header } from '@/components/Header/Header';
import { PropertyCard } from '@/components/PropertyCard/PropertyCard';
import { PropertyFilters } from '@/components/PropertyFilters/PropertyFilters';
import { PropertyService } from '@/services/api';
import { 
  EmptyStateContainer, 
  LoadingContainer, 
  MainContent, 
  SidebarContainer,
  PageTitle,
  PageSubtitle,
  ResultsCount,
  EmptyMessage,
  PageContainer,
  PageHeader,
  MainLayout,
  LoadingText,
} from '@/styles/pages/home';
import { PropertyFilters as FilterType, Property } from '@/types/property';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import Head from 'next/head';
import { useEffect, useState } from 'react';

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterType>({});


  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async (appliedFilters?: FilterType) => {
    try {
      setLoading(true);
      setError(null);
      const data = await PropertyService.getProperties(appliedFilters || filters);
      setProperties(data);
    } catch (err) {
      console.error('Error loading properties:', err);
      setError(err instanceof Error ? err.message : 'Erro ao carregar propriedades');
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters: FilterType) => {
    setFilters(newFilters);
    setLoading(true);
    loadProperties(newFilters);
  };

  const handleClearFilters = () => {
    const emptyFilters: FilterType = {};
    setFilters(emptyFilters);
    setLoading(true);
    loadProperties(emptyFilters);
  };



  if (error) {
    return (
      <>
        <Head>
          <title>Seazone Portal - Erro</title>
        </Head>
        <Header />
        <Container maxWidth="xl" sx={{ py: 4 }}>
          <Alert severity="error" sx={{ mb: 4 }}>
            {error}
          </Alert>
          <Button variant="contained" onClick={() => loadProperties()}>
            Tentar Novamente
          </Button>
        </Container>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Seazone Portal - Encontre sua estadia perfeita</title>
        <meta name="description" content="Encontre acomodações incríveis para suas férias" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <Header />
      
      <MainLayout>
        <SidebarContainer>
          <PropertyFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
          />
        </SidebarContainer>
        
        <MainContent>
          <PageContainer maxWidth="xl">
            <PageHeader>
              <PageTitle variant="h4" gutterBottom>
                Encontre sua estadia perfeita
              </PageTitle>
              <PageSubtitle variant="body1">
                Descubra acomodações incríveis para suas próximas férias
              </PageSubtitle>
            </PageHeader>

            {loading ? (
              <LoadingContainer>
                <CircularProgress size={60} />
                <LoadingText variant="h6">
                  Carregando propriedades...
                </LoadingText>
              </LoadingContainer>
            ) : error ? (
              <EmptyStateContainer>
                <Alert severity="error" sx={{ mb: 2, width: '100%' }}>
                  {error}
                </Alert>
                <Typography variant="h5" gutterBottom>
                  Erro ao carregar propriedades
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Tente limpar os filtros ou recarregar a página
                </Typography>
              </EmptyStateContainer>
            ) : properties.length === 0 ? (
              <EmptyStateContainer>
                <Typography variant="h5" gutterBottom>
                  Nenhuma propriedade encontrada
                </Typography>
                <EmptyMessage variant="body1">
                  Tente ajustar os filtros ou limpar a busca
                </EmptyMessage>
              </EmptyStateContainer>
            ) : (
              <>
                <ResultsCount variant="h6">
                  {properties.length} propriedade{properties.length !== 1 ? 's' : ''} encontrada{properties.length !== 1 ? 's' : ''}
                </ResultsCount>
                
                <Grid container spacing={3}>
                  {properties.map((property) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={property.id}>
                      <PropertyCard property={property} />
                    </Grid>
                  ))}
                </Grid>
              </>
            )}
          </PageContainer>
        </MainContent>
      </MainLayout>
    </>
  );
}
