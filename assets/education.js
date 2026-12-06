if (new URLSearchParams(window.location.search).get('gpa') === '1') {
    document.querySelectorAll('#education .gpa').forEach((gpa) => {
        gpa.hidden = false;
    });
}
