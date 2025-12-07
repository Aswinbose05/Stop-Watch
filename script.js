let startTime=0;
let elapsedTime=0;
let timerInterval;
let isRunning=false;

const display=document.getElementById("display");
const startStopBtn=document.getElementById("startStop");
const resetBtn=document.getElementById("reset");
const lapBtn=document.getElementById("lap");
const laps=document.getElementById("laps");

function updateTime(){
    const now= Date.now();
    const time=elapsedTime + (now-startTime);
    const date=new Date(time);
    const min=String(date.getUTCMinutes()).padStart(2,"0");
    const sec = String(date.getUTCSeconds()).padStart(2, "0");
    const ms = String(date.getUTCMilliseconds()).padStart(3, "0").slice(0, 2);
    display.textContent = `${min}:${sec}.${ms}`;
}
startStopBtn.addEventListener("click",()=>{
    if(!isRunning){
        startTime =Date.now();
        timerInterval=setInterval(updateTime,10);
        startStopBtn.textContent="Pause";
    }
    else{
        clearInterval(timerInterval);
        elapsedTime+=Date.now()-startTime;
        startStopBtn.textContent="Start";

    }
    isRunning=!isRunning;
});
resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    isRunning = false;
    elapsedTime = 0;
    display.textContent = "00:00:00.00";
    startStopBtn.textContent = "Start";
    laps.innerHTML = "";
  });
  
  lapBtn.addEventListener("click", () => {
    if (!isRunning) return;
    const lapTime = display.textContent;
    const li = document.createElement("li");
    li.textContent = `Lap ${laps.children.length + 1}: ${lapTime}`;
    laps.appendChild(li);
  });
  