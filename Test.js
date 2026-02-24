const light = document.querySelector(".light");
const grid = document.querySelector("#hex-grid");

let mouseX = 0, mouseY = 0;     
let lightX = 0, lightY = 0;     
const speed = 0.1;              

grid.addEventListener("mousemove", function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    lightX += (mouseX - lightX) * speed;
    lightY += (mouseY - lightY) * speed;

    light.style.left = `${lightX}px`;
    light.style.top = `${lightY}px`;

    requestAnimationFrame(animate); 
}

animate();