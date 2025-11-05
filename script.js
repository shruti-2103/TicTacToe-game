console.log("Wekcome to Tic Tac Toe");

let music = new Audio("music.mp3");
let audioTrun = new Audio("ting.mp3");
let gameover = new Audio("gameover.mp3");
let trun = "X";
let isgameover = false;

//Function to change the turn
const changeTurn = ()=>{
    return trun === "X"?"O": "X";
};

// Funtion to heck for a win
const checKWin = () =>{
    let boxtext = document.getElementsByClassName('boxtext');
    let wins = [
       [0, 1, 2, 5, 5, 0],
        [3, 4, 5, 5, 15, 0],
        [6, 7, 8, 5, 25, 0],
        [0, 3, 6, -5, 15, 90],
        [1, 4, 7, 5, 15, 90],
        [2, 5, 8, 15, 15, 90],
        [0, 4, 8, 5, 15, 45],
        [2, 4, 6, 5, 15, 135],
    ]
    wins.forEach(e =>{
        if((boxtext[e[0]].innerText === boxtext[e[1]].innerText) && (boxtext[e[2]].innerText === boxtext[e[1]].innerText) && (boxtext[e[0]].innerText !== "") ){
            document.querySelector('.Info').innerText = boxtext[e[0]].innerText + " won"
            isgameover = true
            document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "200px"
            document.querySelector('.line').style.width = "20vw"
            document.querySelector('.line').style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`
        
            if (gameover) {
                 music.play()
            } 
        }
    })
    

}

//Game Logic
  let boxes = document.getElementsByClassName("box");
  Array.from(boxes).forEach(element =>{
    let boxtext = element.querySelector('.boxtext');
    element.addEventListener('click', ()=>{
        if(boxtext.innerText === ''){
            boxtext.innerText = trun;
            trun = changeTurn();
            audioTrun.play();
            checKWin();
            if(!isgameover){
            document.getElementsByClassName("Info")[0].innerText = "Turn for" + trun;
            }
        }
    });
  });

  //Add onclick listener  to rest button
  reset.addEventListener('click', ()=>{
        let boxtexts = document.querySelectorAll('.boxtext');
        Array.from(boxtexts).forEach(element =>{
            element.innerText = ""
        });
        trun ="X"
        isgameover = false
        document.querySelector('.line').style.width = "0vw"
        document.getElementsByClassName("Info")[0].innerText = "Turn for" + trun;
        document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "0px"
            if (reset) {
                 music.pause()
            }             
    })