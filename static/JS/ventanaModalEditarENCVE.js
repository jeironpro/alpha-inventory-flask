// MODAL EDITAR ENCARGADOS DE VENTAS
let modalENCVE = document.getElementById('miModalENCVE');
let flexENCVE = document.getElementById('flexENCVE');
let abrirENCVE = document.getElementById('abrirENCVE');
let cerrarENCVE = document.getElementById('closeENCVE');

abrirENCVE.addEventListener('click', function(){
    modalENCVE.style.display = 'block';
});

cerrarENCVE.addEventListener('click', function(){
    modalENCVE.style.display = 'none';
});

window.addEventListener('click', function(e){
    console.log(e.target);
    if(e.target == flexENCVE){
        modalENCVE.style.display = 'block';
    }
});