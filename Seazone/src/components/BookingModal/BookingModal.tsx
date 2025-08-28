import { Property } from '@/types/property';
import AddIcon from '@mui/icons-material/Add';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PersonIcon from '@mui/icons-material/Person';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Slide,
  TextField,
  Typography
} from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import React, { useState } from 'react';
import {
  ModalContent,
  PriceBreakdown,
  PropertySummary,
  SuccessIcon,
  TotalPrice,
  SuccessContent,
  SuccessCard,
  SuccessTitle,
  SuccessSubtitle,
  SuccessDescription,
  DialogTitleStyled,
  CalendarIconWrapper,
  PersonIconStyled,
  SectionTitleStyled,
  GuestTypeTitle,
  WarningAlert,
  ReviewTitle,
  PropertyTitleStyled,
  ReviewInfoValue,
  PriceTitleStyled,
  TotalPriceStyled,
  DialogActionsStyled,
  BackButton,
  CancelButton,
  ActionButton,
  SuccessCardContent,
  InfoAlert,
  PropertyInfoBox,
  PropertyLocationBox,
  LocationIconStyled,
  DatePaper,
  SectionHeaderBox,
  DateSummaryBox,
  GuestPaper,
  GuestRowBox,
  GuestControlsBox,
  GuestCountText,
  ReviewSummaryTitle,
  ReviewPropertyBox,
  ReviewInfoPaper,
  PriceRowBox,
  TotalPriceRow,
} from './styles';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  property: Property;
}

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  onClose,
  onSuccess,
  property,
}) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [step, setStep] = useState(1);
  
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };
  
  const nights = calculateNights();
  const totalGuests = adults + children;
  const subtotal = property.pricePerNight * nights;
  const serviceFee = subtotal * 0.05;
  const cleaningFee = 50;
  const total = subtotal + serviceFee + cleaningFee;
  
  React.useEffect(() => {
    if (open && !checkIn) {
      const today = new Date();
      const checkInDate = new Date(today);
      checkInDate.setDate(today.getDate() + 7);
      const checkOutDate = new Date(today);
      checkOutDate.setDate(today.getDate() + 10);
      
      setCheckIn(checkInDate.toISOString().split('T')[0]);
      setCheckOut(checkOutDate.toISOString().split('T')[0]);
    }
  }, [open, checkIn]);

  const handleConfirmBooking = async () => {
    setIsConfirming(true);
    
      setTimeout(() => {
      setIsConfirming(false);
      setStep(3);
      
      setTimeout(() => {
        handleClose();
        onSuccess();
      }, 3000);
    }, 1500);
  };

  const handleClose = () => {
    if (!isConfirming) {
      setStep(1);
      setIsConfirmed(false);
      setCheckIn('');
      setCheckOut('');
      setAdults(2);
      setChildren(0);
      setInfants(0);
      onClose();
    }
  };

  const handleNextStep = () => {
    if (step === 1 && checkIn && checkOut && totalGuests <= property.maxGuests) {
      setStep(2);
    }
  };

  const handleBackStep = () => {
    if (step === 2) {
      setStep(1);
    }
  };

  const isStep1Valid = checkIn && checkOut && totalGuests > 0 && totalGuests <= property.maxGuests;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };
  
  if (step === 3) {
    return (
      <Dialog
        open={open}
        TransitionComponent={Transition}
        maxWidth="sm"
        fullWidth
        onClose={handleClose}
      >
        <ModalContent>
          <SuccessContent>
            <SuccessIcon>
              <CheckCircleIcon sx={{ fontSize: 80 }} />
            </SuccessIcon>
            <SuccessTitle variant="h4" gutterBottom>
              Reserva Confirmada!
            </SuccessTitle>
            <SuccessSubtitle variant="body1" color="text.secondary">
              Sua simulação de reserva foi realizada com sucesso.
            </SuccessSubtitle>
            <SuccessDescription variant="body2" color="text.secondary">
              Um email de confirmação foi enviado com todos os detalhes da sua reserva.
            </SuccessDescription>
            <SuccessCard>
              <SuccessCardContent>
                <Typography variant="h6" gutterBottom>
                  {property.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatDate(checkIn)} - {formatDate(checkOut)} • {nights} noite{nights !== 1 ? 's' : ''}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {totalGuests} hóspede{totalGuests !== 1 ? 's' : ''}
                </Typography>
                <Divider />
                <SuccessTitle variant="h6">
                  Total: R$ {total.toFixed(2)}
                </SuccessTitle>
              </SuccessCardContent>
            </SuccessCard>
          </SuccessContent>
        </ModalContent>
      </Dialog>
    );
  }

  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      maxWidth="md"
      fullWidth
      onClose={handleClose}
    >
      <DialogTitle sx={{ pb: 2 }}>
        <DialogTitleStyled variant="h5">
          {step === 1 ? 'Reserve sua estadia' : 'Revisar e confirmar'}
        </DialogTitleStyled>
      </DialogTitle>

      <DialogContent>
        <ModalContent>
          <InfoAlert severity="info">
            Esta é uma simulação de reserva. Nenhuma cobrança será realizada.
          </InfoAlert>

          {step === 1 ? (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <PropertySummary>
                  <img
                    src={property.images[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=80&h=80&fit=crop&auto=format'}
                    alt={property.title}
                    style={{
                      width: 80,
                      height: 80,
                      objectFit: 'cover',
                      borderRadius: 8,
                    }}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=80&h=80&fit=crop&auto=format';
                    }}
                  />
                  <Box sx={{ flexGrow: 1, ml: 2 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      {property.title}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <LocationOnIcon sx={{ fontSize: 16, color: 'text.secondary', mr: 0.5 }} />
                      <Typography variant="body2" color="text.secondary">
                        {property.location.city}, {property.location.state}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {property.type} • Até {property.maxGuests} hóspedes
                    </Typography>
                    <Chip 
                      label={`R$ ${property.pricePerNight.toFixed(2)}/noite`}
                      color="primary"
                      size="small"
                      sx={{ mt: 1 }}
                    />
                  </Box>
                </PropertySummary>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, border: '1px solid #E0E0E0', height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box 
                      component="span" 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        cursor: 'pointer',
                        mr: 1,
                        '&:hover': {
                          opacity: 0.8
                        }
                      }}
                    >
                      <CalendarTodayIcon sx={{ color: 'primary.main', '&:hover': { cursor: 'pointer' } }} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Datas da estadia
                    </Typography>
                  </Box>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Check-in"
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        InputLabelProps={{ shrink: true }}
                        inputProps={{
                          min: new Date().toISOString().split('T')[0]
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Check-out"
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        InputLabelProps={{ shrink: true }}
                        inputProps={{
                          min: checkIn || new Date().toISOString().split('T')[0]
                        }}
                      />
                    </Grid>
                  </Grid>

                  {checkIn && checkOut && (
                    <Box sx={{ mt: 2, p: 2, bgcolor: '#F5F5F5', borderRadius: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>{nights} noite{nights !== 1 ? 's' : ''}</strong>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(checkIn)} - {formatDate(checkOut)}
                      </Typography>
                    </Box>
                  )}
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, border: '1px solid #E0E0E0', height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Hóspedes
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        Adultos
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        13 anos ou mais
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        disabled={adults <= 1}
                        size="small"
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 2, minWidth: 20, textAlign: 'center' }}>
                        {adults}
                      </Typography>
                      <IconButton
                        onClick={() => setAdults(adults + 1)}
                        disabled={adults + children >= property.maxGuests}
                        size="small"
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        Crianças
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        2-12 anos
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        disabled={children <= 0}
                        size="small"
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 2, minWidth: 20, textAlign: 'center' }}>
                        {children}
                      </Typography>
                      <IconButton
                        onClick={() => setChildren(children + 1)}
                        disabled={adults + children >= property.maxGuests}
                        size="small"
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        Bebês
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Menos de 2 anos
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton
                        onClick={() => setInfants(Math.max(0, infants - 1))}
                        disabled={infants <= 0}
                        size="small"
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 2, minWidth: 20, textAlign: 'center' }}>
                        {infants}
                      </Typography>
                      <IconButton
                        onClick={() => setInfants(infants + 1)}
                        size="small"
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  {totalGuests > property.maxGuests && (
                    <Alert severity="warning" sx={{ mt: 2 }}>
                      Esta propriedade acomoda no máximo {property.maxGuests} hóspedes.
                    </Alert>
                  )}

                  <Box sx={{ mt: 2, p: 2, bgcolor: '#F5F5F5', borderRadius: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      <strong>{totalGuests} hóspede{totalGuests !== 1 ? 's' : ''}</strong>
                      {infants > 0 && ` + ${infants} bebê${infants !== 1 ? 's' : ''}`}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          ) : (
            <Grid container spacing={3}>
              <Grid item xs={12} md={7}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Resumo da reserva
                </Typography>
                
                <PropertySummary sx={{ mb: 3 }}>
                  <img
                    src={property.images[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=80&h=80&fit=crop&auto=format'}
                    alt={property.title}
                    style={{
                      width: 80,
                      height: 80,
                      objectFit: 'cover',
                      borderRadius: 8,
                    }}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=80&h=80&fit=crop&auto=format';
                    }}
                  />
                  <Box sx={{ flexGrow: 1, ml: 2 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      {property.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {property.location.city}, {property.location.state}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {property.type}
                    </Typography>
                  </Box>
                </PropertySummary>

                <Paper sx={{ p: 3, border: '1px solid #E0E0E0' }}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Check-in
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {formatDate(checkIn)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Check-out
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {formatDate(checkOut)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Hóspedes
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {totalGuests} hóspede{totalGuests !== 1 ? 's' : ''}
                        {infants > 0 && `, ${infants} bebê${infants !== 1 ? 's' : ''}`}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Duração
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {nights} noite{nights !== 1 ? 's' : ''}
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>

              <Grid item xs={12} md={5}>
                <PriceBreakdown>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Detalhes do preço
                  </Typography>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body1">
                      R$ {property.pricePerNight.toFixed(2)} x {nights} noite{nights !== 1 ? 's' : ''}
                    </Typography>
                    <Typography variant="body1">
                      R$ {subtotal.toFixed(2)}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body1">Taxa de limpeza</Typography>
                    <Typography variant="body1">R$ {cleaningFee.toFixed(2)}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body1">Taxa de serviço</Typography>
                    <Typography variant="body1">R$ {serviceFee.toFixed(2)}</Typography>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <TotalPrice>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      Total: R$ {total.toFixed(2)}
                    </Typography>
                  </TotalPrice>
                </PriceBreakdown>
              </Grid>
            </Grid>
          )}
        </ModalContent>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        {step === 2 && (
          <Button
            onClick={handleBackStep}
            variant="outlined"
            disabled={isConfirming}
            sx={{ mr: 1 }}
          >
            Voltar
          </Button>
        )}
        <Button
          onClick={handleClose}
          variant="outlined"
          disabled={isConfirming}
          sx={{ mr: 1 }}
        >
          Cancelar
        </Button>
        {step === 1 ? (
          <Button
            onClick={handleNextStep}
            variant="contained"
            disabled={!isStep1Valid}
            sx={{ minWidth: 120 }}
          >
            Continuar
          </Button>
        ) : (
          <Button
            onClick={handleConfirmBooking}
            variant="contained"
            disabled={isConfirming}
            sx={{ minWidth: 120 }}
          >
            {isConfirming ? 'Confirmando...' : 'Confirmar Reserva'}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};
