import { useEffect, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export const useWebSocket = (matchId?: number, onMessage?: (msg: any) => void) => {
  const [client, setClient] = useState<Client | null>(null);

  useEffect(() => {
    const stompClient = new Client({
      brokerURL: 'http://localhost:8080/ws/chat',
      connectHeaders: {
        Authorization: `Bearer ${localStorage.getItem('jwt')}`,
      },
      webSocketFactory: () => new SockJS('http://localhost:8080/ws/chat'),
      onConnect: () => {
        if (matchId) {
          stompClient.subscribe(`/topic/chat/${matchId}`, (message) => {
            onMessage?.(JSON.parse(message.body));
          });
        }
        // Subscribe to /topic/notifications/{userId}
        // For online status, send presence
      },
    });
    stompClient.activate();
    setClient(stompClient);

    return () => {
      stompClient.deactivate();
    };
  }, [matchId]);

  const sendMessage = (destination: string, body: any) => {
    client?.publish({ destination, body: JSON.stringify(body) });
  };

  return { sendMessage };
};