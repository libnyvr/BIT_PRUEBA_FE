"use client";
import { HStack, VStack, Text, Flex, Avatar, Menu, MenuButton, MenuList, MenuItem, Box } from '@chakra-ui/react';
import { ChevronDownIcon, InfoIcon, LockIcon } from '@chakra-ui/icons';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { authService } from '@/services/authService';
import { mesaStyles } from '@/styles/mesaStyles';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';

interface HeaderProps {
  titulo: string;
}

export default function Header({ titulo }: HeaderProps) {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [userRol, setUserRol] = useState('');

  useEffect(() => {
    setUserName(localStorage.getItem('user_name') || '');
    setUserRol(localStorage.getItem('user_rol') || '');
  }, []);

  const handleLogout = () => {
    authService.logout();
  };

  return (
    <Flex
      px={{ base: 4, md: 10 }}
      h="85px"
      bg="white"
      borderBottom="1px solid"
      borderColor="gray.100"
      justify="space-between"
      align="center"
      w="full"
    >
      <HStack spacing={4} ml={{ base: "48px", md: "52px" }}>
        <VStack align="start" spacing={0}>
          <Text fontSize="10px" fontWeight="900" color="gray.400" letterSpacing="2px" textTransform="uppercase">
            {getMensaje(ValidationErrorCodes.RESTAURANTE)}
          </Text>
          <Text fontSize={{ base: "md", md: "2xl" }} fontWeight="400" color={mesaStyles.colors.titulo} style={{ fontFamily: "'Playfair Display', serif" }}>
            {titulo}
          </Text>
        </VStack>
      </HStack>

      <Menu gutter={12}>
        <MenuButton as={Box} cursor="pointer" _hover={{ opacity: 0.8 }}>
          <HStack spacing={3}>
            <Avatar size="sm" name={userName || getMensaje(ValidationErrorCodes.USUARIO)} bg={mesaStyles.colors.botonOscuro} color="white" />
            <VStack spacing={0} align="start" display={{ base: "none", md: "flex" }}>
              <Text fontSize="xs" fontWeight="800" color={mesaStyles.colors.titulo}>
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
          <MenuItem icon={<InfoIcon color={mesaStyles.colors.botonOscuro} />} fontSize="sm" fontWeight="600" borderRadius="xl" py={3} onClick={() => router.push('/perfil')}>
            {getMensaje(ValidationErrorCodes.MI_PERFIL)}
          </MenuItem>
          <MenuItem icon={<LockIcon color="red.400" />} fontSize="sm" fontWeight="600" borderRadius="xl" py={3} color="red.500" _hover={{ bg: "red.50" }} onClick={handleLogout}>
            {getMensaje(ValidationErrorCodes.CERRAR_SESION)}
          </MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  );
}