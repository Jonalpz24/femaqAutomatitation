const stateManager = require('../utils/stateManager');

module.exports = async (message) => {

const user = message.from;

stateManager.setState(user, "renta");

await message.reply(
`Tenemos disponibles:

• Compactadoras
• Demoledores
• Cortadoras

¿Que equipo necesitas?`
);

};