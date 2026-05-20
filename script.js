function converter() {

    var valorAnosLuz = Number(document.getElementById('Kms').value)
    var msg = document.getElementById('msg')

    var conv = 9.461e+12
    var res = valorAnosLuz * conv

    msg.innerHTML = `${valorAnosLuz} anos luz equivalem a ${res} kms`

}