const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userName = document.getElementById('userName').value;
    const password = document.getElementById('password').value;

    const response = await fetch('/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName, password })
    });
    if (response.ok) {
        window.location.href = '/menu';
    } else {
        const errorText = await response.text();
        alert(errorText || 'Error al registrar');
    }
});