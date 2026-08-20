var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

const usuariosValidos = {
    "admin": "admin123",
    "joao" : "senha123",
    "maria" : "maria2024"

};
var loginForm = document.querySelector('#id01 form');
loginForm.addEventListener('submit', function(event))

