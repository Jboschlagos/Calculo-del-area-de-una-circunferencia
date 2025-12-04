
const d=Number(prompt("ingresa el diametro (cm)"))
const r=d/2 ;
const area=Math.PI*Math.pow(r,2);


console.log("area:", area.toFixed(2), "cm2");
alert("area: " + area.toFixed(2) + " cm2");
document.getElementById("resultado").textContent = "area: " + area.toFixed(2) + " cm2";

