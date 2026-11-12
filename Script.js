const botao = document.getElementById('adicionar');
const entrada = document.getElementById('entrada');
const lista = document.getElementById('lista');

botao.addEventListener('click', () => {
    if (entrada.value.trim() !== '') {
        const item = document.createElement('li');
        item.textContent = entrada.value;
        lista.appendChild(item);
        entrada.value = ''; // limpa o campo após adicionar
    }
});
        