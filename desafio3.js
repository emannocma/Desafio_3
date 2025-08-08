class hero{
    constructor(nome, idade, tipo){
           this.nome = nome;
           this.idade = idade;
           this.tipo = tipo;
    }
    atacar(){

        let ataque;
        if (this.tipo==="mago"){
          ataque = "magia"; 
          console.log(`O ${this.tipo} atacou usando ${ataque}`); 
        } 
        else if(this.tipo==="guerreiro"){
            ataque = "espada"; 
            console.log(`O ${this.tipo} atacou usando ${ataque}`); 
        }
        else if(this.tipo==="monge"){
             ataque = "artes maciais";
             console.log(`O ${this.tipo} atacou usando ${ataque}`);  
        }
        else if (this.tipo==="ninja"){
             ataque = "artes maciais"; 
             console.log(`O ${this.tipo} atacou usando ${ataque}`); 
        }else{
            console.log("Tipo não encontrado, tente novamente! ");
        }
    }
  }
let heroes_1 = new hero( "Daniel", 22, "monge");
let heroes_2 = new hero( "Fernado", 38, "mago");
let heroes_3 = new hero( "Patrício", 25, "ninja");
let heroes_4 = new hero( "João", 18, "guerreiro");

     
heroes_1.atacar();
heroes_2.atacar();
heroes_3.atacar();
heroes_4.atacar();

