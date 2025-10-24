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
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Profile View Section */}
        <div className="lg:w-1/2 w-full bg-white shadow-lg rounded-xl p-6 border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center lg:text-left">Your Profile</h2>
          <ProfileView />
        </div>

        {/* Profile Edit Section */}
        <div className="lg:w-1/2 w-full flex flex-col gap-6">
          <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center lg:text-left">Edit Profile</h2>
            <ProfileEdit />
          </div>

          {/* Image Uploads */}
          
          <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-200 space-y-4 overflow-hidden">
  <h2 className="text-xl font-semibold text-gray-800 text-center lg:text-left mb-4">Manage Photos</h2>

  <div className="flex flex-wrap justify-center sm:justify-between gap-4">
    <div className="w-full sm:w-[220px] md:w-[250px] lg:w-[280px] bg-gray-50 p-4 rounded-xl border-2 border-dashed border-gray-300 hover:bg-gray-100 transition-all duration-300 hover:border-gray-400 flex items-center justify-center">
      <ImageUpload type="profile" onUpload={handleUpload} />
    </div>

    <div className="w-full sm:w-[220px] md:w-[250px] lg:w-[280px] bg-gray-50 p-4 rounded-xl border-2 border-dashed border-gray-300 hover:bg-gray-100 transition-all duration-300 hover:border-gray-400 flex items-center justify-center">
      <ImageUpload type="extra" onUpload={handleUpload} />
    </div>
  </div>
</div>


        </div>
      </div>
    </div>
  );
};

export default Profile;