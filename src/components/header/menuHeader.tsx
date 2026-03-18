"use client";
import { HStack, VStack, Text, Flex, Avatar, Box, Icon, Menu, MenuButton, MenuList, MenuItem } from '@chakra-ui/react';
import { ChevronDownIcon, InfoIcon, LockIcon } from '@chakra-ui/icons';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiMapPin, FiArrowLeft } from 'react-icons/fi';
import Image from 'next/image';
import { menuHeaderStyles } from '@/styles/menuStyles';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';
import { mesaStyles } from '@/styles/mesaStyles';
import { authService } from '@/services/authService';

export default function MenuHeader() {
  const router = useRouter();
  const params = useParams();
  const [userName, setUserName] = useState('');
  const [userRol, setUserRol] = useState('');
  const idMesa = params?.idMesa || '08';

  useEffect(() => {
    setUserName(localStorage.getItem('user_name') || '');
    setUserRol(localStorage.getItem('user_rol') || '');
  }, []);

  const initials = userName
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const handleLogout = () => {
    authService.logout();
  };

  return (
    <Flex {...menuHeaderStyles} gap={{ base: 2, md: 4 }}>
      <HStack spacing={{ base: 2, md: 4 }} minW={0}>
        <Box
          w={{ base: "32px", md: "36px" }}
          h={{ base: "32px", md: "36px" }}
          borderRadius="full"
          bg={mesaStyles.colors.botonOscuro}
          display="flex"
          alignItems="center"
          justifyContent="center"
          cursor="pointer"
          flexShrink={0}
          transition="all 0.2s"
          _hover={{ opacity: 0.85, transform: "scale(1.08)" }}
          onClick={() => router.push('/mesas')}
          title={getMensaje(ValidationErrorCodes.VOLVER_MESAS)}
        >
          <Icon as={FiArrowLeft} color="white" boxSize={{ base: 3, md: 4 }} />
        </Box>

        <Box w="1px" h={{ base: "32px", md: "36px" }} bg="gray.100" display={{ base: "none", md: "block" }} />

        <Image
          src="/sodisa_logo.png"
          alt="Logo"
          width={70}
          height={35}
          style={{ objectFit: 'contain' }}
          priority
        />

        <Box w="1px" h={{ base: "32px", md: "36px" }} bg="gray.100" display={{ base: "none", md: "block" }} />

        <VStack align="start" spacing={0.5} minW={0} display={{ base: "none", md: "flex" }}>
          <Text fontSize="sm" fontWeight="900" color="black" letterSpacing="1px" whiteSpace="nowrap">
            MENU - ORDENES
          </Text>
          <HStack spacing={1} color="blue.500" fontSize="10px">
            <Icon as={FiMapPin} boxSize={3} flexShrink={0} />
            <Text fontWeight="900" letterSpacing="0.5px" whiteSpace="nowrap">
              {getMensaje(ValidationErrorCodes.MESA_LABEL)}: {idMesa}
            </Text>
          </HStack>
        </VStack>
      </HStack>

      <Menu gutter={12}>
        <MenuButton as={Box} cursor="pointer" _hover={{ opacity: 0.8 }} ml="auto">
          <HStack spacing={3}>
            <Avatar
              size={{ base: "xs", md: "sm" }}
              name={userName}
              bg={mesaStyles.colors.botonOscuro}
              color="white"
              fontWeight="900"
              fontSize={{ base: "9px", md: "xs" }}
              getInitials={() => initials}
            />
            <VStack spacing={0} align="start" display={{ base: "none", md: "flex" }}>
              <Text fontSize="xs" fontWeight="800" color="black">
                {userName || getMensaje(ValidationErrorCodes.USUARIO)}
              </Text>
              <Text fontSize="9px" color="gray.500" letterSpacing="0.5px" textTransform="uppercase">
                {userRol || getMensaje(ValidationErrorCodes.EN_TURNO)}
              </Text>
            </VStack>
            <ChevronDownIcon color="gray.400" />
          </HStack>
        </MenuButton>

        <MenuList borderRadius="2xl" border="none" boxShadow="0 10px 40px rgba(0,0,0,0.1)" p={2} zIndex={999}>
          <MenuItem
            icon={<InfoIcon color={mesaStyles.colors.botonOscuro} />}
            fontSize="sm"
            fontWeight="600"
            borderRadius="xl"
            py={3}
            onClick={() => router.push('/perfil')}
          >
            {getMensaje(ValidationErrorCodes.MI_PERFIL)}
          </MenuItem>
          <MenuItem
            icon={<LockIcon color="red.400" />}
            fontSize="sm"
            fontWeight="600"
            borderRadius="xl"
            py={3}
            color="red.500"
            _hover={{ bg: "red.50" }}
            onClick={handleLogout}
          >
            {getMensaje(ValidationErrorCodes.CERRAR_SESION)}
          </MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  );
}