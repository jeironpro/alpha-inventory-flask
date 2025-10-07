// MODAL EDITAR ENCARGADOS DE COMPRAS
let modalENCCE = document.getElementById('miModalENCCE');
let flexENCCE = document.getElementById('flexENCCE');
let abrirENCCE = document.getElementById('abrirENCCE');
let cerrarENCCE = document.getElementById('closeENCCE');

abrirENCCE.addEventListener('click', function(){
    modalENCCE.style.display = 'block';
});

cerrarENCCE.addEventListener('click', function(){
    modalENCCE.style.display = 'none';
});

window.addEventListener('click', function(e){
    console.log(e.target);
    if(e.target == flexENCCE){
        modalENCCE.style.display = 'block';
    }
});