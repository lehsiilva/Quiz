const startQuizButton = document.querySelector("#start-quiz"); // evento

const question1 = document.querySelector("#question-1"); 
const question2 = document.querySelector("#question-2"); 
const question3 = document.querySelector("#question-3"); 
const scoreBoard = document.querySelector(".quiz__score"); 
const score = document.querySelector("#score"); 
const finishQuizButton = document.querySelector("#finalize-quiz")


startQuizButton.addEventListener("click", () => { // ouvir o evento caso aconteça aliguma coisa
   console.log("Quiz iniciado");

   startQuizButton.classList.add("quiz__start--hidden"); //esconde o botao de iniciar o quiz
   
   question1.classList.remove("quiz__question--hidden"); // mostra a primeira pergunta
});

let totalScore = 0;


question1.addEventListener('submit', (event) => {
    event.preventDefault() //parar o comportamento padrao do navegador de recarregar
    console.log("Questao 1 enviada")

    const isCorrect = event.submitter.hasAttribute('data-correct');
    console.log('Marcou a certa?', isCorrect)
    
    if(isCorrect){ //marcar se a pessoa errou ou acertou 
        event.submitter.classList.add('quiz__answer--correct')
        totalScore+=10
    } else{
        event.submitter.classList.add('quiz__answer--wrong')
    }

    question1.querySelectorAll('.quiz__answer').forEach(answer => { //para cada resposta 
        answer.setAttribute('disabled', true) //desabilitar odas as respostas possiveis para essa pergunta
    })

    question2.classList.remove("quiz__question--hidden")
    
});

question2.addEventListener('submit', (event) => {
    event.preventDefault() //parar o comportamento padrao do navegador
    console.log("Questao 2 enviada")

    const isCorrect = event.submitter.hasAttribute('data-correct');
    console.log('Marcou a certa?', isCorrect)

    if(isCorrect){ //marcar se a pessoa errou ou acertou 
        event.submitter.classList.add('quiz__answer--correct')
        totalScore+=10
    } else{
        event.submitter.classList.add('quiz__answer--wrong')
    }

    question2.querySelectorAll('.quiz__answer').forEach(answer => { //para cada resposta 
        answer.setAttribute('disabled', true) //desabilitar odas as respostas possiveis para essa pergunta
    })

    question3.classList.remove("quiz__question--hidden")
    
});

question3.addEventListener('submit', (event) => {
    event.preventDefault() //parar o comportamento padrao do navegador
    console.log("Questao 3 enviada")

    const isCorrect = event.submitter.hasAttribute('data-correct');
    console.log('Marcou a certa?', isCorrect)

    if(isCorrect){ //marcar se a pessoa errou ou acertou 
        event.submitter.classList.add('quiz__answer--correct')
        totalScore+=10
    } else{
        event.submitter.classList.add('quiz__answer--wrong')
    }

    question3.querySelectorAll('.quiz__answer').forEach(answer => { //para cada resposta 
        answer.setAttribute('disabled', true) //desabilitar odas as respostas possiveis para essa pergunta
    })

    score.textContent = totalScore;

    scoreBoard.classList.remove('quiz__score--hidden')

    finishQuizButton.classList.remove("quiz__start--hidden");
    
});

finishQuizButton.addEventListener('click', () =>{
    window.location.reload(); // recarregar a pagina
})