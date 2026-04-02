// Exemplo 1 
let simbolo1 = Symbol("id");
let simbolo2 = Symbol("id");
console.log(simbolo1 === simbolo2); //false

//Exemplo2 

let id = Symbol("id");

let usuario = {
    nome:"carlos",
    [id]: 12345
};
