import styled from 'styled-components';
import { Box, IconButton, Skeleton } from '@mui/material';

export const CarouselContainer = styled(Box)<{ borderRadius?: number | string }>`
  position: relative;
  border-radius: ${props => props.borderRadius || 0}px;
  
  &:hover .carousel-arrow {
    opacity: 1;
    background-color: rgba(255, 255, 255, 0.9);
    color: black;
  }
`;

export const CarouselImage = styled(Box)<{ 
  height: number | string; 
  borderRadius?: number | string;
}>`
  width: 100%;
  height: ${props => typeof props.height === 'number' ? props.height + 'px' : props.height};
  object-fit: cover;
  border-radius: ${props => props.borderRadius || 0}px;
  display: block;
  opacity: ${props => props.className?.includes('loaded') ? 1 : 0};
  transition: opacity 0.3s ease-in-out;
  position: relative;
  z-index: 2;
`;

export const SkeletonPlaceholder = styled(Skeleton)<{ 
  height: number | string; 
  borderRadius?: number | string;
}>`
  border-radius: ${props => props.borderRadius || 0}px;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  background-color: rgba(0, 0, 0, 0.1);
`;

export const LoadingSpinner = styled(Box)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
`;

export const CarouselArrow = styled(IconButton)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(0, 0, 0, 0.3);
  color: white;
  width: 32px;
  height: 32px;
  z-index: 2;
  opacity: 0.6;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.95);
    color: #333;
    transform: translateY(-50%) scale(1.1);
  }
  
  &.left {
    left: 8px;
  }
  
  &.right {
    right: 8px;
  }
`;

export const ImageCounter = styled(Box)`
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  border-radius: 8px;
  padding: 4px 8px;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  z-index: 2;
`;

export const IndicatorsContainer = styled(Box)`
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 4px;
  z-index: 2;
`;

export const Indicator = styled(Box)<{ active: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${props => props.active ? 'white' : 'rgba(255, 255, 255, 0.5)'};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: white;
    transform: scale(1.2);
  }
`;

export const FallbackContainer = styled(Box)<{ 
  height: number | string; 
  borderRadius?: number | string;
}>`
  position: relative;
  border-radius: ${props => props.borderRadius || 0}px;
`;

export const FallbackImage = styled(Box)<{ 
  height: number | string; 
  borderRadius?: number | string;
}>`
  width: 100%;
  height: ${props => typeof props.height === 'number' ? props.height + 'px' : props.height};
  object-fit: cover;
  border-radius: ${props => props.borderRadius || 0}px;
  display: block;
  position: relative;
  z-index: 1;
`;
