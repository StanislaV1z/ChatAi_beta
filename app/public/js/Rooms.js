const selectChat = document.getElementById("selectChat");
const newRoomInput = document.getElementById("newRoomInput");
const createRoomBtn = document.getElementById("createRoomBtn");
const enterRoomBtn = document.getElementById("enterRoomBtn");
const joinRoomInput = document.getElementById("joinRoomInput");
const joinRoomBtn = document.getElementById("joinRoomBtn");

async function loadRooms() {
    const response = await fetch("/chats");
    const rooms = await response.json();

    while (selectChat.firstChild) {
        selectChat.removeChild(selectChat.firstChild);
    }

    for (let i = 0; i < rooms.length; i++) {
        const option = document.createElement("option");
        option.value = rooms[i].chanelID;
        option.textContent = rooms[i].nameChat + " (" + rooms[i].chanelID + ")";
        selectChat.appendChild(option);
    }
}

async function createRoom() {
    const name = newRoomInput.value;

    if (name == "") {
        return;
    }

    const chanelID = String(Date.now());

    await fetch("/chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chanelID: chanelID, nameChat: name })
    });

    newRoomInput.value = "";
    await loadRooms();
    selectChat.value = chanelID;
}

function enterRoom() {
    const chanelID = selectChat.value;

    if (chanelID == "") {
        alert("Elige o crea una sala primero");
        return;
    }

    window.location.href = "/base/chat?room=" + chanelID;
}

async function joinRoom() {
    const code = joinRoomInput.value.trim();
    if (code == "") {
        return;
    }

    const response = await fetch("/chats/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chanelID: code })
    });
    const result = await response.json();

    if (result.error) {
        alert(result.error);
        return;
    }

    joinRoomInput.value = "";
    await loadRooms();
    selectChat.value = code;
}

joinRoomBtn.addEventListener("click", joinRoom);

createRoomBtn.addEventListener("click", createRoom);
enterRoomBtn.addEventListener("click", enterRoom);

loadRooms();