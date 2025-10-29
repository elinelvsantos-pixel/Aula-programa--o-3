export function saveData(data) {
  let registros = JSON.parse(localStorage.getItem('cadastros')) || [];
  registros.push(data);
  localStorage.setItem('cadastros', JSON.stringify(registros));
}

export function loadData() {
  const dados = JSON.parse(localStorage.getItem('cadastros')) || [];
  console.log("Registros salvos:", dados);
}