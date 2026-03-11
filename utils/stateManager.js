const states = new Map();

function setState(user, state){
    states.set(user, state);
}

function getState(user){
    return states.get(user);
}

function clearState(user){
    states.delete(user);
}

module.exports = {
    setState,
    getState,
    clearState
};