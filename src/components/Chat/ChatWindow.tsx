import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getChatHistory } from '../../api/chatApi';
import { useWebSocket } from '../../hooks/useWebSocket';

interface ChatWindowProps {
  matchId: number;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ matchId }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const { sendMessage } = useWebSocket(matchId, (msg) => setMessages((prev) => [...prev, msg]));

  const { data } = useQuery({
    queryKey: ['chat', matchId],
    queryFn: () => getChatHistory(matchId),
  });

  React.useEffect(() => {
    if (data) {
      setMessages(data);
    }
  }, [data]);

  const handleSend = () => {
    sendMessage('/app/chat', { matchId, message }); // Adjust structure
    setMessage('');
  };

  return (
    <div className="p-4">
      {messages.map((msg) => (
        <p key={msg.id}>{msg.content}</p>
      ))}
      <input value={message} onChange={(e) => setMessage(e.target.value)} className="border p-2" />
      <button onClick={handleSend} className="bg-blue-500 text-white p-2">Send</button>
    </div>
  );
};

export default ChatWindow;