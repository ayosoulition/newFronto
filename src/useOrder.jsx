import { useEffect, useState } from "react";
import io from "socket.io-client";
import { API_BASE_URL } from "./config";

const useOrders = () => {
  const [socket, setSocket] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const socketInstance = io(API_BASE_URL, {
      withCredentials: true,
    });

    setSocket(socketInstance);

    // Listen for events
    socketInstance.on("orders", (data) => {
      setOrders(data);
    });

    socketInstance.on("newOrder", (newOrder) => {
      setOrders(newOrder);
    });

    // Cleanup on unmount
    return () => {
      socketInstance.off("orders");
      socketInstance.off("newOrder");
      socketInstance.close();
    };
  }, []);

  return { socket, orders };
};

export default useOrders;
