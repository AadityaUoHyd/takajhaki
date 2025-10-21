export interface User {
  id: number;
  fullName: string;
  email: string;
  dob: string;
  profileImageUrl: string;
  extraImageUrls: string[];
  description: string;
  maritalStatus: 'SINGLE' | 'MARRIED' | 'WIDOWED' | 'DIVORCED' | 'SEPARATED' | 'IN_A_RELATIONSHIP'|'ENGAGED'|'OPEN_RELATIONSHIP'|'COMPLICATED'|'PREFER_NOT_TO_SAY';
  currentCity: string;
  currentCountry: string;
  homeTown: string;
  homeCountry: string;
  communicationLanguages: string[];
  jobTitle: string;
  education: string;
  collegeUniversity: string;
  onlineNow: boolean;
  gender: 'MALE' | 'FEMALE' | 'OTHERS';
  qualitiesPossessed: string[];
  genderPreference: 'STRAIGHT' | 'LESBIAN' | 'GAY';
  qualitiesLookingFor: string[];
}

export interface RegisterDto {
  fullName: string;
  email: string;
  password: string;
  dob: string; // ISO
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface ProfileUpdateDto {
  fullName: string;
  description: string;
  maritalStatus: 'SINGLE' | 'MARRIED' | 'WIDOWED' | 'DIVORCED' | 'SEPARATED' | 'IN_A_RELATIONSHIP'|'ENGAGED'|'OPEN_RELATIONSHIP'|'COMPLICATED'|'PREFER_NOT_TO_SAY';
  currentCity: string;
  currentCountry: string;
  homeTown: string;
  homeCountry: string;
  communicationLanguages: string[];
  jobTitle: string;
  education: string;
  collegeUniversity: string;
  gender: 'MALE' | 'FEMALE' | 'OTHERS';
  qualitiesPossessed: string[];
  genderPreference: 'STRAIGHT' | 'LESBIAN' | 'GAY';
  qualitiesLookingFor: string[];
}