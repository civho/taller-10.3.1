const BOTON = document.getElementById("agregar");
let myArr = [];
let arrJson = "";

BOTON.addEventListener("click", () => {
  myArr.push(document.getElementById("item").value);
  
  arrJson = JSON.stringify(myArr);
  localStorage.setItem("arrJson", arrJson);
  
  agregar();
});


const agregar = () => {
  let xd = localStorage.getItem("arrJson");
  let xd1 = JSON.parse(xd);
  console.log(xd1);
 document.getElementById("contenedor").innerHTML = "";
  for(i = 0; i < xd1.length; i ++){
   
  document.getElementById("contenedor").innerHTML += "<li class = 'list-group-item'>" + xd1[i] + "</li>";
  }

};

document.getElementById("limpiar").addEventListener("click",() => {
    console.log('xd')
  localStorage.removeItem("arrJson"); 
  document.getElementById("contenedor").innerHTML = "";
    myArr = []
})

