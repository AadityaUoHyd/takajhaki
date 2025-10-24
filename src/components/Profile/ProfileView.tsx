import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../../api/userApi';
import { User2 } from 'lucide-react';
import { countryNameToEmojiFlag } from '../../utils/CountryToFlags';

// Helper function to format Cloudinary URL for better display
const formatImageUrl = (url?: string) => {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  if (!url.includes('/') && !url.startsWith('http')) {
    const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || 'your_cloud_name';
    return `https://res.cloudinary.com/${cloudName}/image/upload/${url}`;
  }
  return url;
};

const ProfileView: React.FC = () => {
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: getCurrentUser });

  useEffect(() => {
    if (user) {
      console.log('User data:', user);
      console.log('Profile image URL:', user.profileImageUrl);
      console.log('Formatted URL:', formatImageUrl(user.profileImageUrl));
    }
  }, [user]);

  if (!user) return <p className="text-gray-500 text-center py-10">Loading...</p>;

  const currentCountryFlag = user.currentCountry ? countryNameToEmojiFlag(user.currentCountry) : '';
  const homeCountryFlag = user.homeCountry ? countryNameToEmojiFlag(user.homeCountry) : '';
  const imageUrl = formatImageUrl(user.profileImageUrl);

  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-10">
        {imageUrl ? (
          <div className="relative w-40 h-40 rounded-full overflow-hidden shadow-2xl ring-4 ring-gray-200/50">
            <img
              src={imageUrl}
              alt="Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                console.error('Error loading image:', imageUrl);
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.className = 'w-full h-full flex items-center justify-center bg-gray-100 rounded-full';
                fallback.innerHTML = '<User2 className="w-20 h-20 text-gray-400" />';
                target.parentNode?.insertBefore(fallback, target.nextSibling);
              }}
            />
          </div>
        ) : (
          <div className="w-40 h-40 rounded-full bg-gray-100 flex items-center justify-center shadow-2xl ring-4 ring-gray-200/50">
            <User2 className="w-20 h-20 text-gray-400" />
          </div>
        )}

        <h1 className="text-3xl font-bold mt-6 text-gray-800">{user.fullName}</h1>

        {user.onlineNow && (
          <div className="flex items-center mt-3 text-green-600">
            <span className="bg-green-500 rounded-full w-4 h-4 mr-3 animate-pulse"></span>
            <span className="text-base font-semibold">Online</span>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="space-y-8 text-gray-700">
        <div className="border-t border-gray-200 pt-6">
          <p className="mb-3 text-lg"><span className="font-bold text-gray-800">Full Name:</span> {user.fullName || ''}</p>
          <p className="text-base"><span className="font-bold text-gray-800">Description:</span> {user.description || ''}</p>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <p className="mb-3 text-lg">
            <span className="font-bold text-gray-800">Current City:</span> {user.currentCity || ''}{' '}
            {user.currentCountry && (
              <span className="ml-2">{user.currentCountry} {currentCountryFlag}</span>
            )}
          </p>

          <p className="text-base">
            <span className="font-bold text-gray-800">Native Place:</span> {user.homeTown || ''}{' '}
            {user.homeCountry && (
              <span className="ml-2">{user.homeCountry} {homeCountryFlag}</span>
            )}
          </p>
        </div>

        <div className="border-t border-gray-200 pt-6 space-y-4">
          <p className="text-base"><span className="font-bold text-gray-800">Marital Status:</span> {user.maritalStatus || ''}</p>
          <p className="text-base"><span className="font-bold text-gray-800">Languages:</span> {(user.communicationLanguages || []).join(', ')}</p>
          <p className="text-base"><span className="font-bold text-gray-800">Job:</span> {user.jobTitle || ''}</p>
          <p className="text-base"><span className="font-bold text-gray-800">Education:</span> {user.education || ''}</p>
          <p className="text-base"><span className="font-bold text-gray-800">College/University:</span> {user.collegeUniversity || ''}</p>
          <p className="text-base"><span className="font-bold text-gray-800">Gender:</span> {user.gender || ''}</p>
          <p className="text-base"><span className="font-bold text-gray-800">Gender Preference:</span> {user.genderPreference || ''}</p>
          <p className="text-base"><span className="font-bold text-gray-800">Qualities Possessed:</span> {(user.qualitiesPossessed || []).join(', ')}</p>
          <p className="text-base"><span className="font-bold text-gray-800">Qualities Looking For:</span> {(user.qualitiesLookingFor || []).join(', ')}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;