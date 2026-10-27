const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userName = document.getElementById('userName').value;
    const password = document.getElementById('password').value;

    if (userName === '' || password === '') {
        message.textContent = 'Rellena todos los campos';
        message.className = 'error';
        return;
    }

    const logn = await fetch('/base/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            userName, 
            password 
        })
    });
    
    const err = await logn.json();
    
    if (err.error) {
        message.textContent = err.error;
        message.className = 'error';
    } else {
        window.location.href = '/base/menu';
    }
});