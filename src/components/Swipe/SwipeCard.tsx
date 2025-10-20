import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { likeUser } from '../../api/matchApi';
import { type User } from '../../types/User';
import { User2 } from 'lucide-react';

interface SwipeCardProps {
  user: User;
  onSwipe: (liked: boolean, userId: number) => void;
}

const SwipeCard: React.FC<SwipeCardProps> = ({ user, onSwipe }) => {
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-200, 0, 200], [0, 1, 0]);

  const handleDragEnd = async (_: any, info: any) => {
    if (info.offset.x > 100) {
      await likeUser(user.id, true);
      onSwipe(true, user.id);
    } else if (info.offset.x < -100) {
      await likeUser(user.id, false);
      onSwipe(false, user.id);
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: -200, right: 200 }}
      style={{ x, opacity }}
      onDragEnd={handleDragEnd}
      className="border p-4 rounded shadow bg-white max-w-md mx-auto"
    >
      <h2 className="text-xl font-bold">{user.fullName}</h2>
      {user.profileImageUrl ? (
        <img src={user.profileImageUrl} alt={user.fullName} className="w-full h-64 object-cover" />
      ) : (
        <User2 className="w-full h-64 text-gray-500" />
      )}
      <p>{user.description}</p>
      <p>{user.currentCity}, {user.currentCountry}</p>
      {user.onlineNow && <span className="bg-green-500 rounded-full w-3 h-3 inline-block ml-2"></span>}
    </motion.div>
  );
};

export default SwipeCard;
