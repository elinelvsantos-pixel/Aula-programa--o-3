export class Router {
  constructor(rootElement) {
    this.root = rootElement;
    this.routes = {};
  }

  registerRoute(route, template) {
    this.routes[route] = template;
  }

  start() {
    window.addEventListener("hashchange", () => this.updateView());
    this.updateView();
  }

  updateView() {
    const hash = location.hash.replace("#", "") || "home";
    this.root.innerHTML = this.routes[hash] || `<h2>Página não encontrada</h2>`;
  }
}
