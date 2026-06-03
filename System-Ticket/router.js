/**
 * Router SPA
 */
import errorHandler from './utils/errorhandler.js';

/**
 * Router principal
 */
export async function router() {
  try {
    //Borra el contenido anterior y pone el spinner mientras se procesa la ruta.
    errorHandler.showLoading('content');
    // Obtiene ruta real
    const path = window.location.pathname;
    // Busca render
    const render = router[path];
    if (render) {
      await render();
      setActiveLink();
    } else {
      document.getElementById('content').innerHTML = `
            <section>
                <h2>404 - Page not Found</h2>
            </section>
        `;
    }
  } catch (error) {
    errorHandler.log(error, 'Router SPA');
    errorHandler.renderUI(
      'content',
      'There was a problem connecting to the tickets. Please try again.',
    );
  }
}
