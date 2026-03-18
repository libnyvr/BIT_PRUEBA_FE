"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Spinner, Flex } from '@chakra-ui/react';
import Cookies from 'js-cookie';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = Cookies.get('auth_token');
    
    if (!token) {
      router.push('/login');
    } else {
      setIsAuthenticated(true);
    }
    
    setIsLoading(false);
  }, [router]);

  if (isLoading) {
    return (
      <Flex h="100vh" align="center" justify="center" bg="#F1F2F6">
        <Spinner size="xl" thickness="4px" color="#1a2634" />
      </Flex>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}