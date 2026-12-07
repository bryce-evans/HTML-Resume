// XOR obfuscation discourages basic text scrapers; the key and data are public.
(() => {
    if (new URLSearchParams(window.location.search).get('contact') === 'false') {
        document.getElementById('phone-contact').closest('p').hidden = true;
        document.getElementById('email-contact').closest('p').hidden = true;
        document.getElementById('linkedin-contact').hidden = false;
        return;
    }

    const encodedPhone = [89, 3, 79, 69, 7, 64, 93, 29, 64, 82, 3, 74];
    const encodedEmail = [9, 82, 28, 95, 0, 57, 8, 92, 11, 5, 86, 21, 7, 29, 28, 15, 70];
    const key = 'k3y';

    function decodeContact(encoded) {
        return encoded.map((code, i) => String.fromCharCode(code ^ key.charCodeAt(i % key.length))).join('');
    }

    function setupContact(id, encoded, destination) {
        const button = document.getElementById(id);

        function reveal() {
            if (!button.isConnected) return;

            const value = decodeContact(encoded);
            const link = document.createElement('a');
            link.textContent = value;
            link.href = destination(value);
            const hadFocus = document.activeElement === button;
            button.replaceWith(link);
            if (hadFocus) link.focus();
        }

        // Native buttons support Enter/Space and touch without opening an app
        // on the first activation. Only hover-capable devices reveal on hover.
        button.addEventListener('click', reveal);
        if (window.matchMedia('(hover: hover)').matches) {
            button.addEventListener('mouseenter', reveal);
        }
        window.addEventListener('beforeprint', reveal);
    }

    setupContact('phone-contact', encodedPhone, phone => 'tel:+1' + phone.replaceAll('.', ''));
    setupContact('email-contact', encodedEmail, email => 'mailto:' + email);
})();
