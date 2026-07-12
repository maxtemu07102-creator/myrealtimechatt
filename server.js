const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Store connected clients
const clients = new Set();

wss.on('connection', (ws) => {
    clients.add(ws);
    console.log(`New client connected. Total clients: ${clients.size}`);

    // Send a welcome message to the newly connected client
    ws.send(JSON.stringify({
        type: 'system',
        text: 'Chatga xush kelibsiz! (Welcome to the chat!)'
    }));

    ws.on('message', (messageAsString) => {
        try {
            const message = JSON.parse(messageAsString);
            
            // Broadcast message to all other connected clients
            const broadcastMessage = JSON.stringify({
                type: 'user',
                username: message.username || 'Anonymous',
                text: message.text || '',
                image: message.image || null,
                time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
            });

            clients.forEach(client => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                    client.send(broadcastMessage);
                }
            });
        } catch (error) {
            console.error('Error parsing message:', error);
        }
    });

    ws.on('close', () => {
        clients.delete(ws);
        console.log(`Client disconnected. Total clients: ${clients.size}`);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
