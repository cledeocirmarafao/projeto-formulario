const form = document.getElementById("formulario");

form.addEventListener("submit", function interromper(checagem) {
  checagem.preventDefault();

  function verificacaoDosCampos() {
    
    const verificacao = document.querySelectorAll('.selecionado')

    verificacao.forEach(verificando =>{

        if (verificando.value.trim() === "") {
            verificando.classList.add('invalido')
            verificando.classList.remove('validado')
               
        } else {
            verificando.classList.add('validado')
            verificando.classList.remove('invalido')
            
        }
    })
  }

 function verificacaoDeMensagem() {
      const mensagens = document.querySelectorAll('.obrigatorio');  
      mensagens.forEach(mensagem => {
        const campo = mensagem.previousElementSibling;
        
        if (campo.value.trim() === "") {
          mensagem.classList.add('alerta');
        } else {
          mensagem.classList.remove('alerta');
        }
      });
    }

  verificacaoDeMensagem()
  verificacaoDosCampos()
});
// Eu sei que seria mais prático e mais reutilizável se tudo acontecesse em uma só função, mas não consegui, essa foi minha melhor solução.