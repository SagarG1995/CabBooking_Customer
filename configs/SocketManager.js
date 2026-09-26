import { io } from "socket.io-client";

const socket = io("https://ypc-book-server.onrender.com/");

export default socket;
