import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getLikedUsers } from '../api/matchApi';

const Matches: React.FC = () => {
  const { data: liked } = useQuery({ queryKey: ['liked'], queryFn: getLikedUsers });
  // Similar for passed

  return (
    <div>
      <h2>Liked</h2>
      {liked?.map((user) => <p key={user.id}>{user.fullName}</p>)}
    </div>
  );
};

export default Matches;