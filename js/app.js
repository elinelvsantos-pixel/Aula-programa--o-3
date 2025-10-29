import { Router } from './router.js';
import { Templates } from './templates.js';
import { setupFormValidation } from './formValidator.js';
import { loadData } from './storage.js';

document.addEventListener("DOMContentLoaded", () => {
  const router = new Router(document.getElementById('app'));

  router.registerRoute('home', Templates.home());
  router.registerRoute('cadastro', Templates.cadastro());
  router.registerRoute('sobre', Templates.sobre());

  router.start();

  // Revalida formulário sempre que a rota "cadastro" é carregada
  window.addEventListener("hashchange", () => {
    if (location.hash === "#cadastro") setupFormValidation();
  });

  loadData(); // exemplo: carrega dados armazenados
});
