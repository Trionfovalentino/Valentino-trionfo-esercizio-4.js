function contaCifre(n) {
    

if (n > 9999) {
    return "Numero troppo grande";
}

if (n < 0) {
    console.log("inserisci un numero positivo");
}

if (n < 10) {
    return "1 cifra";
} else if (n < 100){
    return "2 cifre";
} else if (n < 1000){
    return "3 cifre";
} else {
    return "4 cifre";
}
}
console.log(contaCifre(9));
console.log(contaCifre(99));
console.log(contaCifre(12000));
