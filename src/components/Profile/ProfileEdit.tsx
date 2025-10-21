import React, { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { updateProfile } from '../../api/userApi';
import { getCurrentUser } from '../../api/userApi';
import { type ProfileUpdateDto } from '../../types/User';

const ProfileEdit: React.FC = () => {
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: getCurrentUser });
  const [formData, setFormData] = useState<ProfileUpdateDto>({
    fullName: '',
    description: '',
    maritalStatus:'SINGLE',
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
    <form onSubmit={handleSubmit} className="p-4">
      <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" className="border p-2 mb-2 w-full" />
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description (max 100 words)" className="border p-2 mb-2 w-full" />
      <input name="currentCity" value={formData.currentCity} onChange={handleChange} placeholder="Current City" className="border p-2 mb-2 w-full" />
      <input name="currentCountry" value={formData.currentCountry} onChange={handleChange} placeholder="Current Country" className="border p-2 mb-2 w-full" />
      <input name="homeTown" value={formData.homeTown} onChange={handleChange} placeholder="Home Town" className="border p-2 mb-2 w-full" />
      <input name="homeCountry" value={formData.homeCountry} onChange={handleChange} placeholder="Home Country" className="border p-2 mb-2 w-full" />
      <select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="border p-2 mb-2 w-full">
        <option value="SINGLE">SINGLE</option>
        <option value="MARRIED">MARRIED</option>
        <option value="DIVORCED">DIVORCED</option>
        <option value="SEPARATED">SEPARATED</option>
        <option value="WIDOWED">WIDOWED</option>
        <option value="IN_A_RELATIONSHIP">IN A RELATIONSHIP</option>
        <option value="ENGAGED">ENGAGED</option>
        <option value="OPEN_RELATIONSHIP">OPEN RELATIONSHIP</option>
        <option value="COMPLICATED">COMPLICATED</option>
        <option value="PREFER_NOT_TO_SAY">PREFER NOT TO SAY</option>
      </select>
      <input name="jobTitle" value={formData.jobTitle} onChange={handleChange} placeholder="Job Title" className="border p-2 mb-2 w-full" />
      <input name="education" value={formData.education} onChange={handleChange} placeholder="Education" className="border p-2 mb-2 w-full" />
      <input name="collegeUniversity" value={formData.collegeUniversity} onChange={handleChange} placeholder="College/University" className="border p-2 mb-2 w-full" />
      <select name="gender" value={formData.gender} onChange={handleChange} className="border p-2 mb-2 w-full">
        <option value="MALE">Male</option>
        <option value="FEMALE">Female</option>
        <option value="OTHERS">Others</option>
      </select>
      <select name="genderPreference" value={formData.genderPreference} onChange={handleChange} className="border p-2 mb-2 w-full">
        <option value="STRAIGHT">Straight</option>
        <option value="LESBIAN">Lesbian</option>
        <option value="GAY">Gay</option>
      </select>
      <div className="mb-2">
        <label>Communication Languages (max 5):</label>
        <input type="text" onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') { const value = e.currentTarget.value; handleArrayChange('communicationLanguages', value); e.currentTarget.value = ''; } }} className="border p-2 w-full" />
        {formData.communicationLanguages.map((lang, index) => (
          <span key={index} className="mr-2">{lang} <button type="button" onClick={() => removeFromArray('communicationLanguages', index)}>x</button></span>
        ))}
      </div>
      <div className="mb-2">
        <label>Qualities Possessed (max 5):</label>
        <input type="text" onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') { const value = e.currentTarget.value; handleArrayChange('qualitiesPossessed', value); e.currentTarget.value = ''; } }} className="border p-2 w-full" />
        {formData.qualitiesPossessed.map((q, index) => (
          <span key={index} className="mr-2">{q} <button type="button" onClick={() => removeFromArray('qualitiesPossessed', index)}>x</button></span>
        ))}
      </div>
      <div className="mb-2">
        <label>Qualities Looking For (max 5):</label>
        <input type="text" onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') { const value = e.currentTarget.value; handleArrayChange('qualitiesLookingFor', value); e.currentTarget.value = ''; } }} className="border p-2 w-full" />
        {formData.qualitiesLookingFor.map((q, index) => (
          <span key={index} className="mr-2">{q} <button type="button" onClick={() => removeFromArray('qualitiesLookingFor', index)}>x</button></span>
        ))}
      </div>
      <button type="submit" className="bg-blue-500 text-white p-2">Update Profile</button>
    </form>
  );
};

export default ProfileEdit;