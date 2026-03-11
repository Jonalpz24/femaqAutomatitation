const menuFlow = require('../flows/menu');
const rentaFlow = require('../flows/renta');
const ubicacionFlow = require('../flows/ubicacion');
const requisitosFlow = require('../flows/requisitos');

module.exports = async (message) => {

const msg = message.body.toLowerCase();

if(msg === "hola"){
    return menuFlow(message);
}

if(msg === "1"){
    return rentaFlow(message);
}

if(msg === "2"){
    return ubicacionFlow(message);
}

if(msg === "3"){
    return requisitosFlow(message);
}

};