import React from 'react';
import SidebarMatches from '../components/Swipe/SidebarMatches';
import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../api/userApi';

const Home: React.FC = () => {
  useQuery({ queryKey: ['user'], queryFn: getCurrentUser });

  return (
    <div className="min-h-screen bg-gray-100 my-16">

      <div className="container mx-auto">
        <h1 className="text-2xl font-bold mb-4">Find Your Match</h1>
        <SidebarMatches />
      </div>
    </div>
  );
};

export default Home;
