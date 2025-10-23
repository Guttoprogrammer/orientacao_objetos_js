function Tenis(marca, tipo, tamanho, modelo, genero){
    this.marca = marca;
    this.tipo = tipo;
    this.tamanho = tamanho;
    this.modelo = modelo;
    this.genero = genero;
}

function TenisNike(tipo, tamanho, modelo, genero){
    
    Tenis.call(this, "Nike", tipo, tamanho, modelo, genero)
}

function TenisAdidas(tipo, tamanho, modelo, genero){
    
    Tenis.call(this, "Adidas", tipo, tamanho, modelo, genero)
}

function TenisPuma(tipo, tamanho, modelo, genero){
    
    Tenis.call(this, "Adidas", tipo, tamanho, modelo, genero)
}

const tenis1 = new TenisNike("Casual",40, "Nike Air Max", "Masculino");
const tenis2 = new TenisAdidas("Corrida",38, "Tênis Adidas Grand Court 2.0", "Feminino");
const tenis3 = new TenisPuma("Corrida",39, "X-Ray 2 Square", "Feminino");

console.log(Object.values(tenis1));
console.log(Object.values(tenis2));
console.log(Object.values(tenis3));