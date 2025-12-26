const registrationForm = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const statusText = document.getElementById('statusText');
const progressBar = document.getElementById('progressBar');
const validationSummary = document.getElementById('validationSummary');
const closeSummary = document.getElementById('closeSummary');
const successModal = document.getElementById('successModal');
const userSummary = document.getElementById('userSummary');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('terms');
const togglePasswordBtn = document.getElementById('togglePassword');
const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const termsError = document.getElementById('termsError');
const validationState = {
    name: { isValid: false, message: '' },
    email: { isValid: false, message: '' },
    password: { isValid: false, message: '' },
    confirmPassword: { isValid: false, message: '' },
    terms: { isValid: false, message: '' }
};
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');
const passwordRequirements = {
    length: document.getElementById('reqLength'),
    uppercase: document.getElementById('reqUppercase'),
    lowercase: document.getElementById('reqLowercase'),
    number: document.getElementById('reqNumber'),
    special: document.getElementById('reqSpecial')
};
const summaryItems = {
    name: document.getElementById('summaryName'),
    email: document.getElementById('summaryEmail'),
    password: document.getElementById('summaryPassword'),
    confirm: document.getElementById('summaryConfirm'),
    terms: document.getElementById('summaryTerms')
};
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = {
    uppercase: /[A-Z]/,
    lowercase: /[a-z]/,
    number: /\d/,
    special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/
};
function initForm() {
    setupEventListeners();
    updateValidationSummary();
    updateFormStatus();
}
function setupEventListeners() {
    registrationForm.addEventListener('submit', handleFormSubmit);
    nameInput.addEventListener('input', () => validateName(nameInput.value));
    emailInput.addEventListener('input', () => validateEmail(emailInput.value));
    passwordInput.addEventListener('input', () => {
        validatePassword(passwordInput.value);
        checkPasswordMatch();
    });
    confirmPasswordInput.addEventListener('input', checkPasswordMatch);
    termsCheckbox.addEventListener('change', validateTerms);
    togglePasswordBtn.addEventListener('click', () => togglePasswordVisibility(passwordInput, togglePasswordBtn));
    toggleConfirmPasswordBtn.addEventListener('click', () => togglePasswordVisibility(confirmPasswordInput, toggleConfirmPasswordBtn));
    closeSummary.addEventListener('click', () => {
        validationSummary.classList.remove('active');
    });
    document.getElementById('closeModal').addEventListener('click', closeSuccessModal);
    document.getElementById('goToDashboard').addEventListener('click', () => {
        alert('Redirecting to dashboard...');
        closeSuccessModal();
        resetForm();
    });
    document.querySelector('.google-btn').addEventListener('click', () => {
        alert('Google sign-in would be implemented here.');
    });
    
    document.querySelector('.github-btn').addEventListener('click', () => {
        alert('GitHub sign-in would be implemented here.');
    });
    document.querySelector('.login-link-text').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Login form would appear here.');
    });
    document.querySelectorAll('.terms-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Terms and Conditions / Privacy Policy would appear here.');
        });
    });
}
function togglePasswordVisibility(input, button) {
    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
    input.setAttribute('type', type);
    const icon = button.querySelector('i');
    icon.className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
}
function validateName(value) {
    value = value.trim();
    
    if (!value) {
        setValidationState('name', false, 'Full name is required');
        showError(nameInput, nameError, 'Full name is required');
        return false;
    }
    
    if (value.length < 2) {
        setValidationState('name', false, 'Name must be at least 2 characters');
        showError(nameInput, nameError, 'Name must be at least 2 characters');
        return false;
    }
    
    if (!/^[a-zA-Z\s]+$/.test(value)) {
        setValidationState('name', false, 'Name can only contain letters and spaces');
        showError(nameInput, nameError, 'Name can only contain letters and spaces');
        return false;
    }
    
    setValidationState('name', true, '');
    showSuccess(nameInput, nameError);
    return true;
}
function validateEmail(value) {
    value = value.trim();
    
    if (!value) {
        setValidationState('email', false, 'Email address is required');
        showError(emailInput, emailError, 'Email address is required');
        return false;
    }
    
    if (!emailRegex.test(value)) {
        setValidationState('email', false, 'Please enter a valid email address');
        showError(emailInput, emailError, 'Please enter a valid email address');
        return false;
    }
    
    setValidationState('email', true, '');
    showSuccess(emailInput, emailError);
    return true;
}
function validatePassword(value) {
    let isValid = true;
    let errorMessage = '';
    
    if (!value) {
        setValidationState('password', false, 'Password is required');
        showError(passwordInput, passwordError, 'Password is required');
        updatePasswordStrength(0);
        return false;
    }
    const requirements = {
        length: value.length >= 8,
        uppercase: passwordRegex.uppercase.test(value),
        lowercase: passwordRegex.lowercase.test(value),
        number: passwordRegex.number.test(value),
        special: passwordRegex.special.test(value)
    };
    Object.keys(requirements).forEach(key => {
        const element = passwordRequirements[key];
        if (requirements[key]) {
            element.classList.add('valid');
            element.querySelector('i').className = 'fas fa-check-circle';
        } else {
            element.classList.remove('valid');
            element.querySelector('i').className = 'fas fa-circle';
        }
    });
    const strength = calculatePasswordStrength(value, requirements);
    updatePasswordStrength(strength);
    if (!requirements.length) {
        errorMessage = 'Password must be at least 8 characters';
        isValid = false;
    } else if (!requirements.uppercase) {
        errorMessage = 'Password must contain at least one uppercase letter';
        isValid = false;
    } else if (!requirements.lowercase) {
        errorMessage = 'Password must contain at least one lowercase letter';
        isValid = false;
    } else if (!requirements.number) {
        errorMessage = 'Password must contain at least one number';
        isValid = false;
    } else if (!requirements.special) {
        errorMessage = 'Password must contain at least one special character';
        isValid = false;
    }
    
    if (isValid) {
        setValidationState('password', true, '');
        showSuccess(passwordInput, passwordError);
    } else {
        setValidationState('password', false, errorMessage);
        showError(passwordInput, passwordError, errorMessage);
    }
    
    return isValid;
}
function calculatePasswordStrength(password, requirements) {
    let strength = 0;
    strength += Math.min(password.length * 5, 40);
    const varietyPoints = [requirements.uppercase, requirements.lowercase, 
                          requirements.number, requirements.special]
                          .filter(Boolean).length * 15;
    strength += varietyPoints;
    
    return Math.min(strength, 100);
}
function updatePasswordStrength(strength) {
    strengthFill.style.width = `${strength}%`;
    
    let strengthLevel, color;
    
    if (strength < 30) {
        strengthLevel = 'Weak';
        color = '#ef4444';
    } else if (strength < 70) {
        strengthLevel = 'Moderate';
        color = '#f59e0b';
    } else if (strength < 90) {
        strengthLevel = 'Strong';
        color = '#10b981';
    } else {
        strengthLevel = 'Very Strong';
        color = '#059669';
    }
    
    strengthFill.style.background = color;
    strengthText.textContent = `Password strength: ${strengthLevel}`;
    strengthText.style.color = color;
}
function checkPasswordMatch() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (!confirmPassword) {
        setValidationState('confirmPassword', false, 'Please confirm your password');
        showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password');
        return false;
    }
    
    if (password !== confirmPassword) {
        setValidationState('confirmPassword', false, 'Passwords do not match');
        showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
        return false;
    }
    
    setValidationState('confirmPassword', true, '');
    showSuccess(confirmPasswordInput, confirmPasswordError);
    return true;
}
function validateTerms() {
    if (!termsCheckbox.checked) {
        setValidationState('terms', false, 'You must accept the terms and conditions');
        showError(termsCheckbox, termsError, 'You must accept the terms and conditions');
        return false;
    }
    
    setValidationState('terms', true, '');
    showSuccess(termsCheckbox, termsError);
    return true;
}
function showError(input, errorElement, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}
function showSuccess(input, errorElement) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    errorElement.classList.remove('show');
    if (input.type === 'checkbox') {
        const wrapper = input.closest('.checkbox-wrapper');
        wrapper.classList.remove('invalid');
        wrapper.classList.add('valid');
    }
}
function setValidationState(field, isValid, message) {
    validationState[field].isValid = isValid;
    validationState[field].message = message;
    updateValidationSummary();
    updateFormStatus();
}
function updateValidationSummary() {
    Object.keys(summaryItems).forEach(key => {
        const item = summaryItems[key];
        const state = validationState[key];
        
        if (state.isValid) {
            item.classList.add('valid');
            item.classList.remove('invalid');
            item.querySelector('.summary-value').textContent = '✓ Valid';
            item.querySelector('.summary-value').style.color = '#10b981';
        } else if (state.message) {
            item.classList.add('invalid');
            item.classList.remove('valid');
            item.querySelector('.summary-value').textContent = '✗ Invalid';
            item.querySelector('.summary-value').style.color = '#ef4444';
        } else {
            item.classList.remove('valid', 'invalid');
            item.querySelector('.summary-value').textContent = 'Not validated';
            item.querySelector('.summary-value').style.color = '#64748b';
        }
    });
    const hasErrors = Object.values(validationState).some(state => !state.isValid && state.message);
    if (hasErrors) {
        validationSummary.classList.add('active');
    }
}
function updateFormStatus() {
    const validFields = Object.values(validationState).filter(state => state.isValid).length;
    const totalFields = Object.keys(validationState).length;
    const percentage = (validFields / totalFields) * 100;
    
    progressBar.style.width = `${percentage}%`;
    
    if (percentage === 100) {
        statusText.textContent = 'All fields are valid! Ready to submit.';
        statusText.style.color = '#10b981';
        submitBtn.disabled = false;
    } else {
        statusText.textContent = `Please complete all fields (${validFields}/${totalFields} valid)`;
        statusText.style.color = '#475569';
        submitBtn.disabled = true;
    }
}
function handleFormSubmit(e) {
    e.preventDefault();
    const isNameValid = validateName(nameInput.value);
    const isEmailValid = validateEmail(emailInput.value);
    const isPasswordValid = validatePassword(passwordInput.value);
    const isConfirmValid = checkPasswordMatch();
    const isTermsValid = validateTerms();
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid && isTermsValid) {
        submitForm();
    } else {
        validationSummary.classList.add('active');
        const firstError = Object.values(validationState).find(state => !state.isValid);
        if (firstError) {
            const fieldName = Object.keys(validationState).find(key => validationState[key] === firstError);
            const inputElement = document.getElementById(fieldName === 'confirmPassword' ? 'confirmPassword' : fieldName);
            inputElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            inputElement.focus();
        }
    }
}
function submitForm() {
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        
        displayUserData();
        
        successModal.classList.add('active');
        

        validationSummary.classList.remove('active');
    }, 1500);
}function displayUserData() {
    const userData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value,
        timestamp: new Date().toLocaleString()
    };
    
    userSummary.innerHTML = `
        <h4>Account Details:</h4>
        <p><strong>Name:</strong> ${userData.name}</p>
        <p><strong>Email:</strong> ${userData.email}</p>
        <p><strong>Account Created:</strong> ${userData.timestamp}</p>
        <p><strong>Status:</strong> <span style="color: #10b981;">Active</span></p>
    `;
}


function closeSuccessModal() {
    successModal.classList.remove('active');
    resetForm();
}


function resetForm() {
    registrationForm.reset();
    

    [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach(input => {
        input.classList.remove('valid', 'invalid');
        input.type = input.type === 'text' && input !== nameInput ? 'password' : input.type;
    });
    

    [nameError, emailError, passwordError, confirmPasswordError, termsError].forEach(error => {
        error.classList.remove('show');
    });
    
 
    Object.values(passwordRequirements).forEach(element => {
        element.classList.remove('valid');
        element.querySelector('i').className = 'fas fa-circle';
    });
    

    Object.keys(validationState).forEach(key => {
        validationState[key] = { isValid: false, message: '' };
    });
    

    strengthFill.style.width = '0%';
    strengthText.textContent = 'Password strength: None';
    strengthText.style.color = '#64748b';
    

    togglePasswordBtn.querySelector('i').className = 'fas fa-eye';
    toggleConfirmPasswordBtn.querySelector('i').className = 'fas fa-eye';
    

    updateValidationSummary();
    updateFormStatus();
}

document.addEventListener('DOMContentLoaded', initForm);


document.addEventListener('keydown', (e) => {
    // Alt + S to focus on first field
    if (e.altKey && e.key === 's') {
        e.preventDefault();
        nameInput.focus();
    }
    

    if (e.altKey && e.key === 'r') {
        e.preventDefault();
        resetForm();
    }
    
    if (e.altKey && e.key === 'v') {
        e.preventDefault();
        validationSummary.classList.toggle('active');
    }

    if (e.key === 'Escape') {
        successModal.classList.remove('active');
        validationSummary.classList.remove('active');
    }
});

const tooltip = document.createElement('div');
tooltip.className = 'keyboard-shortcuts';
tooltip.innerHTML = `
    <strong>Keyboard Shortcuts:</strong><br>
    Alt+S: Focus first field | Alt+R: Reset form | Alt+V: Toggle summary | Esc: Close modals
`;
tooltip.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    background: rgba(0,0,0,0.8);
    color: white;
    padding: 10px 15px;
    border-radius: 8px;
    font-size: 12px;
    z-index: 1002;
    max-width: 300px;
    display: none;
    backdrop-filter: blur(5px);
`;

document.body.appendChild(tooltip);

let altPressed = false;
document.addEventListener('keydown', (e) => {
    if (e.key === 'Alt') {
        altPressed = true;
        tooltip.style.display = 'block';
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'Alt') {
        altPressed = false;
        setTimeout(() => {
            if (!altPressed) {
                tooltip.style.display = 'none';
            }
        }, 3000);
    }
});