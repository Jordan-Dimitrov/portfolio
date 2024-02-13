 document.addEventListener("DOMContentLoaded", function() {
   cursorFlash();
   monitorFlash();
   resetBackground();
 });


function resetBackground() {
   document.getElementById('bliss').style.border = 'white 4px solid';
}

function cursorFlash() {
   var isVisible = true;

   setInterval(() => {
      if (isVisible) {
         document.getElementById("projects-console-text").innerHTML = "Microsoft&#10094;R&#10095; Windows DOS<br>&#10094;C&#10095; Copyright Microsoft Corp <br>1990-2001.<br>C:&#92;WINDOWS> run Projects.exe";
         isVisible = false;
      } else {
         document.getElementById("projects-console-text").innerHTML = "Microsoft&#10094;R&#10095; Windows DOS<br>&#10094;C&#10095; Copyright Microsoft Corp <br>1990-2001.<br>C:&#92;WINDOWS> run Projects.exe|";
         isVisible = true;
      }
   }, 500);
}

function monitorFlash() {
   var isVisible = true;

   setInterval(() => {
      if (isVisible) {
         document.getElementById("computer").src = "assets/computerBlankWithText.png";
         isVisible = false;
      } else {
         document.getElementById("computer").src = "assets/computerBlank.png";
         isVisible = true;
      }
   }, 1000);
}

function changeToBliss() {
   document.documentElement.style.backgroundImage = 'url("assets/bliss.jpg")';
   document.getElementById('bliss').style.border = 'white 4px solid';
   document.getElementById('blue-mountain').style.border = '';
   document.getElementById('seascape').style.border = '';
}

function changeToBlueMountain() {
   document.documentElement.style.backgroundImage = 'url("assets/bluemountain.jpg")';
   document.getElementById('bliss').style.border = '';
   document.getElementById('blue-mountain').style.border = 'white 4px solid';
   document.getElementById('seascape').style.border = '';
}

function changeToSeascape() {
   document.documentElement.style.backgroundImage = 'url("assets/seascape.jpg")';
   document.getElementById('bliss').style.border = '';
   document.getElementById('blue-mountain').style.border = '';
   document.getElementById('seascape').style.border = 'white 4px solid';
}

