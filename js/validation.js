function contactFormValidations() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const inputs = [...form.querySelectorAll('[required]')];
    const loader = form.querySelector('.contact-form-loader');
    const response = form.querySelector('.contact-form-response');
    const submit = form.querySelector('[type="submit"]');
    let sending = false;

    const showStatus = (message, state) => {
        response.textContent = message;
        response.dataset.state = state;
        response.classList.remove('none');
    };

    inputs.forEach((input) => {
        const error = document.createElement('span');
        error.id = `${input.name}-error`;
        error.textContent = input.title;
        error.classList.add('contact-form-error', 'none');
        input.setAttribute('aria-describedby', error.id);
        input.insertAdjacentElement('afterend', error);
        input.addEventListener('input', () => {
            input.setCustomValidity(input.value.trim() ? '' : 'Completa este campo.');
            error.classList.toggle('is-active', !input.validity.valid);
        });
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (sending) return;

        inputs.forEach((input) => {
            input.setCustomValidity(input.value.trim() ? '' : 'Completa este campo.');
        });
        if (!form.reportValidity()) return;

        const data = Object.fromEntries(new FormData(form));
        if (!data.access_key || !data.access_key.trim()) {
            showStatus('El formulario no está disponible en este momento. Inténtalo más tarde.', 'error');
            return;
        }
        if (data.botcheck) return;

        sending = true;
        submit.disabled = true;
        form.setAttribute('aria-busy', 'true');
        loader.classList.remove('none');
        showStatus('Enviando tu mensaje…', 'pending');

        try {
            const result = await fetch(form.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data),
                signal: AbortSignal.timeout(15000)
            });
            const body = await result.json();
            if (!result.ok || body.success !== true) {
                throw new Error('Submission rejected');
            }

            form.reset();
            inputs.forEach((input) => input.setCustomValidity(''));
            form.querySelectorAll('.contact-form-error').forEach((error) => {
                error.classList.remove('is-active');
            });
            showStatus('Tu mensaje se ha enviado correctamente. Gracias por contactarme.', 'success');
        } catch {
            showStatus('No se pudo confirmar el envío. Tu mensaje se ha conservado; inténtalo de nuevo.', 'error');
        } finally {
            sending = false;
            submit.disabled = false;
            form.setAttribute('aria-busy', 'false');
            loader.classList.add('none');
        }
    });
}

export { contactFormValidations };
