import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Container,
  Grid,
  Typography,
  CircularProgress,
  Alert,
  Button,
  Chip,
  Rating,
  Box,
  Divider,
} from '@mui/material';
import { Property } from '@/types/property';
import { PropertyService } from '@/services/api';
import { Header } from '@/components/Header/Header';
import { BookingModal } from '@/components/BookingModal/BookingModal';
import {
  PropertyImage,
  PropertyInfo,
  AmenitiesContainer,
  BookingSection,
  LoadingContainer,
  BackButton,
  PriceText,
  LocationText,
  RatingContainer,
  DescriptionSection,
  PropertyHeader,
  PageContainer,
  ErrorAlert,
  LoadingText,
  PropertyTitle,
  PropertyLocation,
  LocationIcon,
  RatingValue,
  ReviewText,
  PropertyType,
  PropertyGrid,
  PropertyInfoSection,
  InfoGrid,
  SectionDivider,
  SectionTitle,
  DescriptionText,
  BookingContent,
  BookingButton,
  UnavailableText,
  PropertyInfoCard,
  PropertyInfoIcon,
  PropertyInfoLabel,
  PropertyInfoValue,
} from '@/styles/pages/property';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PeopleIcon from '@mui/icons-material/People';
import BedIcon from '@mui/icons-material/Bed';
import BathtubIcon from '@mui/icons-material/Bathtub';
import StarIcon from '@mui/icons-material/Star';
import { AmenityIcon } from '@/utils/amenityIcons';
import { ImageCarousel } from '@/components/ImageCarousel/ImageCarousel';
import Head from 'next/head';

export default function PropertyDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  useEffect(() => {
    if (id && typeof id === 'string') {
      loadProperty(id);
    }
  }, [id]);

  const loadProperty = async (propertyId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await PropertyService.getPropertyById(propertyId);
      setProperty(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar propriedade');
    } finally {
      setLoading(false);
    }
  };

  const handleBookingSuccess = () => {
    setBookingModalOpen(false);
  };

  if (loading) {
    return (
      <>
        <Head>
          <title>Carregando... - Seazone Portal</title>
        </Head>
        <Header />
        <LoadingContainer>
          <CircularProgress size={60} />
          <LoadingText variant="h6">
            Carregando propriedade...
          </LoadingText>
        </LoadingContainer>
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Head>
          <title>Erro - Seazone Portal</title>
        </Head>
        <Header />
        <PageContainer maxWidth="xl">
          <ErrorAlert severity="error">
            {error || 'Propriedade não encontrada'}
          </ErrorAlert>
          <Button variant="contained" onClick={() => router.back()}>
            Voltar
          </Button>
        </PageContainer>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{property.title} - Seazone Portal</title>
        <meta name="description" content={property.description} />
      </Head>
      
      <Header />
      
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <BackButton
          startIcon={<ArrowBackIcon />}
          onClick={() => router.back()}
          sx={{ mb: 3 }}
        >
          Voltar para a busca
        </BackButton>

        <PropertyHeader>
          <Box>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
              {property.title}
            </Typography>
            
            <LocationText variant="h6" color="text.secondary" sx={{ mb: 2 }}>
              <LocationOnIcon sx={{ mr: 1 }} />
              {property.location.city}, {property.location.state}, {property.location.country}
            </LocationText>

            <RatingContainer>
              {property.rating > 0 ? (
                <>
                  <StarIcon sx={{ color: '#FFB400', fontSize: 20 }} />
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#222222' }}>
                    {property.rating.toFixed(1)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    ({property.reviewsCount} avaliações)
                  </Typography>
                </>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                  Novo • Sem avaliações
                </Typography>
              )}
              <Chip
                label={property.isAvailable ? 'Disponível' : 'Indisponível'}
                size="small"
                color={property.isAvailable ? 'success' : 'error'}
                sx={{ fontWeight: 600, ml: 2 }}
              />
            </RatingContainer>
          </Box>
          
          <Chip
            label={property.type}
            variant="outlined"
            color="secondary"
            size="medium"
          />
        </PropertyHeader>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} md={8}>
            <ImageCarousel
              images={property.images}
              alt={property.title}
              height={400}
              showCounter={true}
              borderRadius={2}
            />

            <PropertyInfo sx={{ mt: 4 }}>
              <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 2, border: '1px solid #E0E0E0', borderRadius: 2 }}>
                    <PeopleIcon color="primary" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                      Hóspedes
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {property.maxGuests}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 2, border: '1px solid #E0E0E0', borderRadius: 2 }}>
                    <BedIcon color="primary" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                      Quartos
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {property.bedrooms}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 2, border: '1px solid #E0E0E0', borderRadius: 2 }}>
                    <BathtubIcon color="primary" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                      Banheiros
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {property.bathrooms}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <DescriptionSection>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Sobre esta acomodação
                </Typography>
                <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                  {property.description || `${property.type} localizado em ${property.location.city}, ${property.location.state}. Ideal para ${property.maxGuests} hóspedes, com ${property.bedrooms} quarto(s) e ${property.bathrooms} banheiro(s). Área de ${property.sizeM2}m².`}
                </Typography>
              </DescriptionSection>

              <Divider sx={{ my: 3 }} />

              <Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Comodidades
                </Typography>
                <AmenitiesContainer>
                  {property.amenities.map((amenity) => (
                    <AmenityIcon
                      key={amenity}
                      amenity={amenity}
                      size="large"
                      showLabel={true}
                    />
                  ))}
                </AmenitiesContainer>
              </Box>
            </PropertyInfo>
          </Grid>

          <Grid item xs={12} md={4}>
            <BookingSection elevation={3}>
              <Box sx={{ p: 3 }}>
                <PriceText variant="h4" gutterBottom>
                  R$ {property.pricePerNight.toFixed(2)}
                  <Typography component="span" variant="body1" color="text.secondary">
                    {' '}/ noite
                  </Typography>
                </PriceText>

                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={() => setBookingModalOpen(true)}
                  disabled={!property.isAvailable}
                  sx={{ mt: 3, py: 1.5 }}
                >
                  {property.isAvailable ? 'Simular Reserva' : 'Indisponível'}
                </Button>

                {property.isAvailable && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    align="center"
                    sx={{ mt: 2 }}
                  >
                    Você não será cobrado ainda
                  </Typography>
                )}
              </Box>
            </BookingSection>
          </Grid>
        </Grid>
      </Container>

      <BookingModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onSuccess={handleBookingSuccess}
        property={property}
      />
    </>
  );
}
