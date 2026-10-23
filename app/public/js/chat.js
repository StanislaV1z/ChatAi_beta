async function getMessages() {
    const roomId = selectChat.value;

    const response = await fetch('/messages/' + roomId);
    const messages = await response.json();

    while (messagesDiv.firstChild) {
        messagesDiv.removeChild(messagesDiv.firstChild);
    }

    messages.forEach(function (message) {
        const div = document.createElement('div');
        const p = document.createElement('p');

        p.textContent = message.userName + ': ' + message.message;

        div.appendChild(p);
        messagesDiv.appendChild(div);
    });
}
