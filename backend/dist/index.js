import { WebSocketServer } from "ws";
const wsServer = new WebSocketServer({ port: 8080 });
wsServer.on("connection", (socket) => {
    socket.on("error", console.error);
    console.log("server connected.");
    socket.send("mess from server");
    socket.on("message", (e) => {
        console.log(e.toString());
    });
});
//# sourceMappingURL=index.js.map