import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../../api/userApi';
import { User2 } from 'lucide-react'; // For default avatar, install lucide-react

const ProfileView: React.FC = () => {
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: getCurrentUser });

  return (
    <div className="p-4">
      <div className="flex items-center mb-4">
        {user?.profileImageUrl ? (
          <img src={user.profileImageUrl} alt="Profile" className="w-32 h-32 rounded-full" />
        ) : (
          <User2 size={128} className="rounded-full" /> // Default avatar
        )}
        <h1 className="text-2xl ml-4">{user?.fullName}</h1>
        {user?.onlineNow && <span className="bg-green-500 rounded-full w-4 h-4 ml-2"></span>}
      </div>
      <p>Email: {user?.email} (cannot edit)</p>
      <p>DOB: {user?.dob} (cannot edit)</p>
      <p>Description: {user?.description}</p>
      <p>Current Location: {user?.currentCity}, {user?.currentCountry}</p>
      <p>Home: {user?.homeTown}, {user?.homeCountry}</p>
      <p>Languages: {user?.communicationLanguages.join(', ')}</p>
      <p>Job: {user?.jobTitle}</p>
      <p>Education: {user?.education}, {user?.collegeUniversity}</p>
      <p>Gender: {user?.gender}</p>
      <p>Preference: {user?.genderPreference}</p>
      <p>Qualities Possessed: {user?.qualitiesPossessed.join(', ')}</p>
      <p>Qualities Looking For: {user?.qualitiesLookingFor.join(', ')}</p>
      <div className="flex mt-4">
        {user?.extraImageUrls.map((url, index) => (
          <img key={index} src={url} alt={`Extra ${index}`} className="w-32 h-32 mr-2" />
        ))}
      </div>
    </div>
  );
};

export default ProfileView;
