import React, { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { updateProfile, getCurrentUser } from '../../api/userApi';
import { type ProfileUpdateDto } from '../../types/User';

const ProfileEdit: React.FC = () => {
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: getCurrentUser });
  const [formData, setFormData] = useState<ProfileUpdateDto>({
    fullName: '',
    description: '',
    maritalStatus: 'SINGLE',
    currentCity: '',
    currentCountry: '',
    homeTown: '',
    homeCountry: '',
    communicationLanguages: [],
    jobTitle: '',
    education: '',
    collegeUniversity: '',
    gender: 'MALE',
    qualitiesPossessed: [],
    genderPreference: 'STRAIGHT',
    qualitiesLookingFor: [],
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        description: user.description || '',
        maritalStatus: user.maritalStatus || 'SINGLE',
        currentCity: user.currentCity || '',
        currentCountry: user.currentCountry || '',
        homeTown: user.homeTown || '',
        homeCountry: user.homeCountry || '',
        communicationLanguages: user.communicationLanguages || [],
        jobTitle: user.jobTitle || '',
        education: user.education || '',
        collegeUniversity: user.collegeUniversity || '',
        gender: user.gender || 'MALE',
        qualitiesPossessed: user.qualitiesPossessed || [],
        genderPreference: user.genderPreference || 'STRAIGHT',
        qualitiesLookingFor: user.qualitiesLookingFor || [],
      });
    }
  }, [user]);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['user'] }),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (name: keyof ProfileUpdateDto, value: string) => {
    if (Array.isArray(formData[name])) {
      const array = formData[name] as string[];
      if (array.length < 5) {
        setFormData({ ...formData, [name]: [...array, value] });
      }
    }
  };

  const removeFromArray = (name: keyof ProfileUpdateDto, index: number) => {
    if (Array.isArray(formData[name])) {
      const array = formData[name] as string[];
      setFormData({ ...formData, [name]: array.filter((_, i) => i !== index) });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-8 border border-gray-200 overflow-hidden"
    >
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Edit Profile</h2>

      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Marital Status</label>
            <select
              name="maritalStatus"
              value={formData.maritalStatus}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            >
              <option value="SINGLE">Single</option>
              <option value="MARRIED">Married</option>
              <option value="DIVORCED">Divorced</option>
              <option value="SEPARATED">Separated</option>
              <option value="WIDOWED">Widowed</option>
              <option value="IN_A_RELATIONSHIP">In a Relationship</option>
              <option value="ENGAGED">Engaged</option>
              <option value="OPEN_RELATIONSHIP">Open Relationship</option>
              <option value="COMPLICATED">Complicated</option>
              <option value="PREFER_NOT_TO_SAY">Prefer not to say</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Description (max 100 words)</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Tell us about yourself..."
            className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full h-32 resize-none transition-all duration-300 shadow-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Current City</label>
            <input
              name="currentCity"
              value={formData.currentCity}
              onChange={handleChange}
              placeholder="e.g., New York"
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Current Country</label>
            <input
              name="currentCountry"
              value={formData.currentCountry}
              onChange={handleChange}
              placeholder="e.g., USA"
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Home Town</label>
            <input
              name="homeTown"
              value={formData.homeTown}
              onChange={handleChange}
              placeholder="e.g., Smallville"
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Home Country</label>
            <input
              name="homeCountry"
              value={formData.homeCountry}
              onChange={handleChange}
              placeholder="e.g., Canada"
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Job Title</label>
            <input
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              placeholder="e.g., Software Engineer"
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Education</label>
            <input
              name="education"
              value={formData.education}
              onChange={handleChange}
              placeholder="e.g., Bachelor's Degree"
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">College/University</label>
          <input
            name="collegeUniversity"
            value={formData.collegeUniversity}
            onChange={handleChange}
            placeholder="e.g., Harvard University"
            className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHERS">Others</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Gender Preference</label>
            <select
              name="genderPreference"
              value={formData.genderPreference}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-300 shadow-sm"
            >
              <option value="STRAIGHT">Straight</option>
              <option value="LESBIAN">Lesbian</option>
              <option value="GAY">Gay</option>
            </select>
          </div>
        </div>

        {/* Array Inputs */}
        <div className="space-y-8">
          <div>
            <label className="block font-semibold text-gray-700 mb-3 text-lg">Communication Languages (max 5)</label>
            <input
              type="text"
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') {
                  const value = e.currentTarget.value;
                  handleArrayChange('communicationLanguages', value);
                  e.currentTarget.value = '';
                }
              }}
              placeholder="Press Enter to add (e.g., English)"
              className="border border-gray-300 rounded-xl p-4 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
            />
            <div className="flex flex-wrap gap-3 mt-4">
              {formData.communicationLanguages.map((lang, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm flex items-center shadow-md"
                >
                  {lang}
                  <button
                    type="button"
                    onClick={() => removeFromArray('communicationLanguages', index)}
                    className="ml-3 text-red-500 hover:text-red-700 font-bold transition-all duration-300"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-3 text-lg">Qualities Possessed (max 5)</label>
            <input
              type="text"
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') {
                  const value = e.currentTarget.value;
                  handleArrayChange('qualitiesPossessed', value);
                  e.currentTarget.value = '';
                }
              }}
              placeholder="Press Enter to add (e.g., Kind)"
              className="border border-gray-300 rounded-xl p-4 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
            />
            <div className="flex flex-wrap gap-3 mt-4">
              {formData.qualitiesPossessed.map((q, index) => (
                <span
                  key={index}
                  className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm flex items-center shadow-md"
                >
                  {q}
                  <button
                    type="button"
                    onClick={() => removeFromArray('qualitiesPossessed', index)}
                    className="ml-3 text-red-500 hover:text-red-700 font-bold transition-all duration-300"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-3 text-lg">Qualities Looking For (max 5)</label>
            <input
              type="text"
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') {
                  const value = e.currentTarget.value;
                  handleArrayChange('qualitiesLookingFor', value);
                  e.currentTarget.value = '';
                }
              }}
              placeholder="Press Enter to add (e.g., Humorous)"
              className="border border-gray-300 rounded-xl p-4 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
            />
            <div className="flex flex-wrap gap-3 mt-4">
              {formData.qualitiesLookingFor.map((q, index) => (
                <span
                  key={index}
                  className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm flex items-center shadow-md"
                >
                  {q}
                  <button
                    type="button"
                    onClick={() => removeFromArray('qualitiesLookingFor', index)}
                    className="ml-3 text-red-500 hover:text-red-700 font-bold transition-all duration-300"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mt-4"
        >
          {mutation.isPending ? 'Updating...' : 'Update Profile'}
        </button>
      </div>
    </form>
  );
};

export default ProfileEdit;