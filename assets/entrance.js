{
    const root = document.documentElement;
    root.dataset.entrance = 'loading';

    document.addEventListener('DOMContentLoaded', async () => {
        const headingFont = '900 32px zona';
        const bodyFonts = ['400 16px "Open Sans"', 'italic 400 16px "Open Sans"'];
        let timeout;

        await Promise.race([
            Promise.allSettled([headingFont, ...bodyFonts].map((font) => document.fonts.load(font))),
            new Promise((resolve) => { timeout = setTimeout(resolve, 1200); }),
        ]);
        clearTimeout(timeout);

        // Freeze unavailable families for this visit so late fonts cannot shift visible content.
        if (!document.fonts.check(headingFont)) {
            root.style.setProperty('--font-heading', 'Arial, sans-serif');
        }
        if (!bodyFonts.every((font) => document.fonts.check(font))) {
            root.style.setProperty('--font-body', 'Arial, sans-serif');
        }

        root.dataset.entrance = 'header';
        // Give the header a painted frame before starting the section wave.
        requestAnimationFrame(() => requestAnimationFrame(() => {
            setTimeout(() => { root.dataset.entrance = 'ready'; }, 120);
        }));
    }, { once: true });
}
