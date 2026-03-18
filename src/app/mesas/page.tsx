"use client";

import { useEffect, useState, useRef } from 'react';
import { Box, SimpleGrid, HStack, Text, Flex, Spinner, useToast, Input, InputGroup, InputRightElement } from '@chakra-ui/react';
import { SearchIcon, CloseIcon } from '@chakra-ui/icons';
import Cookies from 'js-cookie';
import { tableService, MesaDTO } from '../../services/tableService';
import { MesaCard } from '../../components/mesas/mesacard';
import { mesaStyles } from '../../styles/mesaStyles';
import Header from '@/components/header/header';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Sidebar from '@/components/header/sidebar';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';

function TableroMesasContent() {
  const [mesas, setMesas] = useState<MesaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const toast = useToast();
  const isFirstLoad = useRef(true);

  const loadTables = async (isBackground = false) => {
    if (isBackground) setRefreshing(true);
    try {
      const data = await tableService.getTables();
      if (data) setMesas(data);
    } catch (error) {
      console.error(getMensaje(ValidationErrorCodes.ERROR_CARGAR_MESAS), error);
    } finally {
      if (isFirstLoad.current) setLoading(false);
      setRefreshing(false);
      isFirstLoad.current = false;
    }
  };

  const handleCambiarEstado = async (idMesa: number, nuevoEstado: number) => {
    try {
      const ok = await tableService.updateTableStatus(idMesa, nuevoEstado);
      if (ok) {
        setMesas((prevMesas) =>
          prevMesas.map((m) =>
            m.idMesa === idMesa
              ? { ...m, estado: nuevoEstado === 1 ? getMensaje(ValidationErrorCodes.DISPONIBLE) : getMensaje(ValidationErrorCodes.OCUPADA) }
              : m
          )
        );
        toast({
          title: getMensaje(nuevoEstado === 1 ? ValidationErrorCodes.ACTIVO : ValidationErrorCodes.INACTIVO),
          status: "success",
          duration: 2000,
          isClosable: true,
          position: "top",
        });
      }
    } catch (error) {
      console.error(getMensaje(ValidationErrorCodes.ERROR_CAMBIAR_ESTADO), error);
    }
  };

  const handleClearSearch = () => setSearchTerm("");

  useEffect(() => {
    loadTables();
    const interval = setInterval(() => loadTables(true), 45000); 
    return () => clearInterval(interval);
  }, []);

  const mesasFiltradas = mesas.filter(mesa => {
    const numeroStr = mesa.numero.toString();
    const numeroFormateado = mesa.numero < 10 ? `0${mesa.numero}` : numeroStr;
    return numeroStr.includes(searchTerm) || numeroFormateado.includes(searchTerm);
  });

  if (loading) return (
    <Flex h="100vh" align="center" justify="center" bg={mesaStyles.colors.fondo}>
      <Spinner size="xl" thickness="4px" color={mesaStyles.colors.botonOscuro} />
    </Flex>
  );

  return (
    <Box bg={mesaStyles.colors.fondo} h="100vh" display="flex" flexDirection="column" overflow="hidden">
      <Sidebar />
      <Box flexShrink={0}>
        <Header titulo={getMensaje(ValidationErrorCodes.MESA_LABEL)} />
      </Box>
      <Box flexShrink={0} bg={mesaStyles.colors.fondo} px={{ base: 4, md: 10 }} py={4} borderBottom="1px solid" borderColor="gray.100">
        <Flex justify="space-between" align="center" w="100%" gap={4} flexWrap="wrap">
          <HStack spacing={8}>
            <HStack spacing={3}>
              <Box w="12px" h="12px" borderRadius="full" bg={mesaStyles.colors.activo} />
              <Text fontSize={{ base: "sm", md: "md" }} fontWeight="800" color="gray.500">
                {getMensaje(ValidationErrorCodes.ACTIVO)}
              </Text>
            </HStack>
            <HStack spacing={3}>
              <Box w="12px" h="12px" borderRadius="full" bg={mesaStyles.colors.inactivo} />
              <Text fontSize={{ base: "sm", md: "md" }} fontWeight="800" color="gray.500">
                {getMensaje(ValidationErrorCodes.INACTIVO)}
              </Text>
            </HStack>
            {refreshing && <Spinner size="xs" color="gray.400" />}
          </HStack>
          <InputGroup maxW={{ base: "full", md: "350px" }} size="lg">
            <InputRightElement pointerEvents={searchTerm ? "auto" : "none"} pr={4} h="48px">
              {searchTerm ? (
                <CloseIcon cursor="pointer" onClick={handleClearSearch} boxSize={3} color="gray.600" />
              ) : (
                <SearchIcon color="gray.400" boxSize={6} opacity={isSearchFocused ? 0.8 : 0.6} />
              )}
            </InputRightElement>
            <Input
              placeholder={getMensaje(ValidationErrorCodes.BUSCAR_MESA)}
              variant="filled"
              bg="gray.50"
              borderRadius="12px"
              inputMode="numeric"
              _focus={{ bg: "white", borderColor: mesaStyles.colors.botonOscuro }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
          </InputGroup>
        </Flex>
      </Box>
      <Box flex={1} overflowY="auto" p={{ base: 4, md: 10 }}>
        <SimpleGrid columns={{ base: 2, sm: 3, md: 3, lg: 4, xl: 6 }} spacing={{ base: 6, md: 10, lg: 12 }} px={2}>
          {mesasFiltradas.map((mesa) => (
            <MesaCard key={mesa.idMesa} mesa={mesa} onCambiarEstado={handleCambiarEstado} />
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}

export default function TableroMesas() {
  return (
    <ProtectedRoute>
      <TableroMesasContent />
    </ProtectedRoute>
  );
}