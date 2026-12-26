const alarmLight = document.querySelector(".alarm-light");
setInterval(() => {
  if (alarmLight.classList.contains("has-blue-shadow")) alarmLight.classList.replace("has-blue-shadow", "has-red-shadow");
  else alarmLight.classList.replace("has-red-shadow", "has-blue-shadow");
}, 500);

const blueLight = document.querySelector(".alarm-blue-light");
setInterval(() => {
  if (blueLight.classList.contains("alarm-blue-light-off")) blueLight.classList.replace("alarm-blue-light-off", "alarm-blue-light-on");
  else blueLight.classList.replace("alarm-blue-light-on", "alarm-blue-light-off");
}, 500);

const redLight = document.querySelector(".alarm-red-light");
setInterval(() => {
  if (redLight.classList.contains("alarm-red-light-off")) redLight.classList.replace("alarm-red-light-off", "alarm-red-light-on");
  else redLight.classList.replace("alarm-red-light-on", "alarm-red-light-off");
}, 500);
