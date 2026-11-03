const sendbutton = document.getElementById("sendButton");
const selectRoom = document.getElementById("selectChat");
const messageDiv = document.getElementById("messagesDiv");
const messageinput = document.getElementById("message-input");
const iaCheck = document.getElementById("ia-checkbox");
const CreateRoomBtn = document.getElementById("createRoomBtn");

async function getMessages() {
    const roomId = selectRoom.value;
    const response = await fetch('/messages/' + roomId);
    const messages = await response.json();
    while (messagesDiv.firstChild) {
        messagesDiv.removeChild(messageDiv.firstChild);
    }
    messages.forEach(function(message) {
        const div = document.createElement('div');
        const p = document.createElement('p');
        p.textContent = message.userName + ': ' + message.message;
        div.appendChild(p);
        messagesDiv.appendChild(div);
    });
}
async function sendMessage() {
    const getMessage = await fetch('/base/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chanelID: chanelID,
        userID: userID,
        userName: userName,
        message: getMessage,
        type: type,
        timeStamp: "6:00"
        })
    });

    await fetch('/messages/' + selectRoom.value, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(messageObject)
    });
    messageinput.value = "";
    await getMessages();
}
sendbutton.addEventListener('click', sendMessage);
setInterval(getMessages, 3000);