const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');

registerForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const userName = document.getElementById('userName').value;
    const password = document.getElementById('password').value;
    const confirmPass = document.getElementById('confirmPass').value;

    if (userName === '' || password === '') {
        message.textContent = 'Rellena todos los campos';
        message.className = 'error';
        return;
    }
    
    if (password !== confirmPass){
        message.textContent = 'Las contraseñas no coinciden';
        message.className = 'error';
        return;
    }
    
    try {
        const register = await fetch('/base/users/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userName: userName,
                password: password
            })
        });
    
        const save = await register.json();
        
        if (save.error) {
            message.textContent = save.error;
            message.className = 'error';
        } else {
            window.location.href = '/base/login';
        }
    } catch(save){
        console.error('Error register', save);
        message.textContent = 'Error de conexión con el server';
        message.className = 'error';
    }
});