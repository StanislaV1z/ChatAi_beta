const sendbutton = document.getElementById("sendButton");
const messagesDiv = document.getElementById("messagesDiv");
const messageinput = document.getElementById("message-input");
const iaCheck = document.getElementById("ia-checkbox");

const roomId = new URLSearchParams(location.search).get("room");

if (!roomId) {
    window.location.href = "/base/chats";
}

async function getMessages() {
    const response = await fetch("/messages/" + roomId);
    const messages = await response.json();

    while (messagesDiv.firstChild) {
        messagesDiv.removeChild(messagesDiv.firstChild);
    }

    for (let i = 0; i < messages.length; i++) {
        const div = document.createElement("div");
        const p = document.createElement("p");

        p.textContent = messages[i].userName + ": " + messages[i].message;

        div.appendChild(p);
        messagesDiv.appendChild(div);
    }

    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

async function sendMessage() {
    const text = messageinput.value.trim();

    if (text == ""){
        return;
    } 

    let type = "human";
    if (iaCheck.checked) {
        type = "IA";
    }

    const data = {
        message: text,
        chanelID: roomId
    };
    //window.socket.emit("sendMessage", data);

    const response = await fetch("/messages/" + roomId, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, type: type })
    });

    messageinput.value = "";
    iaCheck.checked = false;

    getMessages();
}

sendbutton.addEventListener("click", sendMessage);

messageinput.addEventListener("keydown", function(e) {
    if (e.key == "Enter") {
        e.preventDefault();
        sendMessage();
    }
});

getMessages();
setInterval(getMessages, 2000);