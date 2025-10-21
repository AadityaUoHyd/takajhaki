import React, { useEffect, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const ChatWindow: React.FC<{ userId: number; recipientId: number }> = ({ userId, recipientId }) => {
  const [messages, setMessages] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [client, setClient] = useState<Client | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const stompClient = new Client({
      webSocketFactory: () => new SockJS(`${import.meta.env.VITE_API_URL}/ws/chat`),
      connectHeaders: { Authorization: `Bearer ${token}` },
      onConnect: () => {
        stompClient.subscribe(`/topic/messages/${userId}`, (msg) => {
          setMessages((prev) => [...prev, msg.body]);
        });
      },
    });
    stompClient.activate();
    setClient(stompClient);

    return () => {
      stompClient.deactivate();
    };
  }, [userId]);

  const sendMessage = () => {
    if (client && message) {
      client.publish({
        destination: `/app/chat/${recipientId}`,
        body: JSON.stringify({ senderId: userId, content: message }),
      });
      setMessage('');
    }
  };

  return (
    <div className="card p-4">
      <div className="h-64 overflow-y-auto mb-4">
        {messages.map((msg, i) => (
          <p key={i}>{msg}</p>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input flex-1"
          placeholder="Type a message..."
        />
        <button onClick={sendMessage} className="btn btn-primary">Send</button>
      </div>
    </div>
  );
};

export default ChatWindow;
