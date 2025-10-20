import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPotentialMatches, likeUser } from '../../api/matchApi';
import SwipeCard from './SwipeCard';
import { type User } from '../../types/User';

interface FilterParams {
  minAge: string;
  maxAge: string;
  gender: string;
  language: string;
  education: string;
  job: string;
  college: string;
  onlineNow: boolean;
}

const SidebarMatches: React.FC = () => {
  const [page, setPage] = useState(0);
  const [filters, setFilters] = useState<FilterParams>({
    minAge: '',
    maxAge: '',
    gender: '',
    language: '',
    education: '',
    job: '',
    college: '',
    onlineNow: false,
  });
  const [lastSwipe, setLastSwipe] = useState<{ userId: number; liked: boolean } | null>(null);

  const { data: matches = [], isLoading, error } = useQuery<User[], Error>({
    queryKey: ['matches', page, filters],
    queryFn: () => getPotentialMatches(page, 5, filters),
    placeholderData: (previousData) => previousData ?? [],
  });

  const handleSwipe = (liked: boolean, userId: number) => {
    setLastSwipe({ userId, liked });
  };

  const handleUndo = async () => {
    if (lastSwipe) {
      await likeUser(lastSwipe.userId, !lastSwipe.liked);
      setLastSwipe(null);
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const checked = e.target instanceof HTMLInputElement && e.target.type === 'checkbox' ? e.target.checked : undefined;
    setFilters((prev) => ({
      ...prev,
      [name]: checked !== undefined ? checked : value,
    }));
    setPage(0);
  };

  return (
    <div className="p-4">
      {/* Filter Form */}
      <div className="mb-4 flex flex-wrap gap-2">
        <input
          name="minAge"
          type="number"
          placeholder="Min Age"
          value={filters.minAge}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <input
          name="maxAge"
          type="number"
          placeholder="Max Age"
          value={filters.maxAge}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <select name="gender" value={filters.gender} onChange={handleFilterChange} className="border p-2 rounded">
          <option value="">Any Gender</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
          <option value="OTHERS">Others</option>
        </select>
        <input
          name="language"
          type="text"
          placeholder="Language"
          value={filters.language}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <input
          name="education"
          type="text"
          placeholder="Education"
          value={filters.education}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <input
          name="job"
          type="text"
          placeholder="Job"
          value={filters.job}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <input
          name="college"
          type="text"
          placeholder="College"
          value={filters.college}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <label className="flex items-center">
          <input
            name="onlineNow"
            type="checkbox"
            checked={filters.onlineNow}
            onChange={handleFilterChange}
            className="mr-2"
          />
          Online Now
        </label>
      </div>

      {/* Matches */}
      {isLoading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error.message}</p>}
      {matches.length === 0 && !isLoading && <p className="text-gray-500">No matches found</p>}
      <div className="space-y-4">
        {matches.map((user) => (
          <SwipeCard key={user.id} user={user} onSwipe={handleSwipe} />
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 0}
          className="bg-gray-300 text-black p-2 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={matches.length < 5}
          className="bg-blue-500 text-white p-2 rounded disabled:opacity-50"
        >
          Next Page
        </button>
        <button
          onClick={handleUndo}
          disabled={!lastSwipe}
          className="bg-yellow-500 text-white p-2 rounded disabled:opacity-50"
        >
          Undo Last Swipe
        </button>
      </div>
    </div>
  );
};

export default SidebarMatches;
