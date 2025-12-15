let gerarFrase = document.querySelector('.gerador-de-frase');
let fraseGerada = document.querySelector('.frase-gerada');  

// array com as frases motivacionais feitas para programadores
const frases = [
  "Comece pequeno, sonhe grande.",
  "Um passo por dia já é progresso.",
  "Errar faz parte do caminho.",
  "Nunca pare de aprender.",
  "A prática cria a evolução.",
  "Hoje melhor que ontem.",
  "Código também é persistência.",
  "Você está no caminho certo.",
  "Disciplina vence motivação.",
  "Aprender leva tempo.",
  "Todo projeto ensina algo.",
  "O esforço sempre retorna.",
  "Foque no progresso.",
  "Constância gera resultados.",
  "Programar é resolver problemas.",
  "Cada erro é aprendizado.",
  "Não desista no primeiro bug.",
  "Evoluir é continuar.",
  "Pequenos avanços importam.",
  "Seu futuro agradece.",
  "Continue mesmo cansado.",
  "Aprender é um processo.",
  "Todo começo é difícil.",
  "Persistência traz resultado.",
  "Passo a passo funciona.",
  "Hoje você tentou.",
  "A evolução é diária.",
  "Não pare agora.",
  "Você está aprendendo.",
  "Programar é prática.",
  "Resultados vêm com tempo.",
  "Confie no processo.",
  "Mais foco, menos pressa.",
  "Cada linha conta.",
  "Errar acelera o aprendizado.",
  "Você consegue melhorar.",
  "O esforço vale a pena.",
  "Nunca é perda de tempo.",
  "Aprenda fazendo.",
  "Desafios constroem habilidade.",
  "Código é construção.",
  "Treino gera confiança.",
  "Continue escrevendo código.",
  "Um bug por vez.",
  "Evolução não é corrida.",
  "Seja constante.",
  "Todo dia conta.",
  "Aprender dói, mas passa.",
  "Nada substitui prática.",
  "Programar é insistir.",
  "O começo não define o fim.",
  "Persistir é crescer.",
  "Melhore 1% hoje.",
  "Você está evoluindo.",
  "Cada erro ensina.",
  "Paciência gera progresso.",
  "Continue tentando.",
  "Foco no agora.",
  "Código também é disciplina.",
  "O aprendizado é acumulativo.",
  "Avance no seu ritmo.",
  "Constância supera talento.",
  "Tudo começa tentando.",
  "Você não está atrasado.",
  "A prática compensa.",
  "Escrever código é criar.",
  "Todo dia um pouco.",
  "Não desanime.",
  "Siga em frente."
];
    // Clica no botão para gerar uma frase aleatória
gerarFrase.addEventListener('click', function(){

    // Gera um número aleatório baseado no tamanho do array de frases
    let fraseAleatoria = Math.floor(Math.random() * frases.length);

    // Exibe a frase gerada na página
    fraseGerada.innerText = frases[fraseAleatoria];
    
})