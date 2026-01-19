// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");
const dom_final=document.querySelector("#final");
const dom_emojis=document.querySelector("#emojis");
const dom_emojis0=document.querySelector("#emojis0");
const dom_emojis1=document.querySelector("#emojis1");
const dom_emojis2=document.querySelector("#emojis2");
const dom_emojis3=document.querySelector("#emojis3");
const dom_emojis4=document.querySelector("#emojis4");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display="none";
  
}

function show(element) {
  // TODO
  element.style.display="block";

}

function onStart() {
  // Render the current question
  // Display the quiz view,
  
  hide(dom_start);
  show(dom_quiz);
  // show(dom_score);
  
renderQuestion(runningQuestionIndex);


}

function renderQuestion(questionIndex) {
  // Render the current question on the quiz view
  dom_question.textContent=questions[questionIndex].title;
  dom_choiceA.textContent=questions[questionIndex].choiceA;
  dom_choiceB.textContent=questions[questionIndex].choiceB;
  dom_choiceC.textContent=questions[questionIndex].choiceC;
  dom_choiceD.textContent=questions[questionIndex].choiceD;
}

function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view
  
  if(runningQuestionIndex<questions.length){
    let rigth_ans =questions[runningQuestionIndex];
    if (answer==rigth_ans.correct){
      score+=(100/questions.length);

    }
    dom_score.textContent=score;
    runningQuestionIndex++;
    if (runningQuestionIndex < questions.length) {
      renderQuestion(runningQuestionIndex);
    } else {
      // hide(dom_quiz);
      renderSCore();
    }

  }
  
}

function renderSCore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent
  // show(dom_score);
  hide(choices);
  hide(question);
  show(dom_score);
  show(dom_emojis);
  dom_final.textContent=score;
  if(score<20){
    show(dom_emojis0);
    hide(dom_emojis1);
    hide(dom_emojis2);
    hide(dom_emojis3);
    hide(dom_emojis4);
    dom_score.textContent="20%";
  }else if((score<=40)&&(score>=20)){
    dom_score.textContent="40%";
    hide(dom_emojis0);
    show(dom_emojis1);
    hide(dom_emojis2);
    hide(dom_emojis3);
    hide(dom_emojis4);
  }else if((score<=60)&&(score>=40)){
    dom_score.textContent="60%";
    hide(dom_emojis0);
    hide(dom_emojis1);
    show(dom_emojis2);
    hide(dom_emojis3);
    hide(dom_emojis4);
  }else if((score<=80)&&(score>=60)){
    dom_score.textContent="80%";
    hide(dom_emojis0);
    hide(dom_emojis1);
    hide(dom_emojis2);
    show(dom_emojis3);
    hide(dom_emojis4);
  }else{
    dom_score.textContent="100%";
    hide(dom_emojis0);
    hide(dom_emojis1);
    hide(dom_emojis2);
    hide(dom_emojis3);
    show(dom_emojis4);
  }
}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
hide(dom_emojis);
