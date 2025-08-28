import React from 'react';
import WifiIcon from '@mui/icons-material/Wifi';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import KitchenIcon from '@mui/icons-material/Kitchen';
import TvIcon from '@mui/icons-material/Tv';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import PoolIcon from '@mui/icons-material/Pool';
import OutdoorGrillIcon from '@mui/icons-material/OutdoorGrill';
import BalconyIcon from '@mui/icons-material/Balcony';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import FireplaceIcon from '@mui/icons-material/Fireplace';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import FitnessCenter from '@mui/icons-material/FitnessCenter';
import HotTubIcon from '@mui/icons-material/HotTub';
import PetsIcon from '@mui/icons-material/Pets';
import { SvgIconComponent } from '@mui/icons-material';
import { Box, Typography, Tooltip } from '@mui/material';

interface AmenityIconMap {
  [key: string]: {
    icon: SvgIconComponent;
    label: string;
    color?: string;
  };
}

const amenityIconMap: AmenityIconMap = {
  'wifi': { icon: WifiIcon, label: 'Wi-Fi', color: '#2196F3' },
  'ar-condicionado': { icon: AcUnitIcon, label: 'Ar Condicionado', color: '#00BCD4' },
  'garagem': { icon: DirectionsCarIcon, label: 'Garagem', color: '#607D8B' },
  'cozinha-equipada': { icon: KitchenIcon, label: 'Cozinha Equipada', color: '#FF9800' },
  'smart-tv': { icon: TvIcon, label: 'Smart TV', color: '#9C27B0' },
  'lavadora': { icon: LocalLaundryServiceIcon, label: 'Lavadora', color: '#3F51B5' },
  'piscina': { icon: PoolIcon, label: 'Piscina', color: '#2196F3' },
  'churrasqueira': { icon: OutdoorGrillIcon, label: 'Churrasqueira', color: '#FF5722' },
  'varanda': { icon: BalconyIcon, label: 'Varanda', color: '#4CAF50' },
  'vista-mar': { icon: BeachAccessIcon, label: 'Vista para o Mar', color: '#00BCD4' },
  'lareira': { icon: FireplaceIcon, label: 'Lareira', color: '#FF5722' },
  'aquecimento': { icon: ThermostatIcon, label: 'Aquecimento', color: '#FF9800' },
  'academia': { icon: FitnessCenter, label: 'Academia', color: '#E91E63' },
  'jacuzzi': { icon: HotTubIcon, label: 'Jacuzzi', color: '#9C27B0' },
  'pet-friendly': { icon: PetsIcon, label: 'Pet Friendly', color: '#8BC34A' },
};

interface AmenityIconProps {
  amenity: string;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

export const AmenityIcon: React.FC<AmenityIconProps> = ({ 
  amenity, 
  size = 'medium', 
  showLabel = false 
}) => {
  const amenityData = amenityIconMap[amenity.toLowerCase()];
  
  if (!amenityData) {
    // Fallback para comodidades não mapeadas
    return showLabel ? (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1 }}>
        <Box
          sx={{
            width: size === 'small' ? 16 : size === 'large' ? 32 : 24,
            height: size === 'small' ? 16 : size === 'large' ? 32 : 24,
            bgcolor: '#E0E0E0',
            borderRadius: '50%',
          }}
        />
        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
          {amenity.replace('-', ' ')}
        </Typography>
      </Box>
    ) : (
      <Box
        sx={{
          width: size === 'small' ? 16 : size === 'large' ? 32 : 24,
          height: size === 'small' ? 16 : size === 'large' ? 32 : 24,
          bgcolor: '#E0E0E0',
          borderRadius: '50%',
        }}
      />
    );
  }

  const IconComponent = amenityData.icon;
  const iconSize = size === 'small' ? 16 : size === 'large' ? 32 : 24;

  const iconElement = (
    <IconComponent
      sx={{
        fontSize: iconSize,
        color: amenityData.color || '#666',
      }}
    />
  );

  if (showLabel) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1 }}>
        {iconElement}
        <Typography variant="body2">
          {amenityData.label}
        </Typography>
      </Box>
    );
  }

  return (
    <Tooltip title={amenityData.label} arrow>
      {iconElement}
    </Tooltip>
  );
};

export default AmenityIcon;
