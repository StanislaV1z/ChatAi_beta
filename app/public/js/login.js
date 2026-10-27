const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userName = document.getElementById('userName').value;
    const password = document.getElementById('password').value;

    const logn = await fetch('/base/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            userName, 
            password 
        })
    });
    
    if (logn.ok) {
        const data = await logn.json();
        localStorage.setItem('userName', data.userName);
        window.location.href = '/base/chat';
    } else {
        alert('Usuario o contraseña incorrectos');
    }
});