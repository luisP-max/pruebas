// main.js - Versión corregida SPA (sin recargar página)
export const appContainer = document.getElementById('app');

window.addEventListener('load', () => {
    import('./router.js').then(({ router }) => {
        router();
    });
});