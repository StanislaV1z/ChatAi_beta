const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');

registerForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const userName = document.getElementById('userName').value;
    const password = document.getElementById('password').value;
    const confirmPass = document.getElementById('confirmPass').value;

    if (userName === '' || password === '' || confirmPass === '') {
        if(message){
            message.textContent = 'Rellena todos los campos';
            message.className = 'error';  
        }
        return;
    }
    
    if (password !== confirmPass) {
        if(message){
            message.textContent = 'Las contraseñas no coinciden';
            message.className = 'error';
        }
        return;
    }
    
    try {
        const register = await fetch('/base/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({userName: userName,password: password})
        });
    
        const ver = await register.json();
        
        if (ver.error) {
            if(message){
                message.textContent = ver.error;
                message.className = 'error';
            }
        } else {
            if(message){
                message.textContent = ver.message;
                message.className = 'success';
            }
            setTimeout(function () {
                window.location.href = '/base/login';
            }, 1500);
        }
    } catch(err){
        console.error('Error register', err);
        if (message) {
            message.textContent = 'Error de conexión con el servidor';
            message.className = 'error';
        }
    }
});