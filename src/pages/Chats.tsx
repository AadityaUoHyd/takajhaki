import React from 'react';
import ChatWindow from '../components/Chat/ChatWindow';

const Chats: React.FC = () => {
  // List matches, select to open ChatWindow
  return <ChatWindow matchId={1} />; // Example
};

export default Chats;