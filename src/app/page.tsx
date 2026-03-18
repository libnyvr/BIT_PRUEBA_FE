'use client';
import { Center } from '@chakra-ui/react';
import { LoginForm } from '../components/login/login'; 

export default function HomePage() {
  return (
    <Center h="100vh" bg="gray.50">
      <LoginForm />
    </Center>
  );
}