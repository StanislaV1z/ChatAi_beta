const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userName = document.getElementById('userName').value;
    const password = document.getElementById('password').value;

    if (userName === '' || password === '') {
        if (message){
            message.textContent = 'Rellena todos los campos';
            message.className = 'error';
        }
        return;
    }

    try {
        const login = await fetch('/base/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userName, password })
        });
        
        const ver = await login.json();

        if (ver.error) {
            if (message) {
                message.textContent = ver.error; 
                message.className = 'error';
            }
        } else {
            window.location.href = '/base/menu';
        }
    } catch(err){
        console.error('Error register', err);
        if (message) {
            message.textContent = 'Error de conexión con el servidor';
            message.className = 'error';
        }
    }
});