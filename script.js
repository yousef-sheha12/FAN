const displayHead = document.getElementById('head');

let isOn = false;
let fanspeed = 0;
let temper = 16;

function updateHead(){
    displayHead.textContent=`${temper}c : ${fanspeed} : ${isOn ? 'ON' : 'OFF'}`;
}

function toggle(){
    isOn = !isOn;
  if(!isOn){
    fanspeed = 0;
  }
  updateHead();
}

function speed(){
  if(!isOn){
    alert("please Turn On The Device");
    return;
  }

    fanspeed++;
    if(fanspeed> 5){
        fanspeed = 1;
    }

    updateHead();
    
}

function temperatureUp(){
  if(!isOn){
    alert("please Turn On The Device");
    return;
  }

  temper ++;
  if(temper > 30){
    temper = 16;
  }

  updateHead();
}
function temperatureDown(){
  if(!isOn){
    alert("please Turn On The Device");
    return;
  }

  temper--;
  if(temper < -10){
    temper = 16;
  }

  updateHead();
}
updateHead();
