const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");

btnSim.addEventListener("click", aceitar);
btnNao.addEventListener("mouseover," desviar);
btnNao.addEventListener("click," desviar);

function aceitar() {
    alert("Voce aceitou namorar comigo! :");
    location.href = "https://youtu.be/BkpqU3gdjlw?si=ckp_hq4YDAMX5Up9"
}

function desviar () {
    btnNao.style.position = "absolute"
    btnNao.style.bottom = geraPosicao(10, 90)
    btnNao.style.left = geraposicao(10, 90)

    console.log("opa, desviei ...");
}