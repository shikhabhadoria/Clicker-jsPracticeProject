const body = document.querySelector('body');

body.addEventListener('click', (e) => {
    console.log(e.clientX, e.clientY);

    const circleElement = document.createElement("div");
    circleElement.classList.add("circle");
    const text = "piyush";
    circleElement.textContent = text;
    // circleElement.textContent = "Shikha";
    const color = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink'];
    circleElement.style.backgroundColor = color[Math.floor(Math.random()*color.length)];
    circleElement.style.left = `${e.clientX - 50}px`;
    circleElement.style.top = `${e.clientY - 50}px`;
    body.appendChild(circleElement);
});