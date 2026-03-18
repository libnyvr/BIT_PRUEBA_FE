'use client';
import React, { useState } from 'react';
import {
  Box, Button, FormControl, FormLabel, Input, VStack,
  Text, Image, Center, useToast, Flex
} from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';
import { ValidationErrorCodes } from '@/constants/validationCodes';
import { getMensaje } from '@/utils/getMensaje';
import {
  loginPageContainerStyles,
  loginCardStyles,
  loginTextStyles,
  loginInputStyles,
  loginButtonStyles,
} from '@/styles/loginStyles';

export function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      toast({
        title: getMensaje(ValidationErrorCodes.CAMPOS_VACIOS_TITULO),
        description: getMensaje(ValidationErrorCodes.CAMPOS_VACIOS),
        status: "warning",
        duration: 3000,
        position: "top"
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.login(username.trim(), password.trim());

      if (response?.nextStep === "SELECT_COMPANY") {
        localStorage.setItem('companies', JSON.stringify(response.options));
        localStorage.setItem('username', username.trim());
        localStorage.setItem('password', password.trim());
        router.push('/seleccion'); // ✅ cambiado
        return;
      }

      if (response?.nextStep === "SELECT_RESTAURANT") {
        localStorage.setItem('restaurants', JSON.stringify(response.options));
        localStorage.setItem('username', username.trim());
        localStorage.setItem('password', password.trim());
        router.push('/seleccion'); // ✅ cambiado
        return;
      }

      if (response?.nextStep === "ALLOW_ACCESS") {
        const puntosVenta = response?.user?.puntosVenta || [];
        if (puntosVenta.length > 1) {
          localStorage.setItem('puntosVenta', JSON.stringify(puntosVenta));
          router.push('/seleccion-sucursal');
        } else if (puntosVenta.length === 1) {
          localStorage.setItem('selected_pv', puntosVenta[0]);
          router.push('/mesas');
        } else {
          router.push('/mesas');
        }
      }

    } catch (error: any) {
      toast({
        title: getMensaje(ValidationErrorCodes.ERROR_ACCESO_TITULO),
        description: error.message || getMensaje(ValidationErrorCodes.CREDENCIALES_INCORRECTAS),
        status: "error",
        duration: 5000,
        position: "top",
        isClosable: true
      });
      setPassword('');
    } finally {
      setIsLoading(false);
    }
  };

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
        maxW="380px"
        w="100%"
        py={8}
        px={8}
      >
        <VStack spacing={0} cursor="default" sx={{ userSelect: 'none', WebkitUserSelect: 'none' }}>
          <Center mb={2}>
            <Image
              src="/Logos_Bit.png"
              alt={getMensaje(ValidationErrorCodes.LOGO_ALT)}
              maxW={{ base: "140px", md: "170px" }}
              pointerEvents="none"
            />
          </Center>

          <Text
            {...loginTextStyles.welcome}
            textAlign="center"
            lineHeight="shorter"
            pointerEvents="none"
          >
            {getMensaje(ValidationErrorCodes.BIENVENIDO_SUBTITULO)}
          </Text>

          <Text
            {...loginTextStyles.brand}
            textAlign="center"
            mb={4}
            pointerEvents="none"
          >
            {getMensaje(ValidationErrorCodes.BIENVENIDO)}
          </Text>
        </VStack>

        <Center mb={6}>
          <Box width="80px" height="1px" bg="gray.200" />
        </Center>

        <form onSubmit={handleSubmit}>
          <VStack spacing={4} align="stretch">
            <FormControl id="usuario">
              <FormLabel
                {...loginTextStyles.label}
                fontSize="xs"
                cursor="default"
                userSelect="none"
                pointerEvents="none"
              >
                {getMensaje(ValidationErrorCodes.USUARIO_LABEL)}
              </FormLabel>
              <Input
                {...loginInputStyles}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </FormControl>

            <FormControl id="password">
              <FormLabel
                {...loginTextStyles.label}
                fontSize="xs"
                cursor="default"
                userSelect="none"
                pointerEvents="none"
              >
                {getMensaje(ValidationErrorCodes.CONTRASENA_LABEL)}
              </FormLabel>
              <Input
                type="password"
                {...loginInputStyles}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </FormControl>

            <Center mt={4}>
              <Button
                type="submit"
                isLoading={isLoading}
                {...loginButtonStyles}
                w="full"
              >
                {getMensaje(ValidationErrorCodes.INGRESAR)}
              </Button>
            </Center>
          </VStack>
        </form>
      </Box>
    </Flex>
  );
}