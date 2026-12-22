import { io } from "socket.io-client";

const socketUrl = import.meta.env.VITE_SOCKET_URL;
// const socketUrl = "http://192.168.1.28:5000";

const socket = io(socketUrl, {
    withCredentials: true,
    reconnectionAttempts: 3,
    transports: ["websocket"],
});

socket.on("connect", () => {
    console.log(" Socket Connected:", socket.id);
});

socket.on("connect_error", (err) => {
    console.log(" Socket Error:", err.message);
});

socket.on("disconnect", () => {
    console.log(" Socket Disconnected");
});


export default socket;