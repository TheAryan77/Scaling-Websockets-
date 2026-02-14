import { WebSocketServer ,WebSocket} from 'ws';


const wss = new WebSocketServer({ port: 8080 });

interface Room{
    sockets: WebSocket[]
}

const rooms: Record<string, Room> = {
    
}

wss.on('connection', (ws) => {
    ws.on('error', (error) => {
        console.log(error);
    })

    ws.on('message', (message: string) => {
        console.log(message);   
        const paresedMessage = JSON.parse(message);
        if(paresedMessage.type === 'join-room'){
            const room = paresedMessage.room;
            if(!rooms[room]){
                rooms[room] = {sockets: []};
            }
            rooms[room].sockets.push(ws);
        }
        if(paresedMessage.type === 'chat'){
            const room = paresedMessage.room;
            if(rooms[room]){
                rooms[room].sockets.forEach((socket) => {
                    socket.send(JSON.stringify(paresedMessage));
                })
            }
        }

    });
});