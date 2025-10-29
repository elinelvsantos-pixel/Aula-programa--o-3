import { saveData } from './storage.js';

export function setupFormValidation() {
  const form = document.getElementById('formCadastro');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('mensagem');

    if (nome.length < 3) {
      msg.textContent = "⚠️ O nome deve ter pelo menos 3 caracteres.";
      msg.style.color = "red";
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      msg.textContent = "⚠️ Email inválido.";
      msg.style.color = "red";
      return;
    }

    // Se passou na validação
    saveData({ nome, email });
    msg.textContent = "✅ Cadastro salvo com sucesso!";
    msg.style.color = "green";
    form.reset();
  });
}