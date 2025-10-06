
var random = parseInt(Math.random() * 100) + 1;
let sayac = 1

function sorgula() {
    let sayi = document.forms["checkform"]["number"].value;
    if(sayi == random )
        {  if(sayac < 7){alert("Buldunuz " + sayac + ". denemede. Tebrikler")}
            else {alert("Buldunuz " + sayac + ". denemde. Maşallah")}
         return true;
        }
    else{
     if(sayi<random)
        {
        document.getElementById("bodycolor").classList.remove("maincolor" , "upcolor" , "downcolor");
        document.getElementById("bodycolor").classList.add("upcolor");
        sayac++;
        document.forms["checkform"]["number"].value= " "
     }
     else{
        document.getElementById("bodycolor").classList.remove("maincolor" , "upcolor" , "downcolor");
        document.getElementById("bodycolor").classList.add("downcolor");
        sayac++;
        document.forms["checkform"]["number"].value= " "
     }
     setTimeout(function () {sifirlaRenkler();} , 500);
    }
    return false;
}

function sifirlaRenkler() {
    let bodyColor = document.getElementById("bodycolor");
    bodyColor.classList.remove("upcolor", "downcolor");
    bodyColor.classList.add("maincolor");
}
