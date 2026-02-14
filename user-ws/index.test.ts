import { WebSocket, WebSocketServer } from 'ws';
import { describe, test, expect, beforeAll, afterAll } from '@jest/globals';

const BACKEND_URL = 'http://localhost:8080';

describe("Chat-application", () => {
    test("Message sent from member one should reach other participants in that particular room",async()=>{
        const ws1 = new WebSocket(BACKEND_URL);
        const ws2 = new WebSocket(BACKEND_URL);
        await new Promise<void>((resolve,reject) => {
            let count = 0;
            ws1.onopen = () => {
                count += 1;
                if(count == 2){
                    resolve();
                }
            }   
            ws2.onopen = () => {
                count += 1;
                if(count == 2){
                    resolve();
                }
            }
        })
        ws1.send(JSON.stringify({
            type: 'join-room',
            room: 'room1'
        }))
        ws2.send(JSON.stringify({
            type: 'join-room',
            room: 'room1'
        }))
        ws1.send(JSON.stringify({
            type: "chat",
            room: "Room 1",
            message: "Hi there"
        }))
        await new Promise<void>((resolve) => {
            ws2.onmessage = ({data}) => {
                const parsedData = JSON.parse(data);
                expect(parsedData.type == "chat")
                expect(parsedData.message == "Hi there")
                resolve()
            }
    
            ws1.send(JSON.stringify({
                type: "chat",
                room: "Room 1",
                message: "Hi there"
            }))
        })
    })
});