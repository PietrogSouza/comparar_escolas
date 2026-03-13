/* ===== OBTER ELEMENTOS ===== */
const inputCidadeA = document.querySelector('.unidade__input unidadeA__cidade')
const inputCodigoA = document.querySelector('.unidade__input unidadeA__codigo')
const inputAnoA = document.querySelector('.unidade__input unidadeA__ano')
const inputCursosA = document.querySelector('.unidade__input unidadeA__cursos')

const inputCidadeB = document.querySelector('.unidade__input unidadeB__cidade')
const inputCodigoB = document.querySelector('.unidade__input unidadeB__codigo')
const inputAnoB = document.querySelector('.unidade__input unidadeB__ano')
const inputCursosB = document.querySelector('.unidade__input unidadeB__cursos')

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






/* ===== FUNÇÃO DE VALIDAÇÃO ===== */
  validacao(){
    if(isNaN(inputCodigoA, inputCidadeA, inputAnoA, inputCursosA) || isNaN(inputCodigoB, inputCidadeB, inputAnoB, inputCursosB)){
        relatorio.style.display = 'flex'
        relatorio.innerHTML =`

        <p>Preencha todos os campos para criar a escola.</p>

        `;
      
    };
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
}

