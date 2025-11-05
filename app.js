var firebaseConfig = {
  apiKey: "AIzaSyBXoytg--KkAcebZfFOGqLjHFCA3dd_2z4",
  authDomain: "fmpproject-98aed.firebaseapp.com",
  projectId: "fmpproject-98aed",
  storageBucket: "fmpproject-98aed.firebasestorage.app",
  messagingSenderId: "753465907745",
  appId: "1:753465907745:web:f2a5bca58bba2f1a1f6160",
  measurementId: "G-6ZN9S0G4Y6"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var db = firebase.database();
const questions = [
  {q:"HTML stands for?", o1:"Hyper Text Markup Language", o2:"High Transfer Markup Language", o3:"Hyper Text Makeup Language", a:"Hyper Text Markup Language"},
  {q:"CSS stands for?", o1:"Creative Style System", o2:"Cascading Style Sheets", o3:"Colorful Style Sheets", a:"Cascading Style Sheets"},
  {q:"Which tag is used for largest heading?", o1:"<h6>", o2:"<h3>", o3:"<h1>", a:"<h1>"},
  {q:"Which tag is used for line break?", o1:"<br>", o2:"<lb>", o3:"<break>", a:"<br>"},
  {q:"In CSS, # is used for?", o1:"class selector", o2:"id selector", o3:"element selector", a:"id selector"}
];

let i=0,score=0,timer=null,min=0,sec=30;

const qEl=document.getElementById("ques"),
o1=document.getElementById("opt1"),
o2=document.getElementById("opt2"),
o3=document.getElementById("opt3"),
nextBtn=document.getElementById("nextBtn"),
progress=document.getElementById("progress"),
timeEl=document.getElementById("time"),
resultEl=document.getElementById("result");

function startQuiz(){
  i=0;score=0;
  loadQ();
  startTimer();
}

function startTimer(){
  clearInterval(timer);
  min=0;sec=30;
  timer=setInterval(()=>{
    timeEl.innerText=`${min}:${sec<10?'0'+sec:sec}`;
    sec--;
    if(sec<0){nextQ();}
  },1000);
}

function loadQ(){
  if(i>=questions.length){showResult();return;}
  const q=questions[i];
  qEl.innerText=q.q;
  o1.innerText=q.o1;
  o2.innerText=q.o2;
  o3.innerText=q.o3;
  nextBtn.disabled=true;
  progress.innerText=`Question ${i+1} of ${questions.length}`;
}

function enableNext(){nextBtn.disabled=false;}

function nextQ(){
  clearInterval(timer);
  const opts=document.getElementsByName("opt");
  let userAns="";
  for(const x of opts){
    if(x.checked){
      const val=x.value;
      userAns=questions[i]["o"+val];
      x.checked=false;
    }
  }
  if(userAns===questions[i].a){score++;}
  i++;
  if(i<questions.length){
    loadQ();
    startTimer();
  }else{
    showResult();
  }
}

function showResult(){
  clearInterval(timer);
  const total=questions.length;
  const percent=((score/total)*100).toFixed(2);
  resultEl.style.display="block";
  resultEl.innerText=`🎀 You scored ${score} out of ${total} (${percent}%)`;
  console.log(`✨ Quiz Finished ✨\nTotal: ${total}\nCorrect: ${score}\nPercentage: ${percent}%`);
  qEl.innerText="Quiz Completed!";
  document.querySelector(".options").style.display="none";
  nextBtn.style.display="none";
  progress.style.display="none";
  timeEl.style.display="none";
}
