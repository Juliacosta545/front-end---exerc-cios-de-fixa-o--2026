let id = Symbol("id");

let usuario = {
    nome: "julia",
    idade : 17,
    [id]: 12345
};
console.log("Nome do usuario é:", usuario.nome); // Julia 
console.log("ID do usuario é :", usuario[id]); // 12345
console.log("O usuario tem :", usuario.idade); // 17
console.log("O tipo de dado de id é:", typeof id); // symbol  
