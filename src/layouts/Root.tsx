import { useQuery } from '@tanstack/react-query';
import { Outlet } from 'react-router-dom';
import { self } from '../http/api';
import { useAuthStore } from '../store';
import { useEffect } from 'react';

export default function Root() {
  const { setUser } = useAuthStore();
  const getSelf = async () => {
    const { data } = await self();
    return data;
  };

  const {
    data: selfData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['self-data'],
    queryFn: getSelf,
  });

  useEffect(() => {
    if (selfData) {
      setUser(selfData);
    }
  }, [selfData, setUser]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error loading data</div>;
  }

  return <Outlet />;
}
