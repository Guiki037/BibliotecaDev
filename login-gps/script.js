document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Impede o envio padrão do formulário

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (email.trim() === '' || password.trim() === '') {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        // Simula uma tentativa de login
        alert(`Tentativa de login com o email: ${email}`);

        // Aqui, em um cenário real, você faria uma chamada para a API de autenticação.
        // Exemplo:
        // fetch('/api/login', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify({ email, password }),
        // })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) {
        //         window.location.href = '/dashboard'; // Redireciona para a página principal
        //     } else {
        //         alert('Email ou senha inválidos.');
        //     }
        // })
        // .catch(error => {
        //     console.error('Erro ao tentar fazer login:', error);
        //     alert('Ocorreu um erro. Tente novamente mais tarde.');
        // });
    });
});