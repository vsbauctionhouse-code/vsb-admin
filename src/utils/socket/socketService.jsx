// socketService.js
import socket from "./Config";

export const emitSocketEvent = (event, data = {}) => {
  return new Promise((resolve, reject) => {
    socket.emit(event, data, (response) => {
      if (response?.status === 200) {
        resolve(response.data);
      } else {
        reject(response?.message || "Socket error");
      }
    });
  });
};