function multiplier() {
    let a = document.getElementById("nombre1").value;
    let b = document.getElementById("nombre2").value;

    let resultat = a * b;

    document.getElementById("resultat").textContent =
        "Le résultat est : " + resultat;
}