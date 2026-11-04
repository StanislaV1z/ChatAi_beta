document.addEventListener("DOMContentLoaded", () => {

    const socket = io();

    socket.on("connect", () => {
        console.log("Conectado al servidor Socket.IO");
    });

});

document.addEventListener("DOMContentLoaded", () => {

    const socket = io();

    socket.on("connected", (data) => {
        alert(data.msg);
    });

});