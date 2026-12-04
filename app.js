
let felhasznalok = JSON.parse(localStorage.getItem("felhasznalok")) || [
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0
    },
    {
        nev: "vendeg",
        email: "vendeg@vendeg.hu",
        nyeresSzam: 0
    }
];

let jatekosPontok = 0;
let gepPontok = 0;
let jatekosNev = "Játékos";
let aktualisFelhasznalo = null;

let csakbetu = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]+$/;



// function regisztracio() {

//     let x = document.getElementById("nev").value.trim();
//     let y = document.getElementById("email").value.trim();

//     let emailX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (x.length < 8 || x.length > 20 || !csakbetu.test(x)) {
//         document.getElementById("uzenet").innerHTML =
//             "A név 8-20 karakter legyen és csak betűket tartalmazzon!";
//         return;
//     }

//     if (!emailX.test(y)) {
//         document.getElementById("uzenet").innerHTML =
//             "Hibás email cím!";
//         return;
//     }

//     let letezik = felhasznalok.find(function(felhasznalo) {
//         return felhasznalo.nev.toLowerCase() === x.toLowerCase() ||
//                felhasznalo.email.toLowerCase() === y.toLowerCase();
//     });

//     if (letezik) {
//         document.getElementById("uzenet").innerHTML =
//             "Ez a név vagy email már foglalt!";
//         return;
//     }

//     felhasznalok.push({
//         nev: x,
//         email: y,
//         nyeresSzam: 0
//     });


//     localStorage.setItem("felhasznalok", JSON.stringify(felhasznalok));

//     document.getElementById("uzenet").innerHTML =
//         "Sikeres regisztráció! Most már bejelentkezhetsz.";

//     document.getElementById("nev").value = "";
//     document.getElementById("email").value = "";

//     console.log(felhasznalok);
// }
function regisztracio() {

    try {

        let x = document.getElementById("nev").value.trim();
        let y = document.getElementById("email").value.trim();

        let emailX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (x.length < 8 || x.length > 20) {
            throw new Error("A név 8-20 karakter legyen!");
        }

        if (!csakbetu.test(x)) {
            throw new Error("A név csak betűket tartalmazhat!");
        }

        if (!emailX.test(y)) {
            throw new Error("Hibás email cím!");
        }

        let letezik = felhasznalok.find(function(felhasznalo) {
            return felhasznalo.nev.toLowerCase() === x.toLowerCase() ||
                   felhasznalo.email.toLowerCase() === y.toLowerCase();
        });

        if (letezik) {
            throw new Error("Ez a név vagy email már foglalt!");
        }

        felhasznalok.push({
            nev: x,
            email: y,
            nyeresSzam: 0
        });

        localStorage.setItem("felhasznalok", JSON.stringify(felhasznalok));

        document.getElementById("uzenet").innerHTML =
            "Sikeres regisztráció! Most már bejelentkezhetsz.";

        document.getElementById("nev").value = "";
        document.getElementById("email").value = "";

    }
    catch (hiba) {

        document.getElementById("uzenet").innerHTML = hiba.message;

    }
}

function vendeg()
{
        aktualisFelhasznalo.nev = "vendeg";
        aktualisFelhasznalo.email = "vendeg@vendeg.hu"
        jatekosNev = "Vendég";

        document.getElementById("valassz").innerHTML =
            "Válassz " + jatekosNev + "!";

        document.getElementById("felhPont").innerHTML =
            jatekosNev + " pontja";

        document.getElementById("osszesNyeres").innerHTML =
            aktualisFelhasznalo.nyeresSzam;

        document.getElementById("tuntesd").style.display = "none";
        document.getElementById("mutasd").style.display = "block";

        document.getElementById("vissza").style.display = "block";

        document.getElementById("uzenet").innerHTML = "";

        jatekosPontok = 0;
        gepPontok = 0;

        document.getElementById("tePont").innerHTML = 0;
        document.getElementById("gepPont").innerHTML = 0;

        document.getElementById("h2").innerHTML = "";
        document.getElementById("eredmeny").innerHTML = "Eredmény:";

        document.getElementById("ujra").style.display = "none";

        document.getElementById("belepNev").value = "";
        document.getElementById("belepEmail").value = "";

}

// function belepes() {

//     let x = document.getElementById("belepNev").value.trim();
//     let y = document.getElementById("belepEmail").value.trim();

//     let felhasznalo = felhasznalok.find(function(adat) {
//         return adat.nev.toLowerCase() === x.toLowerCase() &&
//                adat.email.toLowerCase() === y.toLowerCase();
//     });

//     if (felhasznalo) {

//         aktualisFelhasznalo = felhasznalo;
//         jatekosNev = felhasznalo.nev;

//         document.getElementById("valassz").innerHTML =
//             "Válassz " + jatekosNev + "!";

//         document.getElementById("felhPont").innerHTML =
//             jatekosNev + " pontja";

//         document.getElementById("osszesNyeres").innerHTML =
//             aktualisFelhasznalo.nyeresSzam;

//         document.getElementById("tuntesd").style.display = "none";
//         document.getElementById("mutasd").style.display = "block";

//         document.getElementById("vissza").style.display = "block";

//         document.getElementById("uzenet").innerHTML = "";

//         jatekosPontok = 0;
//         gepPontok = 0;

//         document.getElementById("tePont").innerHTML = 0;
//         document.getElementById("gepPont").innerHTML = 0;

//         document.getElementById("h2").innerHTML = "";
//         document.getElementById("eredmeny").innerHTML = "Eredmény:";

//         document.getElementById("ujra").style.display = "none";

//         document.getElementById("belepNev").value = "";
//         document.getElementById("belepEmail").value = "";

//     }
//     else {
//         document.getElementById("uzenet").innerHTML =
//             "Hibás név vagy email! Regisztrálj vagy próbáld újra!";
//     }
// }
function belepes() {

    try {

        let x = document.getElementById("belepNev").value.trim();
        let y = document.getElementById("belepEmail").value.trim();

        let felhasznalo = felhasznalok.find(function(adat) {
            return adat.nev.toLowerCase() === x.toLowerCase() &&
                   adat.email.toLowerCase() === y.toLowerCase();
        });

        if (!felhasznalo) {
            throw new Error("Hibás név vagy email! Regisztrálj vagy próbáld újra!");
        }

        aktualisFelhasznalo = felhasznalo;
        jatekosNev = felhasznalo.nev;

        document.getElementById("valassz").innerHTML =
            "Válassz " + jatekosNev + "!";

        document.getElementById("felhPont").innerHTML =
            jatekosNev + " pontja";

        if (aktualisFelhasznalo.nev=="vendeg")
        {
            document.getElementById("osszesNyeres").innerHTML = style.display = "none";
        }
        else{
            document.getElementById("osszesNyeres").innerHTML = style.display = "block";
        }
        document.getElementById("osszesNyeres").innerHTML =
            aktualisFelhasznalo.nyeresSzam;

        document.getElementById("tuntesd").style.display = "none";
        document.getElementById("mutasd").style.display = "block";

        document.getElementById("vissza").style.display = "block";

        document.getElementById("uzenet").innerHTML = "";

        jatekosPontok = 0;
        gepPontok = 0;

        document.getElementById("tePont").innerHTML = 0;
        document.getElementById("gepPont").innerHTML = 0;

        document.getElementById("h2").innerHTML = "";
        document.getElementById("eredmeny").innerHTML = "Eredmény:";

        document.getElementById("ujra").style.display = "none";

        document.getElementById("belepNev").value = "";
        document.getElementById("belepEmail").value = "";

    }
    catch (hiba) {

        document.getElementById("uzenet").innerHTML = hiba.message;

    }
}



function jatszas(elem) {

    document.getElementById('ko').style.border = "white solid 0px";
    document.getElementById('papir').style.border = "white solid 0px";
    document.getElementById('ollo').style.border = "white solid 0px";

    document.getElementById(elem).style.border = "red solid 3px";

    let rnd = Math.floor(Math.random() * 3);

    let valasztasok = ["ko", "papir", "ollo"];
    let gepValasztas = valasztasok[rnd];

    const gepValasztasKep = document.getElementById("gepValasztasKep");

    gepValasztasKep.src = `./img/${gepValasztas}.png`;

    let eredmeny;

    if (elem == "ko") {

        if (gepValasztas == "ko") {
            eredmeny = "Döntetlen";
        }
        else if (gepValasztas == "papir") {
            eredmeny = "Gép nyert";
        }
        else {
            eredmeny = jatekosNev + " nyert";
        }
    }

    else if (elem == "papir") {

        if (gepValasztas == "papir") {
            eredmeny = "Döntetlen";
        }
        else if (gepValasztas == "ollo") {
            eredmeny = "Gép nyert";
        }
        else {
            eredmeny = jatekosNev + " nyert";
        }
    }

    else if (elem == "ollo") {

        if (gepValasztas == "ollo") {
            eredmeny = "Döntetlen";
        }
        else if (gepValasztas == "ko") {
            eredmeny = "Gép nyert";
        }
        else {
            eredmeny = jatekosNev + " nyert";
        }
    }

    if (eredmeny == jatekosNev + " nyert") {
        jatekosPontok++;
    }

    else if (eredmeny == "Gép nyert") {
        gepPontok++;
    }

    document.getElementById("eredmeny").innerHTML =
        "Eredmény: " + eredmeny;

    document.getElementById("tePont").innerHTML = jatekosPontok;
    document.getElementById("gepPont").innerHTML = gepPontok;



    if (jatekosPontok >= 10) {

        aktualisFelhasznalo.nyeresSzam++;

        localStorage.setItem("felhasznalok", JSON.stringify(felhasznalok));

        document.getElementById("osszesNyeres").innerHTML =
            aktualisFelhasznalo.nyeresSzam;

        document.getElementById("mutasd").style.display = "none";

        document.getElementById("h2").innerHTML =
            "A játéknak vége, " + jatekosNev + " nyert!";

        document.getElementById("ujra").style.display = "block";
    }


    else if (gepPontok >= 10) {

        document.getElementById("mutasd").style.display = "none";

        document.getElementById("h2").innerHTML =
            "A játéknak vége, a gép nyert!";

        document.getElementById("ujra").style.display = "block";
    }

}



function ujra() {

    document.getElementById("mutasd").style.display = "block";

    document.getElementById("h2").innerHTML = "";

    document.getElementById("h1").innerHTML = "Kő - papír - olló";

    document.getElementById("ujra").style.display = "none";

    jatekosPontok = 0;
    gepPontok = 0;

    document.getElementById("tePont").innerHTML = 0;
    document.getElementById("gepPont").innerHTML = 0;

    document.getElementById("eredmeny").innerHTML = "Eredmény:";
}




function vissza() {

    document.getElementById("mutasd").style.display = "none";

    document.getElementById("tuntesd").style.display = "block";

    document.getElementById("vissza").style.display = "none";

    document.getElementById("ujra").style.display = "none";

    document.getElementById("h2").innerHTML = "";

    document.getElementById("h1").innerHTML = "Kő - papír - olló";

    document.getElementById("uzenet").innerHTML = "";

    jatekosPontok = 0;
    gepPontok = 0;

    document.getElementById("tePont").innerHTML = 0;
    document.getElementById("gepPont").innerHTML = 0;

    document.getElementById("ko").style.border = "none";
    document.getElementById("papir").style.border = "none";
    document.getElementById("ollo").style.border = "none";

    aktualisFelhasznalo = null;

    jatekosNev = "Játékos";
}