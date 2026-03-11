//Variables globales del  formuladrio  login
const d = document;
userInput = d.getElementById("#usuarioForm");
passInput = d.getElementById("#contraForm");
btnLogin = d.getElementById(".btnLogin");

//Evento al boton formulario
// evento click del boton login
btnLogin.addEventListener("click", () => {
  // alert ("escribio :"+userInput.value);
   let dataForm = getData();
   sendData(dataForm);
});

//fucion para validar formulario 
//obtener datos de formulario
let getData = () => {
   let user;
    if(userInput.value && passInput.value ){ 
      user ={
         usuario: userInput.value,
         contrasena: passInput.value
      }
      userInput.value = "";
      passInput.value = "";
    } else{
      alert("El ususario y al contraseña es obligatoira ");
    }
    console.log(user);
    return user;  
}


//funcion para aceptar datos 
// realizar la preticion del servidor
let sendData = async (data) => {
   let url = "http://localhost/apiCrud/login"
   try {

      let respuesta = await fetch(url, {
   method: "post",
   headers: {
      "Content-Type": "application/json"
   },
   body: JSON.stringify(data)
   });
   if (respuesta.status === 401) {
    alert("credenciales incorrectas");
    return;

   }else {  let userLogin = await respuesta.json();
     // console.log(userLogin);
     alert(`credenciales correctas: ${userLogin.usuario} `);
     localStorage.setItem("userLogin", JSON.stringify(userLogin));
     window.location.href = "../index.html";
   }

 }  catch (error) {
   console.log(error);
 }
};