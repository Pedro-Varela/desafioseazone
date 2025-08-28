import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Rating,
  Box,
  Badge,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import { Property } from '@/types/property';
import { ImageCarousel } from '@/components/ImageCarousel/ImageCarousel';
import {
  StyledCard,
  PriceText,
  LocationText,
  RatingContainer,
  AvailabilityChip,
  CardContentStyled,
  CardHeader,
  CardTitle,
  CardFooter,
  PriceContainer,
  PricePerNight,
} from './styles';
import Link from 'next/link';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <Link href={`/property/${property.id}`} style={{ textDecoration: 'none' }}>
      <StyledCard>
        <ImageCarousel
          images={property.images}
          alt={property.title}
          height={240}
          showCounter={true}
          lazy={true}
        />
        <CardContentStyled>
          <Box sx={{ flexGrow: 1 }}>
            <CardHeader>
              <CardTitle variant="h6">
                {property.title}
              </CardTitle>
              <AvailabilityChip
                label={property.isAvailable ? 'Disponível' : 'Indisponível'}
                size="small"
                available={property.isAvailable}
              />
            </CardHeader>
            
            <LocationText variant="body2" color="text.secondary">
              {property.location.city}, {property.location.state}, {property.location.country}
            </LocationText>

            <RatingContainer>
              <Rating 
                value={property.rating} 
                precision={0.1} 
                size="small" 
                readOnly 
                sx={{ color: '#FFB400' }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1, fontWeight: 500 }}>
                {property.rating > 0 ? property.rating.toFixed(1) : 'Novo'} 
                {property.reviewsCount > 0 && ` (${property.reviewsCount} avaliações)`}
              </Typography>
            </RatingContainer>
          </Box>

          <CardFooter>
            <PriceContainer>
              <PriceText variant="h6">
                R$ {property.pricePerNight.toFixed(2)}
              </PriceText>
              <PricePerNight variant="body2" color="text.secondary">
                / noite
              </PricePerNight>
            </PriceContainer>
            <Chip
              label={property.type}
              size="small"
              variant="outlined"
              color="secondary"
            />
          </CardFooter>
        </CardContentStyled>
      </StyledCard>
    </Link>
  );
};
