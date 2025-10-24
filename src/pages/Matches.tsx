import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getLikedUsers } from '../api/matchApi';

const Matches: React.FC = () => {
  const { data: liked = [], isLoading, error } = useQuery({ 
    queryKey: ['liked'], 
    queryFn: getLikedUsers 
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading matches</div>;
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Liked Profiles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.isArray(liked) && liked.length > 0 ? (
          liked.map((user) => (
            <div key={user.id} className="border rounded-lg p-4 shadow">
              <p className="font-semibold">{user.fullName}</p>
              {/* Add more user details here */}
            </div>
          ))
        ) : (
          <p>No liked profiles yet</p>
        )}
      </div>
    </div>
  );
};

export default Matches;