const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');

registerForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const userName = document.getElementById('userName').value;
    const password = document.getElementById('password').value;

    if (userName === '' || password === '') {
        message.textContent = 'Rellena todos los campos';
        message.className = 'error';
        return;
    }
    
    const regis = await fetch('/base/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userName: userName,
            password: password
        })
    });

    const err = await regis.json();
    
    if (err.error) {
        message.textContent = err.error;
        message.className = 'error';
    } else {
        window.location.href = '/base/login';
    }
});