/* ===== OBTER ELEMENTOS ===== */
// ELEMENTOS A
const inputCidadeA = document.querySelector('.unidadeA__cidade')
const inputCodigoA = document.querySelector('.unidadeA__codigo')
const inputAnoA = document.querySelector('.unidadeA__ano')
const inputCursosA = document.querySelector('.unidadeA__cursos')


// ELEMENTOS B
const inputCidadeB = document.querySelector('.unidadeB__cidade')
const inputCodigoB = document.querySelector('.unidadeB__codigo')
const inputAnoB = document.querySelector('.unidadeB__ano')
const inputCursosB = document.querySelector('.unidadeB__cursos')


// BOTÃO
const btnNovaConsulta = document.querySelector('botao--reset sistema__reset');

const btnInstanciarA = document.querySelector('unidadeA__instanciar');
const btnInstanciarB = document.querySelector('unidadeB__instanciar');




/* ===== INSTANCIAR ESCOLA A ===== */
const escolaA = new Senai(inputCodigoA, inputCidadeA, inputAnoA, inputCursosA)


/* ===== INSTANCIAR ESCOLA B ===== */
const escolaB = new Senai(inputCodigoB, inputCidadeB, inputAnoB, inputCursosB)

/* 🚨NÃO ALTERAR A CLASSE 🚨 */

class Senai {
  constructor(codigo, cidade, anoConstrucao, qtdeCursos) {
    this.codigo = codigo;
    this.cidade = cidade;
    this.anoConstrucao = anoConstrucao;
    this.qtdeCursos = qtdeCursos;

    this.idade = new Date().getFullYear() - anoConstrucao;
    this.statusFuncionamento = false;
  }

  

  


/* 🚨NÃO ALTERAR A CLASSE 🚨 */



/* SUGESTÃO DE LÓGICA PARA O DESENVOLVIMENTO */


// RELATÓRIO


/* ===== FUNÇÃO DE VALIDAÇÃO ===== */
  validacao(){
    if(isNaN(inputCodigoA, inputCidadeA, inputAnoA, inputCursosA) || isNaN(inputCodigoB, inputCidadeB, inputAnoB, inputCursosB)){
        relatorio.style.display = 'flex'
        relatorio.innerHTML =`

        <p>Preencha todos os campos para criar a escola.</p>

        `;
      
    } else{
        let codigoA = (document.querySelector('.unidadeA__cidade').value);
        let cidadeA = (document.querySelector('.unidadeA__codigo').value);
        let anoA = (document.querySelector('.unidadeA__ano').value);
        let cursoA = (document.querySelector('.unidadeA__cursos').value);
  
        const relatorio = document.querySelector('relatorio__linha--a');
        relatorio.innerHTML 
        
    }


  };


/* ===== ABRIR ESCOLA ===== */
  abrirEscola() {
    this.statusFuncionamento = true;
  };

/* ===== FECHAR ESCOLA ===== */
  fecharEscola() {
    this.statusFuncionamento = false;
  };

/* ===== RELATÓRIO DE COMPARAÇÃO ===== */


/* ===== NOVA CONSULTA ===== */
  novaConsulta(){
    relatorio.style.display = 'none';

    inputCidadeA.value = '';
    inputCodigoA.value = '';
    inputAnoA.value = '';
    inputCursosA.value = '';

    inputCidadeB.value = '';
    inputCodigoB.value = '';
    inputAnoB.value = '';
    inputCursosB.value = '';

  };
};

btnNovaConsulta.addEventListener('click', function(){
  novaConsulta()

});

btnInstanciarA.addEventListener('click', function(){


});




