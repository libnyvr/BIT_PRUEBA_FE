'use client';
import { useEffect, useState } from 'react';
import {
  Box, VStack, HStack, Text, Icon, Center,
  Spinner, Button, Flex
} from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiMapPin, FiCheck, FiGrid } from 'react-icons/fi';
import { authService } from '@/services/authService';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';
import { mesaStyles } from '@/styles/mesaStyles';
import {
  loginPageContainerStyles,
  loginCardStyles,
} from '@/styles/loginStyles';

interface Option {
  id: string;
  name: string;
}

function SeleccionContent() {
  const router = useRouter();
  const [empresas, setEmpresas] = useState<Option[]>([]);
  const [sucursales, setSucursales] = useState<Option[]>([]);
  const [empresaSeleccionada, setEmpresaSeleccionada] = useState<string | null>(null);
  const [sucursalSeleccionada, setSucursalSeleccionada] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);
  const [cargandoSucursales, setCargandoSucursales] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [paso, setPaso] = useState<'empresa' | 'sucursal' | 'solo_sucursal'>('empresa');

  useEffect(() => {
    const username = localStorage.getItem('username');
    const password = localStorage.getItem('password');

    if (!username || !password) {
      router.push('/login');
      return;
    }

    const companies = localStorage.getItem('companies');
    const restaurants = localStorage.getItem('restaurants');

    if (companies) {
      const lista = JSON.parse(companies) as Option[];
      setEmpresas(lista);
      setPaso('empresa');
      setCargando(false);
    } else if (restaurants) {
      const lista = JSON.parse(restaurants) as Option[];
      setSucursales(lista);
      setPaso('solo_sucursal');
      setCargando(false);
    } else {
      router.push('/login');
    }
  }, [router]);

  const seleccionarEmpresa = async (companyId: string) => {
    setEmpresaSeleccionada(companyId);
    setSucursalSeleccionada(null);
    setSucursales([]);
    setCargandoSucursales(true);

    try {
      const username = localStorage.getItem('username');
      const password = localStorage.getItem('password');

      const response = await authService.login(username!, password!, companyId);
      localStorage.setItem('selected_company', companyId);

      if (response?.nextStep === 'SELECT_RESTAURANT') {
        setSucursales(response.options as Option[]);
        setPaso('sucursal');
      } else if (response?.nextStep === 'ALLOW_ACCESS') {
        const puntosVenta = response?.user?.puntosVenta || [];
        localStorage.removeItem('companies');
        localStorage.removeItem('username');
        localStorage.removeItem('password');
        if (puntosVenta.length >= 1) {
          localStorage.setItem('selected_pv', puntosVenta[0]);
        }
        router.push('/mesas');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setCargandoSucursales(false);
    }
  };

  const confirmar = async () => {
    const pvId = sucursalSeleccionada;
    if (!pvId) return;
    setConfirmando(true);

    try {
      const username = localStorage.getItem('username');
      const password = localStorage.getItem('password');
      const companyId = localStorage.getItem('selected_company');

      const response = await authService.login(username!, password!, companyId || undefined, pvId);

      if (response?.nextStep === 'ALLOW_ACCESS') {
        localStorage.setItem('selected_pv', pvId);
        localStorage.removeItem('companies');
        localStorage.removeItem('restaurants');
        localStorage.removeItem('username');
        localStorage.removeItem('password');
        router.push('/mesas');
      }
    } catch (error) {
      console.error(error);
      setConfirmando(false);
    }
  };

  if (cargando) {
    return (
      <Center minH="100vh">
        <Spinner size="xl" color="#1a2634" thickness="4px" />
      </Center>
    );
  }

  return (
    <Flex
      {...loginPageContainerStyles}
      minH="100vh"
      align="center"
      justify="center"
      p={4}
    >
      <Box
        {...loginCardStyles}
        maxW="500px"
        w="100%"
        py={8}
        px={8}
      >
        <VStack spacing={0} mb={6} cursor="default" sx={{ userSelect: 'none', WebkitUserSelect: 'none' }}>
          <Text
            fontSize={{ base: "md", md: "2xl" }}
            fontWeight="400"
            color={mesaStyles.colors.titulo}
            style={{ fontFamily: "'Playfair Display', serif" }}
            textAlign="center"
          >
            {paso === 'empresa'
              ? getMensaje(ValidationErrorCodes.SELECCIONAR_EMPRESA)
              : getMensaje(ValidationErrorCodes.SELECCIONAR_SUCURSAL)}
          </Text>
        </VStack>

        <Center mb={6}>
          <Box width="80px" height="1px" bg="gray.200" />
        </Center>

        {(paso === 'empresa' || paso === 'sucursal') && empresas.length > 0 && (
          <VStack spacing={3} w="full" mb={paso === 'sucursal' ? 6 : 0}>
            {paso === 'sucursal' && (
              <Text fontSize="xs" fontWeight="bold" color="gray.400" letterSpacing="2px" textTransform="uppercase" alignSelf="start">
                {getMensaje(ValidationErrorCodes.EMPRESA)}
              </Text>
            )}
            {empresas.map((emp) => (
              <Box
                key={emp.id}
                p={4}
                borderRadius="2xl"
                cursor={cargandoSucursales ? 'not-allowed' : 'pointer'}
                transition="all 0.3s ease"
                border="2px solid"
                borderColor={empresaSeleccionada === emp.id ? '#1a2634' : 'gray.100'}
                bg={empresaSeleccionada === emp.id ? '#f0f4f8' : 'white'}
                opacity={cargandoSucursales && empresaSeleccionada !== emp.id ? 0.5 : 1}
                w="full"
                onClick={() => !cargandoSucursales && seleccionarEmpresa(emp.id)}
                _hover={!cargandoSucursales ? {
                  borderColor: '#1a2634',
                  boxShadow: '0 4px 15px rgba(26,38,52,0.1)',
                  transform: 'translateY(-1px)'
                } : {}}
              >
                <HStack spacing={3}>
                  <Box bg={empresaSeleccionada === emp.id ? '#1a2634' : 'gray.100'} p={2.5} borderRadius="lg">
                    <Icon as={FiGrid} color={empresaSeleccionada === emp.id ? 'white' : 'gray.500'} boxSize={5} />
                  </Box>
                  <Text color="#1a2a3a" fontSize="sm" fontWeight="bold" flex={1}>{emp.name}</Text>
                  {empresaSeleccionada === emp.id && !cargandoSucursales && (
                    <Icon as={FiCheck} color="#1a2634" boxSize={5} />
                  )}
                  {empresaSeleccionada === emp.id && cargandoSucursales && (
                    <Spinner size="sm" color="#1a2634" />
                  )}
                </HStack>
              </Box>
            ))}
          </VStack>
        )}

        {(paso === 'sucursal' || paso === 'solo_sucursal') && sucursales.length > 0 && (
          <VStack spacing={3} w="full" mb={6}>
            <Text fontSize="xs" fontWeight="bold" color="gray.400" letterSpacing="2px" textTransform="uppercase" alignSelf="start">
              {getMensaje(ValidationErrorCodes.RESTAURANTE)}
            </Text>
            {sucursales.map((pv) => (
              <Box
                key={pv.id}
                p={4}
                borderRadius="2xl"
                cursor="pointer"
                transition="all 0.3s ease"
                border="2px solid"
                borderColor={sucursalSeleccionada === pv.id ? '#0984e3' : 'gray.100'}
                bg={sucursalSeleccionada === pv.id ? '#f0f7ff' : 'white'}
                w="full"
                onClick={() => setSucursalSeleccionada(pv.id)}
                _hover={{
                  borderColor: '#0984e3',
                  boxShadow: '0 4px 15px rgba(9,132,227,0.1)',
                  transform: 'translateY(-1px)'
                }}
              >
                <HStack spacing={3}>
                  <Box bg={sucursalSeleccionada === pv.id ? '#0984e3' : 'gray.100'} p={2.5} borderRadius="lg">
                    <Icon as={FiMapPin} color={sucursalSeleccionada === pv.id ? 'white' : 'gray.500'} boxSize={5} />
                  </Box>
                  <Text color="#1a2a3a" fontSize="sm" fontWeight="bold" flex={1}>{pv.name}</Text>
                  {sucursalSeleccionada === pv.id && (
                    <Icon as={FiCheck} color="#0984e3" boxSize={5} />
                  )}
                </HStack>
              </Box>
            ))}
          </VStack>
        )}

        {(paso === 'sucursal' || paso === 'solo_sucursal') && (
          <Button
            w="full"
            h="50px"
            borderRadius="full"
            bg="#1a2634"
            color="white"
            fontWeight="500"
            fontSize="md"
            mb={3}
            isDisabled={!sucursalSeleccionada}
            isLoading={confirmando}
            _hover={{ opacity: 0.9 }}
            onClick={confirmar}
          >
            {getMensaje(ValidationErrorCodes.CONTINUAR)}
          </Button>
        )}

        <Button
          w="full"
          h="50px"
          borderRadius="full"
          variant="outline"
          borderColor="#1a2634"
          color="#1a2634"
          fontWeight="500"
          fontSize="md"
          _hover={{ bg: 'gray.50' }}
          onClick={() => {
            localStorage.removeItem('companies');
            localStorage.removeItem('restaurants');
            localStorage.removeItem('username');
            localStorage.removeItem('password');
            router.push('/login');
          }}
        >
          {getMensaje(ValidationErrorCodes.VOLVER_LOGIN)}
        </Button>
      </Box>
    </Flex>
  );
}

export default function SeleccionPage() {
  return <SeleccionContent />;
}