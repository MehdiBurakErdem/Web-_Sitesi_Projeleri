var i = 0
var toplam = 0
function hesapla() {  
    let vize1 = parseFloat(document.forms["myform"]["viz1"].value);
    let vize2 = parseFloat(document.forms["myform"]["viz2"].value);
    let final = parseFloat(document.forms["myform"]["final"].value);
    
    if(vize1 <= 100 && vize2 <= 100 && final <= 100 && vize1>=0 && vize2>=0 && final>=0 ){
        let ortalama = ((vize1 + vize2)*0.2 + (final*0.6)).toFixed(1);
        document.getElementById("output").innerHTML = "Ortalamanız: " + ortalama ;
        kayit(ortalama)
    }
    else {
        alert("Lütfen yüzlük sisteme göre not giriniz");
        document.forms["myform"]["viz1"].value = ""
        document.forms["myform"]["viz2"].value = "" 
        document.forms["myform"]["final"].value = ""
    }
    return toplam , false
}
function kayit(a) {
    if(i==14){
        document.getElementById("output").innerHTML = " Ders mi kaldı ?"
    }
    else{
    var listItems = document.getElementById("kayit").getElementsByTagName('li')
    var ders = document.forms["myform"]["Ders"].value;
    listItems[i].style.display = "block";
    listItems[i].innerHTML= ders;
    ++i;
    listItems[i].style.display = "block";
    listItems[i].innerHTML= a;
    ++i;
    toplam = parseFloat(toplam) + parseFloat(a) 
    if(i==2){
        document.getElementById("hr").style.display = "block"
        listItems[14].style.display = "block";
        listItems[15].style.display = "block";
        listItems[15].innerHTML= a ;
    }

    var ort = toplam/(i/2)
    listItems[15].innerHTML= ort.toFixed(1) ;

    return toplam
}
}
