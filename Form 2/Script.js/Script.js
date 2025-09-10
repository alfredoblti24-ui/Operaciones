const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){
    event.preventDefault();
    const datos = new FormData(formulario);
   
    console.log(datos.get("N1"));
    console.log(datos.get("N2"));

    const r = datos.get("N1") * datos.get("N2");

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = r;
})