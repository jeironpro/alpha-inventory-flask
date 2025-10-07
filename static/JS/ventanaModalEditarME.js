// MODAL EDITAR MARCAS
let modalME = document.getElementById('miModalME');
let flexME = document.getElementById('flexME');
let abrirME = document.getElementById('abrirME');
let cerrarME = document.getElementById('closeME');

abrirME.addEventListener('click', function(){
    modalME.style.display = 'block';
});

cerrarME.addEventListener('click', function(){
    modalME.style.display = 'none';
});

window.addEventListener('click', function(e){
    console.log(e.target);
    if(e.target == flexME){
        modalME.style.display = 'block';
    }
});