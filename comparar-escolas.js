/* ===== OBTER ELEMENTOS ===== */
const inputCidadeA = document.querySelector(".unidade__input unidadeA__cidade")
const inputCodigoA = document.querySelector(".unidade__input unidadeA__codigo")
const inputAnoA = document.querySelector(".unidade__input unidadeA__ano")
const inputCursosA = document.querySelector(".unidade__input unidadeA__cursos")

const inputCidadeB = document.querySelector(".unidade__input unidadeB__cidade")
const inputCodigoB = document.querySelector(".unidade__input unidadeB__codigo")
const inputAnoB = document.querySelector(".unidade__input unidadeB__ano")
const inputCursosB = document.querySelector(".unidade__input unidadeB__cursos")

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


/* ===== INSTANCIAR ESCOLA A ===== */


/* ===== INSTANCIAR ESCOLA B ===== */


/* ===== ABRIR ESCOLA ===== */
  abrirEscola() {
    this.statusFuncionamento = true;
  }

/* ===== FECHAR ESCOLA ===== */
  fecharEscola() {
    this.statusFuncionamento = false;
  }

/* ===== RELATÓRIO DE COMPARAÇÃO ===== */


/* ===== NOVA CONSULTA ===== */
}

