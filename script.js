const contactContainer = document.querySelector(".contact-container")


const box1 = document.createElement("div");
box1.textContent = "LOCATION : 17th Avenue Moffet on Main lifestyle center";

const box2= document.createElement("div"); 
box2.textContent = "PHONE NUMBER : 0662214128";

const box3 = document.createElement("div");
box3.textContent = "POSTAL CODE : 6070";

const box4 = document.createElement("div");
box4.textContent = "TRADING HOURS : Monday to Friday 08:30 Saterdays 08:30 to 17:00 Sundays 08:30 to 15:00";

const boxes = [box1, box2, box3, box4];

boxes.forEach((box) => {
    box.style.width = "200px";
    box.style.height = "auto";
    box.style.color = "blue";
    box.style.backgroundColor = "black"
    box.style.padding = "20px";
    box.style.marginBottom = "15px"
    box.style.marginTop = "20px";
    box.style.borderRadius = "10px";
    box.style.boxShadow = "0px 0px 15px 2px rgba(0, 229, 255, 0.9)";
    box.style.border = "2px solid blue"
});

contactContainer.append(...boxes);









