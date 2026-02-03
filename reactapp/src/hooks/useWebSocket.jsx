import { useEffect, useRef, useState } from 'react';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8080/ws';

export const useWebSocket = (endpoint, options = {}) => {
  const { 
    onMessage, 
    onError, 
    reconnectInterval = 3000,
    fallbackPolling = false,
    pollingInterval = 5000 
  } = options;
  
  const [isConnected, setIsConnected] = useState(false);
  const [data, setData] = useState(null);
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const pollingIntervalRef = useRef(null);

  const connect = () => {
    // WebSocket disabled - use polling fallback
    if (fallbackPolling && options.pollingFn) {
      startPolling();
    }
  };

  const startPolling = () => {
    if (pollingIntervalRef.current) return;
    
    pollingIntervalRef.current = setInterval(async () => {
      try {
        const result = await options.pollingFn();
        setData(result);
        onMessage?.(result);
      } catch (error) {
        onError?.(error);
      }
    }, pollingInterval);
  };

  const stopPolling = () => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  };

  useEffect(() => {
    connect();
    
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      stopPolling();
    };
  }, [endpoint]);

  const send = (message) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    }
  };

  return { isConnected, data, send };
};