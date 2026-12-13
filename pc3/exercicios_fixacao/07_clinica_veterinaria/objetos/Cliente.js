class Cliente {
    #nome;
    #telefone;
    #animais = [];

    setNome(nome){
        if (nome) {
            this.#nome = nome;
            return true;
        } else {
            return false;
        }
    }

    getNome(){
        return this.#nome;
    }

    setTelefone(telefone){
        if (telefone) {
            this.#telefone = telefone;
            return true;
        } else {
            return false;
        }
    }

    getTelefone(){
        return this.#telefone;
    }

    addAnimal(animal){
        const Animal = require('./Animal');
        if (animal instanceof Animal) {
            if (!this.#animais.includes(animal)) {
                this.#animais.push(animal);
                animal.setCliente(this);
            }
            return true;
        } else {
            return false;
        }
    }

    getAnimais(){
        return this.#animais;
    }

    listarAnimais(){
        console.log("Cliente:", this.#nome);
        console.log("");
        console.log("Animais:");
        console.log("");
        this.#animais.forEach(animal => {
            console.log("• " + animal.getNome());
        });
    }
}

module.exports = Cliente;