
const contadorNovas = document.getElementById('contador-novas');
const contadorAfazer = document.getElementById('contador-afazer');
const contadorAndamento = document.getElementById('contador-andamento');
const contadorConcluidos = document.getElementById('contador-concluidos');

const colunas = document.querySelectorAll('.tarefas');
const inputTarefa = document.getElementById('input-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');
const tarefasNovas = document.getElementById('tarefas-novas');

function atualizarContadores() {
  contadorNovas.textContent = tarefasNovas.children.length;
  contadorAfazer.textContent = document.getElementById('tarefas-afazer').children.length;
  contadorAndamento.textContent = document.getElementById('tarefas-andamento').children.length;
  contadorConcluidos.textContent = document.getElementById('tarefas-concluidos').children.length;
}

function criarTarefa(texto) {
  const div = document.createElement('div');
  div.classList.add('tarefa');
  div.setAttribute('draggable', 'true');
  div.textContent = texto;

  div.addEventListener('dragstart', e => {
    e.dataTransfer.setData('text/plain', texto);
    e.dataTransfer.effectAllowed = 'move';
  });

  return div;
}

btnAdicionar.addEventListener('click', () => {
  const texto = inputTarefa.value.trim();
  if (texto === '') return;

  const tarefa = criarTarefa(texto);
  tarefasNovas.appendChild(tarefa);
  inputTarefa.value = '';
  atualizarContadores();
});

colunas.forEach(coluna => {
  coluna.addEventListener('dragover', e => e.preventDefault());

  coluna.addEventListener('drop', e => {
    e.preventDefault();
    const texto = e.dataTransfer.getData('text/plain');

    const tarefa = [...document.querySelectorAll('.tarefa')].find(t => t.textContent === texto);
    if (tarefa) {
      coluna.appendChild(tarefa);
      atualizarContadores();
    }
  });
});

window.addEventListener('load', atualizarContadores);