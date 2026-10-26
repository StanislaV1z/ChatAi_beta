const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const userName = document.getElementById('userName').value;
    const password = document.getElementById('password').value;

    const regis = await fetch('/base/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userName: userName,
            password: password
        })
    });
    
    if (regis.ok) {
        window.location.href = '/base/login';
    } else {
        alert('Error al registrar');
    }
});