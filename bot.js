const client = require('./config/client');
const handleMessage = require('./handlers/messageHandler');

client.on('message', async message => {
    handleMessage(message);
});

client.initialize();