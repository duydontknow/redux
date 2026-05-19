//import { createStore } from "https://cdn.skypack.dev/redux";

function createStore(reducer) {
    let state = reducer(undefined, {});
    let subscribers = [];

    return {
        getState() {
            return state;
        },
        dispatch(action) {
            state = reducer(state, action);

            subscribers.forEach((subscriber) => subscriber());
        },
        subscribe(subscriber) {
            subscribers.push(subscriber);
        },
    };
}

// ========================================================

// Reducer function
const initialState = 0;

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case "DEPOSIT":
            return state + action.payload;
        case "WITHDRAW":
            return state - action.payload;
        default:
            return state;
    }
};

// Create store
const store = createStore(reducer);

// Dom events
const depositButton = document.getElementById("deposit");
const withdrawButton = document.getElementById("withdraw");

// Actions
depositButton.onclick = () => {
    store.dispatch({ type: "DEPOSIT", payload: 10 });
};

withdrawButton.onclick = () => {
    store.dispatch({ type: "WITHDRAW", payload: 10 });
};

// Subscribe to store updates
store.subscribe(() => {
    render();
});

// Render function
const render = () => {
    const balance = store.getState();
    document.getElementById("output").textContent = `Balance: $${balance}`;
};

render();
