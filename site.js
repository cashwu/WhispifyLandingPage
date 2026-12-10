// Shared small behaviors for all pages. Loaded with `defer`, so the DOM is ready.

// Footer copyright: fill every [data-current-year] with the current year.
document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
});
