// exercicios forEach
let numeros =[1,2,3,4];
console.log("FOR");
for(let i=0; i<numeros.length;i++){
    console.log(numeros[i]);
}

console.log("ForEach anonima");
numeros.forEach(function(n){
    if(n %2===0){
    console.log(n);}
});
console.log("Foreach arrow");
numeros.forEch(n => console.log(n));

//MOSTRE O VALOR NO TERMINAL:
let frutas =("maçã", "banana", "uva", "abacate")
console.log("FOR")


//DADOS DO ARRAY: LET FRUTAS["MAÇã", "BANANA", "UVA", "ABACATE"]