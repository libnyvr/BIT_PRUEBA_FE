'use client';
import { Center } from '@chakra-ui/react';
import { LoginForm } from '@/components/login/login';

export default function HomePage() {
  return (
    <Center minH="100vh">
      <LoginForm />
    </Center>
  );
}