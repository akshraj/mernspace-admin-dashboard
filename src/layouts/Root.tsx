import { useQuery } from '@tanstack/react-query';
import { Outlet } from 'react-router-dom';
import { self } from '../http/api';
import { useAuthStore } from '../store';
import { useEffect } from 'react';
import { AxiosError } from 'axios';

export default function Root() {
  const { setUser } = useAuthStore();
  const getSelf = async () => {
    const { data } = await self();
    return data;
  };

  const {
    data: selfData,
    isLoading,
    // isError,
  } = useQuery({
    queryKey: ['self-data'],
    queryFn: getSelf,
    retry: (failureCount: number, error) => {
      if (error instanceof AxiosError && error.response?.status === 401) {
        return false;
      }
      return failureCount < 3;
    },
  });

  useEffect(() => {
    if (selfData) {
      setUser(selfData);
    }
  }, [selfData, setUser]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  //   if (isError) {
  //     return <div>Error loading data</div>;
  //   }

  return <Outlet />;
}
