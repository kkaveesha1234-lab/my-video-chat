const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);

app.use(express.static(__dirname));

let waitingUser = null;

io.on('connection', (socket) => {
    if (waitingUser) {
        socket.emit('match', { role: 'offer', partnerId: waitingUser.id });
        waitingUser.emit('match', { role: 'answer', partnerId: socket.id });
        waitingUser = null;
    } else {
        waitingUser = socket;
    }
    socket.on('signal', data => io.to(data.to).emit('signal', { from: socket.id, signal: data.signal }));
});

http.listen(3000, () => console.log('Web අඩවිය සූදානම්: http://localhost:2020'));
