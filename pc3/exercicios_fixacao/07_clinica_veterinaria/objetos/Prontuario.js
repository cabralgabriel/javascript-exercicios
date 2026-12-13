class Prontuario {
    #numero;
    #observacoes;
    #animal;

    setNumero(numero){
        if (numero) {
            this.#numero = numero;
            return true;
        } else {
            return false;
        }
    }

    getNumero(){
        return this.#numero;
    }

    setObservacoes(observacoes){
        if (observacoes) {
            this.#observacoes = observacoes;
            return true;
        } else {
            return false;
        }
    }

    getObservacoes(){
        return this.#observacoes;
    }

    setAnimal(animal){
        const Animal = require('./Animal');
        if (animal instanceof Animal) {
            if (this.#animal !== animal) {
                this.#animal = animal;
                animal.setProntuario(this);
            }
            return true;
        } else {
            return false;
        }
    }

    getAnimal(){
        return this.#animal;
    }
}

module.exports = Prontuario;
