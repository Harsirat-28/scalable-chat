import http from "http";
import SocketServices from "./services/socket.js";

async function init(){
    const socketService = new SocketServices();
    const httpServer = http.createServer();
    socketService.io.attach(httpServer);
    const PORT = process.env.PORT ?process.env.PORT: 8000;
    httpServer.listen(PORT,()=>{
        console.log(`Server is started at port: ${PORT}`)
    });
    socketService.initListeners();
    
}
init();
