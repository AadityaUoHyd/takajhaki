import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../../api/userApi';
import { User2 } from 'lucide-react';
import { countryNameToEmojiFlag } from '../../utils/CountryToFlags';

const ProfileView: React.FC = () => {
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: getCurrentUser });

  if (!user) return <p className="text-gray-500">Loading...</p>;

  const currentCountryFlag = user.currentCountry ? countryNameToEmojiFlag(user.currentCountry) : '';
  const homeCountryFlag = user.homeCountry ? countryNameToEmojiFlag(user.homeCountry) : '';

  return (
    <div className="card p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">{user.fullName}</h1>

      {user.profileImageUrl ? (
        <img src={user.profileImageUrl} alt="Profile" className="w-32 h-32 rounded-full mx-auto" />
      ) : (
        <User2 className="w-32 h-32 text-gray-500 mx-auto" />
      )}

      <p className="mt-2">Full Name: {user.fullName || ''}</p>
      <p className="mt-2">Description: {user.description || ''}</p>

      <p>
        Current City: {user.currentCity || ''} &nbsp;&nbsp;&nbsp; {user.currentCountry || ''} {currentCountryFlag}
      </p>

      <p>
        Native Place: {user.homeTown || ''} &nbsp;&nbsp;&nbsp; {user.homeCountry || ''} {homeCountryFlag}
      </p>
      <p>Marital Status: {user.maritalStatus || ''}</p>
      <p>Languages: {(user.communicationLanguages || []).join(', ')}</p>
      <p>Job: {user.jobTitle || ''}</p>
      <p>Education: {user.education || ''}</p>
      <p>College/University: {user.collegeUniversity || ''}</p>
      <p>Gender: {user.gender || ''}</p>
      <p>Gender Prefer to Date: {user.genderPreference || ''}</p>
      <p>Communication Languages: {(user.communicationLanguages || []).join(', ')}</p>
      <p>Qualities Possessed: {(user.qualitiesPossessed || []).join(', ')}</p>
      <p>Quality Looking for: {(user.qualitiesLookingFor || []).join(', ')}</p>

      {user.onlineNow && (
        <span className="inline-flex items-center mt-2">
          <span className="bg-green-500 rounded-full w-3 h-3 mr-2"></span>Online
        </span>
      )}
    </div>
  );
};

export default ProfileView;
