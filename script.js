// Seleciona o formulário e todos os inputs
const form = document.getElementById("formEndereco");
const inputs = document.querySelectorAll("input");

// Salva os dados no LocalStorage
function salvarDados() {
    const dadosFormulario = {};

    inputs.forEach(input => {
        dadosFormulario[input.id] = input.value;
    });

    localStorage.setItem(
        "dadosFormulario",
        JSON.stringify(dadosFormulario)
    );
}

// Carregar os dados do LocalStorage
function carregarDados() {
    const dadosSalvos = localStorage.getItem("dadosFormulario");

    if (!dadosSalvos) return;

    const dadosFormulario = JSON.parse(dadosSalvos);

    inputs.forEach(input => {
        if (dadosFormulario[input.id]) {
            input.value = dadosFormulario[input.id];
        }
    });
}

// Ouvir o evento de quando o usuario sair do campo de CEP
document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = elemento.value.replace(/\D/g, "");

    // Validar CEP
    if(!(cepInformado.length === 8)) return;
    
    // Fazer busca no viacep
    // Promessa de que o fetch vai buscar esse recurso
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            // 3.2 Processamento da página
            if (!data.erro){
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;

                salvarDados();
            } else {
                alert("CEP não encotrado");
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP: ", error));
});

// Salvar ao digitar
inputs.forEach(input => {
    input.addEventListener("input", salvarDados);
});

// Evitar reload do form
form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Cadastro salvo com sucesso!");
});

// Carregar dados ao abrir a pagina
carregarDados();