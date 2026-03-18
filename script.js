// A URL para onde o usuário será enviado após o login bem-sucedido
const LINK_DESTINO = "https://app.powerbi.com/reportEmbed?reportId=09b5f8f2-426e-41b6-a2bc-7847a87c4b6b&autoAuth=true&ctid=08356d7c-48ed-44a7-82df-7db23859de38"; // Mude este link para o seu destino final

// Seleciona os elementos do formulário (eles são globais devido à forma como o index.html está estruturado)
const FORMULARIO = document.getElementById('formularioLogin');
const CAMPO_EMAIL = document.getElementById('email');   
const CAMPO_SENHA = document.getElementById('senha'); 
const MENSAGEM_ERRO = document.getElementById('mensagemErro');

// Função de login que comunica com o Firebase
FORMULARIO.addEventListener('submit', function(event) {
    // 1. Previne o envio padrão do formulário (que recarregaria a página)
    event.preventDefault();

    const emailDigitado = CAMPO_EMAIL.value;
    const senhaDigitada = CAMPO_SENHA.value;
    
    // Oculta a mensagem de erro enquanto a verificação acontece
    MENSAGEM_ERRO.style.visibility = 'hidden'; 
    MENSAGEM_ERRO.textContent = "Verificando credenciais...";

    // 2. Chama a função de login seguro do Firebase
    // A variável 'auth' foi definida no bloco <script> do index.html
    auth.signInWithEmailAndPassword(emailDigitado, senhaDigitada)
        .then((userCredential) => {
            // SUCESSO! O Firebase confirmou o usuário.
            // Redireciona para o link de destino.
            window.location.href = LINK_DESTINO; 
        })
        .catch((error) => {
            // FALHA! O Firebase retornou um erro (senha incorreta, usuário não existe, etc.)
            
            // Tratamento de erros para mostrar mensagens mais amigáveis
            let mensagem = "Erro no login. Verifique o e-mail e a senha.";
            
            if (error.code === 'auth/user-not-found') {
                mensagem = "Usuário não cadastrado.";
            } else if (error.code === 'auth/wrong-password') {
                 mensagem = "Senha incorreta.";
            }

            // Exibe a mensagem de erro
            MENSAGEM_ERRO.textContent = mensagem; 
            MENSAGEM_ERRO.style.visibility = 'visible';
            CAMPO_SENHA.value = ''; // Limpa o campo da senha por segurança
        });
});