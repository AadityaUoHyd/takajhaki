import React from 'react';
import ProfileEdit from '../components/Profile/ProfileEdit';
import ProfileView from '../components/Profile/ProfileView';
import ImageUpload from '../components/Common/ImageUpload';
import { useQueryClient } from '@tanstack/react-query';

const Profile: React.FC = () => {
  const queryClient = useQueryClient();

  const handleUpload = () => {
    queryClient.invalidateQueries({ queryKey: ['user'] });
  };

  return (
    <div className="p-4 flex">
      <div className="w-1/2">
        <ProfileView />
      </div>
      <div className="w-1/2">
        <ProfileEdit />
        <ImageUpload type="profile" onUpload={handleUpload} />
        <ImageUpload type="extra" onUpload={handleUpload} />
      </div>
    </div>
  );
};

export default Profile;