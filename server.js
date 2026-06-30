const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Chat App</title>
            <style>
                body { font-family: Arial; margin: 20px; }
                .container { max-width: 500px; margin: 0 auto; }
                input, button { padding: 10px; margin: 5px; width: 100%; }
                .messages { border: 1px solid #ccc; padding: 10px; height: 200px; overflow-y: auto; margin: 10px 0; }
                .message { padding: 5px; margin: 5px 0; background: #f0f0f0; border-radius: 5px; }
            </style>
        </head>
        <body>
            <div class="container">
                <h2>Chat Application</h2>
                <input type="text" data-testid="username-input" id="username" placeholder="Enter username">
                <button data-testid="join-btn" id="joinBtn">Join</button>
                <div class="messages" id="messages"></div>
                <input type="text" data-testid="message-input" id="message" placeholder="Type message">
                <button data-testid="send-btn" id="sendBtn">Send</button>
            </div>
            <script>
                const messagesDiv = document.getElementById('messages');
                const usernameInput = document.getElementById('username');
                const messageInput = document.getElementById('message');
                const joinBtn = document.getElementById('joinBtn');
                const sendBtn = document.getElementById('sendBtn');
                
                joinBtn.addEventListener('click', () => {
                    const username = usernameInput.value;
                    messagesDiv.innerHTML += '<div class="message"><strong>' + username + '</strong> joined</div>';
                });
                
                sendBtn.addEventListener('click', () => {
                    const message = messageInput.value;
                    messagesDiv.innerHTML += '<div class="message">' + message + '</div>';
                    messageInput.value = '';
                });
            </script>
        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
