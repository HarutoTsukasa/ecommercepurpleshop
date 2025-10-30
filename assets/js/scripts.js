// Preloader
window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    setTimeout(function () {
        preloader.classList.add('hide');
    }, 1000);

    // Inicializar animaciones de entrada
    initScrollAnimations();
});

// Inicializar tooltips
document.addEventListener('DOMContentLoaded', function () {
    // Inicializar todos los tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Modo oscuro
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const icon = darkModeToggle.querySelector('i');

    // Comprobar si hay una preferencia guardada
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        body.classList.add('dark-mode');
        icon.classList.remove('bi-moon');
        icon.classList.add('bi-sun');
        darkModeToggle.setAttribute('data-bs-title', 'Modo Claro');
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDarkModeNow = body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkModeNow);

        // Cambiar el icono sin perder el tooltip
        if (isDarkModeNow) {
            icon.classList.remove('bi-moon');
            icon.classList.add('bi-sun');
            // Actualizar el tooltip
            darkModeToggle.setAttribute('data-bs-title', 'Modo Claro');
        } else {
            icon.classList.remove('bi-sun');
            icon.classList.add('bi-moon');
            // Actualizar el tooltip
            darkModeToggle.setAttribute('data-bs-title', 'Modo Oscuro');
        }

        // Actualizar el tooltip
        const tooltip = bootstrap.Tooltip.getInstance(darkModeToggle);
        if (tooltip) {
            tooltip.hide();
            tooltip.dispose();
            new bootstrap.Tooltip(darkModeToggle);
        }
    });

    // Animaciones de entrada
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        el.classList.add('visible');
    });
});

// Botón Volver Arriba
const backToTopBtn = document.querySelector('.back-to-top');

window.addEventListener('scroll', function () {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Añadir al carrito
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartCount = document.querySelector('.cart-count');

let count = parseInt(cartCount.textContent);

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        count++;
        cartCount.textContent = count;

        // Animación de pulso en el contador
        cartCount.classList.add('pulse');
        setTimeout(() => {
            cartCount.classList.remove('pulse');
        }, 2000);

        // Animación en el botón
        button.innerHTML = '<i class="bi bi-check"></i> Añadido';
        button.classList.add('btn-success');
        button.classList.remove('btn-primary');

        // Mostrar notificación
        showToast('Producto añadido al carrito', 'success');

        setTimeout(() => {
            button.innerHTML = '<i class="bi bi-cart-plus me-1"></i> Añadir al carrito';
            button.classList.remove('btn-success');
            button.classList.add('btn-primary');
        }, 2000);
    });
});

// Función para mostrar notificaciones Toast
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    const toastId = 'toast-' + Date.now();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    toast.id = toastId;

    let icon = '';
    let title = '';

    switch (type) {
        case 'success':
            icon = '<i class="bi bi-check-circle-fill text-success me-2"></i>';
            title = 'Éxito';
            break;
        case 'error':
            icon = '<i class="bi bi-x-circle-fill text-danger me-2"></i>';
            title = 'Error';
            break;
        case 'warning':
            icon = '<i class="bi bi-exclamation-triangle-fill text-warning me-2"></i>';
            title = 'Advertencia';
            break;
        default:
            icon = '<i class="bi bi-info-circle-fill text-primary me-2"></i>';
            title = 'Información';
    }

    toast.innerHTML = `
                <div class="toast-header">
                    ${icon}
                    <strong class="me-auto">${title}</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Cerrar"></button>
                </div>
                <div class="toast-body">
                    ${message}
                </div>
            `;

    toastContainer.appendChild(toast);

    const bsToast = new bootstrap.Toast(toast, {
        autohide: true,
        delay: 5000
    });

    bsToast.show();

    // Eliminar el toast del DOM después de que se oculte
    toast.addEventListener('hidden.bs.toast', function () {
        toast.remove();
    });
}

// Validación de formularios
function setupFormValidation(formId, submitId, validationRules) {
    const form = document.getElementById(formId);
    const submitBtn = document.getElementById(submitId);

    if (!form) return;

    // Validar en tiempo real
    form.addEventListener('input', function (e) {
        const target = e.target;
        if (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA') {
            validateField(target, validationRules[target.id]);
        }
    });

    // Validar al enviar
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        let isValid = true;

        // Validar todos los campos
        Object.keys(validationRules).forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                const fieldValid = validateField(field, validationRules[fieldId]);
                if (!fieldValid) isValid = false;
            }
        });

        if (isValid) {
            // Simular envío
            submitBtn.classList.add('loading');

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                form.reset();
                showToast('Formulario enviado correctamente', 'success');

                // Quitar clases de validación
                const inputs = form.querySelectorAll('input, select, textarea');
                inputs.forEach(input => {
                    input.classList.remove('is-valid', 'is-invalid');
                });
            }, 2000);
        } else {
            showToast('Por favor corrige los errores en el formulario', 'error');
            // Enfocar el primer campo con error
            const firstError = form.querySelector('.is-invalid');
            if (firstError) firstError.focus();
        }
    });
}

// Validar campo individual
function validateField(field, rules) {
    const errorElement = document.getElementById(field.id + 'Error');
    let isValid = true;

    // Limpiar estado anterior
    field.classList.remove('is-valid', 'is-invalid');
    if (errorElement) errorElement.style.display = 'none';

    // Validar campo requerido
    if (rules.required && !field.value.trim()) {
        isValid = false;
        field.classList.add('is-invalid');
        if (errorElement) {
            errorElement.textContent = rules.required;
            errorElement.style.display = 'block';
        }
        return false;
    }

    // Validar email
    if (rules.email && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            field.classList.add('is-invalid');
            if (errorElement) {
                errorElement.textContent = rules.email;
                errorElement.style.display = 'block';
            }
            return false;
        }
    }

    // Validar longitud mínima
    if (rules.minLength && field.value.length < rules.minLength.value) {
        isValid = false;
        field.classList.add('is-invalid');
        if (errorElement) {
            errorElement.textContent = rules.minLength.message;
            errorElement.style.display = 'block';
        }
        return false;
    }

    // Validar patrón
    if (rules.pattern && field.value.trim()) {
        const patternRegex = new RegExp(rules.pattern.value);
        if (!patternRegex.test(field.value)) {
            isValid = false;
            field.classList.add('is-invalid');
            if (errorElement) {
                errorElement.textContent = rules.pattern.message;
                errorElement.style.display = 'block';
            }
            return false;
        }
    }

    // Validar coincidencia de contraseñas
    if (rules.confirmPassword && field.value.trim()) {
        const passwordField = document.getElementById('password');
        if (field.value !== passwordField.value) {
            isValid = false;
            field.classList.add('is-invalid');
            if (errorElement) {
                errorElement.textContent = rules.confirmPassword;
                errorElement.style.display = 'block';
            }
            return false;
        }
    }

    // Si pasa todas las validaciones
    if (isValid && field.value.trim()) {
        field.classList.add('is-valid');
    }

    return isValid;
}

// Configurar validaciones para cada formulario
const contactValidationRules = {
    name: { required: 'Por favor ingresa tu nombre completo' },
    email: {
        required: 'Por favor ingresa tu email',
        email: 'Por favor ingresa un email válido'
    },
    subject: { required: 'Por favor ingresa un asunto' },
    message: { required: 'Por favor ingresa un mensaje' }
};

const registerValidationRules = {
    firstName: { required: 'Por favor ingresa tu nombre' },
    lastName: { required: 'Por favor ingresa tu apellido' },
    regEmail: {
        required: 'Por favor ingresa tu email',
        email: 'Por favor ingresa un email válido'
    },
    password: {
        required: 'Por favor ingresa una contraseña',
        minLength: {
            value: 8,
            message: 'La contraseña debe tener al menos 8 caracteres'
        }
    },
    confirmPassword: {
        required: 'Por favor confirma tu contraseña',
        confirmPassword: 'Las contraseñas no coinciden'
    },
    address: { required: 'Por favor ingresa tu dirección' },
    city: { required: 'Por favor ingresa tu ciudad' },
    zip: {
        required: 'Por favor ingresa tu código postal',
        pattern: {
            value: '^[0-9]{5}$',
            message: 'Por favor ingresa un código postal válido (5 dígitos)'
        }
    },
    country: { required: 'Por favor selecciona un país' },
    terms: { required: 'Debes aceptar los términos y condiciones' }
};

// Inicializar validaciones cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
    setupFormValidation('contactForm', 'contactSubmit', contactValidationRules);
    setupFormValidation('registerForm', 'registerSubmit', registerValidationRules);
});

// Animaciones al hacer scroll
function initScrollAnimations() {
    const scrollElements = document.querySelectorAll('.scroll-animate');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('animated');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.2)) {
                displayScrollElement(el);
            }
        });
    };

    // Ejecutar una vez al cargar
    handleScrollAnimation();

    // Ejecutar al hacer scroll
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });
}

document.addEventListener('DOMContentLoaded', function () {
    $(document).ready(function () {
        $('#myTable').DataTable();
    });
    if (typeof $ !== 'undefined' && $.fn.DataTable) {
        $('#myTable').DataTable({
            language: {
                url: '//cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json'
            },
            responsive: true,
            pageLength: 5,
            lengthMenu: [5, 10, 25, 50]
        });
    } else {
        console.error('DataTables no se pudo inicializar. jQuery o DataTables no están cargados.');
    }
});