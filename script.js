document.addEventListener('DOMContentLoaded', () => {
   
    const form = document.getElementById('interactiveForm');
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const successDiv = document.getElementById('successFeedback');

  
    const validateEmail = (email) => {
       
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validateName = (name) => {
        const value = name.trim();
        return value.includes(' ') && value.length >= 6;
    };

   
    const toggleFieldStatus = (input, isValid, message) => {
        const errorSpan = document.getElementById(`${input.id === 'fullName' ? 'name' : 'email'}Error`);
        
        if (isValid) {
            input.classList.remove('invalid');
            input.classList.add('valid');
            errorSpan.textContent = '';
        } else {
            input.classList.remove('valid');
            input.classList.add('invalid');
            errorSpan.textContent = message; 
        }
        return isValid;
    };


    form.addEventListener('submit', (e) => {
        e.preventDefault(); 

   
        const isNameOk = toggleFieldStatus(
            nameInput, 
            validateName(nameInput.value), 
            "Digite seu nome e sobrenome (mínimo 6 letras)."
        );

        const isEmailOk = toggleFieldStatus(
            emailInput, 
            validateEmail(emailInput.value), 
            "Por favor, insira um e-mail válido."
        );

        if (isNameOk && isEmailOk) {
            form.classList.add('hidden');
            successDiv.classList.remove('hidden');
            
            console.log("Validação FAMETRO concluída!");
            console.log("Nome:", nameInput.value);
            console.log("Email:", emailInput.value);
        }
    });


    nameInput.addEventListener('input', () => {
        if (nameInput.value.length > 2) {
            toggleFieldStatus(nameInput, validateName(nameInput.value), "Nome completo exigido.");
        }
    });

    emailInput.addEventListener('input', () => {
        if (emailInput.value.length > 5) {
            toggleFieldStatus(emailInput, validateEmail(emailInput.value), "E-mail incompleto.");
        }
    });
});