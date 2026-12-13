class Veterinario {
    #nome;
    #crmv;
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

    setCrmv(crmv){
        if (crmv) {
            this.#crmv = crmv;
            return true;
        } else {
            return false;
        }
    }

    getCrmv(){
        return this.#crmv;
    }

    addAnimal(animal){
        const Animal = require('./Animal');
        if (animal instanceof Animal) {
            if (!this.#animais.includes(animal)) {
                this.#animais.push(animal);
                animal.addVeterinario(this);
            }
            return true;
        } else {
            return false;
        }
    }

    getAnimais(){
        return this.#animais;
    }
}

module.exports = Veterinario;