class heroi {
        constructor(nome, idade, tipo){
                this.nome = nome
                this.idade = idade
                this.tipo = tipo

        }

        atacar(){
                let ataque = "awe"
                

                if(this.tipo === "mago"){
                        ataque = "magia"
                }else if(this.tipo === "guerreiro"){
                        ataque = "espada"
                }else if(this.tipo === "monge"){
                        ataque = "artes marciais"
                }else if(this.tipo === "ninja"){
                        ataque = "shuriken"
                }
                console.log(`o ${this.tipo} atacou usando ${ataque}`)
        }
               
}

 let novoHeroi1 = new heroi("logan", 21, "ninja")
 let novoHeroi2 = new heroi ("Erick", 18, "mago")
 let novoHeroi3 = new heroi ("Felipe", 31, "monge")
 let novoHeroi4 = new heroi ("Arthur", 23, "guerreiro")
 
 novoHeroi1.atacar()
 novoHeroi2.atacar()
 novoHeroi3.atacar()
 novoHeroi4.atacar()