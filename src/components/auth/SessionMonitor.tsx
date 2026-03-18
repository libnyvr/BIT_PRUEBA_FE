'use client';
import { useEffect, useCallback, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  Modal, ModalOverlay, ModalContent,
  ModalBody, Button, Text, VStack, HStack, Box
} from '@chakra-ui/react';
import Cookies from 'js-cookie';
import { authService } from '@/services/authService';
import { isTokenExpired } from '@/utils/jwtUtils';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';

const INACTIVITY_LIMIT = 600000;     
const WARNING_COUNTDOWN = 10;        
const TOKEN_CHECK_INTERVAL = 300000;   

export default function SessionMonitor() {
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);
  const tokenCheckRef = useRef<NodeJS.Timeout | null>(null);
  const [showInactivityWarning, setShowInactivityWarning] = useState(false);
  const [countdown, setCountdown] = useState(WARNING_COUNTDOWN);
  const isInactivityActiveRef = useRef(false);
  const showInactivityWarningRef = useRef(false);
  const isLoginPage = pathname === '/login';

  const logoutByToken = useCallback(() => {
    if (isInactivityActiveRef.current) return;
    authService.clearSession();
    window.location.href = '/login?razon=turno';
  }, []);

  const logoutByInactivity = useCallback(() => {
    isInactivityActiveRef.current = false;
    showInactivityWarningRef.current = false;
    setShowInactivityWarning(false);
    if (countdownRef.current) clearInterval(countdownRef.current);
    authService.clearSession();
    window.location.href = '/login?razon=inactividad';
  }, []);

  useEffect(() => {
    if (isLoginPage) return;
    tokenCheckRef.current = setInterval(() => {
      const token = Cookies.get('auth_token');
      if (!token || isTokenExpired(token)) {
        if (tokenCheckRef.current) clearInterval(tokenCheckRef.current);
        logoutByToken();
      }
    }, TOKEN_CHECK_INTERVAL);
    return () => {
      if (tokenCheckRef.current) clearInterval(tokenCheckRef.current);
    };
  }, [logoutByToken, isLoginPage]);

  const showInactivityModal = useCallback(() => {
    isInactivityActiveRef.current = true;
    showInactivityWarningRef.current = true;
    setShowInactivityWarning(true);
    setCountdown(WARNING_COUNTDOWN);
    let seconds = WARNING_COUNTDOWN;

    countdownRef.current = setInterval(() => {
      seconds -= 1;
      setCountdown(seconds);
      if (seconds <= 0) {
        if (countdownRef.current) clearInterval(countdownRef.current);
        logoutByInactivity();
      }
    }, 1000);
  }, [logoutByInactivity]);

  const handleContinuar = () => {
    isInactivityActiveRef.current = false;
    showInactivityWarningRef.current = false;
    if (countdownRef.current) clearInterval(countdownRef.current);
    setShowInactivityWarning(false);
    resetTimer();
  };

  const handleSalir = () => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    logoutByInactivity();
  };

  const resetTimer = useCallback(() => {
    if (showInactivityWarningRef.current) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(showInactivityModal, INACTIVITY_LIMIT);
  }, [showInactivityModal]);

  useEffect(() => {
    if (isLoginPage) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
      return;
    }
    const events = ['mousedown', 'keydown', 'scroll', 'click', 'touchstart'];
    events.forEach(e => window.addEventListener(e, resetTimer));
    resetTimer();
    return () => {
      events.forEach(e => window.removeEventListener(e, resetTimer));
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [resetTimer, isLoginPage]);

  return (
    <Modal isOpen={showInactivityWarning} onClose={handleContinuar} isCentered closeOnOverlayClick={false}>
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(8px)" />
      <ModalContent borderRadius="3xl" boxShadow="2xl" bg="white" mx={4} maxW="360px" textAlign="center">
        <ModalBody py={10} px={10}>
          <VStack spacing={6}>
            <Text fontSize="2xl" fontWeight="600" color="#1a2a3a">
              {getMensaje(ValidationErrorCodes.SIGUES_AHI)}
            </Text>
            <Text fontSize="xs" fontWeight="bold" color="gray.400" letterSpacing="1px" textTransform="uppercase">
              {getMensaje(ValidationErrorCodes.SESION_EXPIRA)}
            </Text>
            <Box
              w="80px" h="80px"
              borderRadius="full"
              border="3px solid"
              borderColor={countdown <= 5 ? "red.400" : "#00B894"}
              display="flex" alignItems="center" justifyContent="center"
              transition="all 0.3s"
            >
              <Text fontSize="3xl" fontWeight="bold" color={countdown <= 5 ? "red.500" : "#1a2a3a"}>
                {countdown}
              </Text>
            </Box>
            <HStack spacing={4} pt={4} w="full">
              <Button
                flex={1} height="50px" borderRadius="xl" variant="ghost"
                color="gray.500" onClick={handleSalir}
              >
                {getMensaje(ValidationErrorCodes.INACTIVIDAD_SALIR)}
              </Button>
              <Button
                flex={1} height="50px" borderRadius="xl" bg="#1a2634"
                color="white" _hover={{ bg: "#2d3748" }} onClick={handleContinuar}
              >
                {getMensaje(ValidationErrorCodes.INACTIVIDAD_CONTINUAR)}
              </Button>
            </HStack>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}