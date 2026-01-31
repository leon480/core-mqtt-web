const socket = io();

const tempEl = document.getElementById("temp");

socket.on("temperatureUpdate", temp => {
    tempEl.textContent = temp;
});