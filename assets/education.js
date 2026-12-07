if (new URLSearchParams(window.location.search).get('gpa') === 'true') {
    document.querySelectorAll('#education .gpa').forEach((gpa) => {
        gpa.hidden = false;
    });
}
