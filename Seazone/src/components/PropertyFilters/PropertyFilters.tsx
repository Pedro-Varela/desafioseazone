import { PropertyService } from '@/services/api';
import { PropertyFilters as FilterType, PropertyType } from '@/types/property';
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Chip,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Slider,
  TextField,
  Typography
} from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import { 
  FilterSection, 
  FiltersPaper, 
  PriceRangeContainer,
  FiltersTitle,
  AvailabilityCheckbox,
  PriceLabelsContainer,
  ClearButtonContainer
} from './styles';

interface PropertyFiltersProps {
  filters: FilterType;
  onFiltersChange: (filters: FilterType) => void;
  onClearFilters: () => void;
}

const PROPERTY_TYPES: PropertyType[] = ['Apartamento', 'Casa', 'Chalé', 'Cabana', 'Flat', 'Studio', 'Cobertura', 'Loft', 'Sítio'];
const PRICE_RANGE = [0, 1000];

export const PropertyFilters: React.FC<PropertyFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
}) => {
  const [cities, setCities] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [amenities, setAmenities] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([
    filters.minPrice || PRICE_RANGE[0],
    filters.maxPrice || PRICE_RANGE[1]
  ]);

  useEffect(() => {
    loadFilterOptions();
  }, []);

  const loadFilterOptions = async () => {
    try {
      const [citiesData, statesData, amenitiesData] = await Promise.all([
        PropertyService.getAvailableCities(),
        PropertyService.getAvailableStates(),
        PropertyService.getAvailableAmenities(),
      ]);
      setCities(citiesData);
      setStates(statesData);
      setAmenities(amenitiesData);
    } catch (error) {
      console.error('Error loading filter options:', error);
    }
  };

  const handleFilterChange = (key: keyof FilterType, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  // Debounce function for price range
  const debouncedPriceChange = useCallback(
    (range: number[]) => {
      const timeoutId = setTimeout(() => {
        onFiltersChange({
          ...filters,
          minPrice: range[0],
          maxPrice: range[1],
        });
      }, 500); // Wait 500ms after user stops dragging
      
      return () => clearTimeout(timeoutId);
    },
    [filters, onFiltersChange]
  );

  const handlePriceRangeChange = (_: Event, newValue: number | number[]) => {
    const range = newValue as number[];
    setPriceRange(range);
  };

  const handlePriceRangeChangeCommitted = (_: Event | React.SyntheticEvent, newValue: number | number[]) => {
    const range = newValue as number[];
    onFiltersChange({
      ...filters,
      minPrice: range[0],
      maxPrice: range[1],
    });
  };

  const handleAmenitiesChange = (selectedAmenities: string[]) => {
    handleFilterChange('amenities', selectedAmenities);
  };

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== undefined && value !== null && 
    (Array.isArray(value) ? value.length > 0 : true)
  );

  return (
    <FiltersPaper elevation={2}>
      <FiltersTitle variant="h6" gutterBottom>
        Filtros de Busca
      </FiltersTitle>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <FilterSection>
            <FormControl fullWidth size="small">
              <InputLabel>Cidade</InputLabel>
              <Select
                value={filters.city || ''}
                label="Cidade"
                onChange={(e) => handleFilterChange('city', e.target.value || undefined)}
              >
                <MenuItem value="">Todas as cidades</MenuItem>
                {cities.map((city) => (
                  <MenuItem key={city} value={city}>
                    {city}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FilterSection>
        </Grid>

        <Grid item xs={12}>
          <FilterSection>
            <FormControl fullWidth size="small">
              <InputLabel>Estado</InputLabel>
              <Select
                value={filters.state || ''}
                label="Estado"
                onChange={(e) => handleFilterChange('state', e.target.value || undefined)}
              >
                <MenuItem value="">Todos os estados</MenuItem>
                {states.map((state) => (
                  <MenuItem key={state} value={state}>
                    {state}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FilterSection>
        </Grid>

        <Grid item xs={12}>
          <FilterSection>
            <FormControl fullWidth size="small">
              <InputLabel>Tipo de Imóvel</InputLabel>
              <Select
                value={filters.propertyType || ''}
                label="Tipo de Imóvel"
                onChange={(e) => handleFilterChange('propertyType', e.target.value || undefined)}
              >
                <MenuItem value="">Todos os tipos</MenuItem>
                {PROPERTY_TYPES.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FilterSection>
        </Grid>

        <Grid item xs={12}>
          <FilterSection>
            <TextField
              fullWidth
              type="number"
              label="Máximo de Hóspedes"
              value={filters.maxGuests || ''}
              onChange={(e) => handleFilterChange('maxGuests', e.target.value ? parseInt(e.target.value) : undefined)}
              inputProps={{ min: 1 }}
              size="small"
            />
          </FilterSection>
        </Grid>

        <Grid item xs={12}>
          <FilterSection>
            <TextField
              fullWidth
              type="number"
              label="Número de Quartos"
              value={filters.bedrooms || ''}
              onChange={(e) => handleFilterChange('bedrooms', e.target.value ? parseInt(e.target.value) : undefined)}
              inputProps={{ min: 0 }}
              size="small"
            />
          </FilterSection>
        </Grid>

        <Grid item xs={12}>
          <FilterSection>
            <Autocomplete
              multiple
              options={amenities}
              value={filters.amenities || []}
              onChange={(_, value) => handleAmenitiesChange(value)}
              renderTags={(tagValue, getTagProps) =>
                tagValue.map((option, index) => (
                  <Chip
                    label={option}
                    {...getTagProps({ index })}
                    key={option}
                    size="small"
                    color="secondary"
                  />
                ))
              }
              renderInput={(params) => (
                              <TextField
                {...params}
                label="Comodidades"
                placeholder="Selecione as comodidades"
                size="small"
              />
              )}
            />
          </FilterSection>
        </Grid>

        <Grid item xs={12}>
          <FilterSection>
            <AvailabilityCheckbox
              control={
                <Checkbox
                  checked={filters.availableOnly || false}
                  onChange={(e) => handleFilterChange('availableOnly', e.target.checked)}
                />
              }
              label="Somente imóveis disponíveis"
            />
          </FilterSection>
        </Grid>

        <Grid item xs={12}>
          <FilterSection>
            <Typography gutterBottom>Faixa de Preço (por noite)</Typography>
            <PriceRangeContainer>
              <Slider
                value={priceRange}
                onChange={handlePriceRangeChange}
                onChangeCommitted={handlePriceRangeChangeCommitted}
                valueLabelDisplay="auto"
                min={PRICE_RANGE[0]}
                max={PRICE_RANGE[1]}
                valueLabelFormat={(value) => `R$ ${value}`}
              />
              <PriceLabelsContainer>
                <Typography variant="body2">R$ {priceRange[0]}</Typography>
                <Typography variant="body2">R$ {priceRange[1]}</Typography>
              </PriceLabelsContainer>
            </PriceRangeContainer>
          </FilterSection>
        </Grid>

        <Grid item xs={12}>
          <ClearButtonContainer>
            <Button
              variant="outlined"
              onClick={onClearFilters}
              disabled={!hasActiveFilters}
              fullWidth
            >
              Limpar Filtros
            </Button>
          </ClearButtonContainer>
        </Grid>
      </Grid>
    </FiltersPaper>
  );
};
