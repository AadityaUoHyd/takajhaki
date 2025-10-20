import React, { useState } from 'react';
import { uploadExtraImage, uploadProfileImage } from '../../api/userApi';

const ImageUpload: React.FC<{ type: 'profile' | 'extra'; onUpload: () => void }> = ({ type, onUpload }) => {
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = async () => {
    if (file) {
      if (type === 'profile') {
        await uploadProfileImage(file);
      } else {
        await uploadExtraImage(file);
      }
      onUpload();
      setFile(null);
    }
  };

  return (
    <div className="mb-4">
      <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="mb-2" />
      <button onClick={handleUpload} className="bg-green-500 text-white p-2">Upload {type === 'profile' ? 'Profile Image' : 'Extra Image'}</button>
    </div>
  );
};

export default ImageUpload;