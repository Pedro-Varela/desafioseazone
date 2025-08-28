import React, { useState } from 'react';
import { Box, IconButton, Typography, CircularProgress, Fade, Skeleton } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';

interface ImageCarouselProps {
  images: string[];
  alt: string;
  height?: number | string;
  showCounter?: boolean;
  borderRadius?: number | string;
  objectFit?: 'cover' | 'contain' | 'fill';
  lazy?: boolean; // Add lazy loading option
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  alt,
  height = 240,
  showCounter = true,
  borderRadius = 0,
  objectFit = 'cover',
  lazy = false
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoadErrors, setImageLoadErrors] = useState<Set<number>>(new Set());
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [isLoading, setIsLoading] = useState(true); // Start with loading true
  const [isVisible, setIsVisible] = useState(!lazy); // If not lazy, assume visible
  const [minLoadingTime, setMinLoadingTime] = useState(true); // Ensure minimum loading time
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading
  React.useEffect(() => {
    if (!lazy || !containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect(); // Stop observing once visible
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' } // Start loading when 10% visible or 50px before
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [lazy]);

  // Minimum loading time to prevent flashing
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setMinLoadingTime(false);
    }, 300); // 300ms minimum loading time

    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Reset index when images change
  React.useEffect(() => {
    setCurrentIndex(0);
    setImageLoadErrors(new Set());
    setLoadedImages(new Set());
    setIsLoading(true); // Reset loading state
    setMinLoadingTime(true); // Reset minimum loading time
  }, [images]);

  // Preload images only when visible (for lazy loading) or immediately (for non-lazy)
  React.useEffect(() => {
    if (!images || images.length === 0 || !isVisible) return;

    const preloadImage = (src: string, index: number) => {
      const img = new Image();
      img.onload = () => {
        setLoadedImages(prev => new Set(prev).add(index));
      };
      img.onerror = () => {
        setImageLoadErrors(prev => new Set(prev).add(index));
      };
      img.src = src;
    };

    // For lazy loading, only preload current image initially
    // For non-lazy, preload first few images
    if (lazy) {
      // Only preload current image for lazy loading
      const currentImg = images[currentIndex];
      if (currentImg && !loadedImages.has(currentIndex) && !imageLoadErrors.has(currentIndex)) {
        preloadImage(currentImg, currentIndex);
      }
    } else {
      // Preload first 3 images for better UX in listings
      images.slice(0, 3).forEach((src, index) => {
        if (src && !loadedImages.has(index) && !imageLoadErrors.has(index)) {
          preloadImage(src, index);
        }
      });
    }
  }, [images, loadedImages, imageLoadErrors, isVisible, currentIndex, lazy]);

  // Ensure currentIndex is within bounds
  React.useEffect(() => {
    if (currentIndex >= images.length) {
      setCurrentIndex(0);
    }
  }, [currentIndex, images.length]);

  const handlePrevious = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const handleImageError = (index: number) => {
    setImageLoadErrors(prev => new Set(prev).add(index));
  };

  // Control loading state
  React.useEffect(() => {
    if ((loadedImages.has(currentIndex) || imageLoadErrors.has(currentIndex)) && !minLoadingTime) {
      setIsLoading(false);
    } else {
      setIsLoading(true);
    }
  }, [currentIndex, loadedImages, imageLoadErrors, minLoadingTime]);

  // Get current image with fallback logic
  const getCurrentImage = () => {
    if (!images || images.length === 0) {
      return 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=400&fit=crop&auto=format';
    }
    
    const currentImg = images[currentIndex];
    if (!currentImg || imageLoadErrors.has(currentIndex)) {
      return 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=400&fit=crop&auto=format';
    }
    
    return currentImg;
  };

  const currentImage = getCurrentImage();
  const isCurrentImageLoaded = loadedImages.has(currentIndex) || imageLoadErrors.has(currentIndex);

  // Don't render if no images
  if (!images || images.length === 0) {
    return (
      <Box sx={{ position: 'relative', borderRadius }}>
        <Skeleton
          variant="rectangular"
          width="100%"
          height={height}
          sx={{
            borderRadius,
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.1)',
          }}
          animation="wave"
        />
        <Box
          component="img"
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=400&fit=crop&auto=format"
          alt={alt}
          sx={{
            width: '100%',
            height,
            objectFit,
            borderRadius,
            display: 'block',
            position: 'relative',
            zIndex: 1,
          }}
        />
      </Box>
    );
  }

  return (
    <Box 
      ref={containerRef}
      sx={{ 
        position: 'relative', 
        borderRadius,
        '&:hover .carousel-arrow': {
          opacity: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          color: 'black',
        }
      }}
    >
      {/* Skeleton placeholder - always visible until image loads or if not visible yet */}
      {(!isCurrentImageLoaded || !isVisible) && (
        <Skeleton
          variant="rectangular"
          width="100%"
          height={height}
          sx={{
            borderRadius,
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.1)',
          }}
          animation="wave"
        />
      )}

      {/* Loading spinner on top of skeleton */}
      {(isLoading || !isCurrentImageLoaded) && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1,
          }}
        >
          <CircularProgress size={40} sx={{ color: 'rgba(255, 255, 255, 0.8)' }} />
        </Box>
      )}

      {/* Image with fade transition */}
      <Box
        component="img"
        src={currentImage}
        alt={alt}
        key={`${currentIndex}-${currentImage}`}
        sx={{
          width: '100%',
          height,
          objectFit,
          borderRadius,
          display: 'block',
          opacity: isCurrentImageLoaded && !isLoading ? 1 : 0,
          transition: 'opacity 0.3s ease-in-out',
          position: 'relative',
          zIndex: 2,
        }}
        onError={(e) => {
          handleImageError(currentIndex);
          setIsLoading(false);
          e.currentTarget.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=400&fit=crop&auto=format';
        }}
        onLoad={() => {
          setLoadedImages(prev => new Set(prev).add(currentIndex));
          setIsLoading(false);
        }}
      />

      {images.length > 1 && (
        <>
          {/* Contador de imagens */}
          {showCounter && (
            <Box
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                color: 'white',
                borderRadius: 1,
                px: 1,
                py: 0.5,
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                fontSize: '0.75rem',
                zIndex: 2,
              }}
            >
              <PhotoLibraryIcon sx={{ fontSize: 14 }} />
              {currentIndex + 1} / {images.length}
            </Box>
          )}

          {/* Seta anterior */}
          <IconButton
            className="carousel-arrow"
            onClick={handlePrevious}
            sx={{
              position: 'absolute',
              left: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              color: 'white',
              width: 32,
              height: 32,
              zIndex: 2,
              opacity: 0.6,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                color: 'black',
                transform: 'translateY(-50%) scale(1.1)',
              },
            }}
          >
            <ArrowBackIosIcon sx={{ fontSize: 16, ml: 0.5 }} />
          </IconButton>

          {/* Seta próxima */}
          <IconButton
            className="carousel-arrow"
            onClick={handleNext}
            sx={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              color: 'white',
              width: 32,
              height: 32,
              zIndex: 2,
              opacity: 0.6,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                color: '#333',
                transform: 'translateY(-50%) scale(1.1)',
              },
            }}
          >
            <ArrowForwardIosIcon sx={{ fontSize: 16 }} />
          </IconButton>

          {/* Indicadores de pontos */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 8,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 0.5,
              zIndex: 2,
            }}
          >
            {images.map((_, index) => (
              <Box
                key={`indicator-${index}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIndex(index);
                }}
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: index === currentIndex ? 'white' : 'rgba(255, 255, 255, 0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: 'white',
                    transform: 'scale(1.2)',
                  },
                }}
              />
            ))}
          </Box>
        </>
      )}
    </Box>
  );
};

export default ImageCarousel;
