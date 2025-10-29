export const Templates = {
  home: () => `
    <h2>Bem-vindo(a)!</h2>
    <p>Atividade III, aplicação de JavaScript, CSS e HTML.</p>
  `,

  cadastro: () => `
    <h2>Cadastro de Usuário</h2>
    <form id="formCadastro">
      <label>Nome:</label><br>
      <input type="text" id="nome" placeholder="Digite seu nome" required><br>
      <label>Email:</label><br>
      <input type="email" id="email" placeholder="Digite seu email" required><br>
      <button type="submit">Salvar</button>
    </form>
    <p id="mensagem"></p>
  `,

  sobre: () => `
    <h2>Sobre</h2>
    <p>Projeto exemplo de SPA com manipulação do DOM, eventos e localStorage.</p>
  `
};