const Pessoa = require('./Pessoa');

class PF extends Pessoa {

    #cpf;

    setCPF(cpf){
        if (cpf && cpf.length === 14) {
            this.#cpf = cpf;
            return true;
        }
        return false;
    }

    getCPF(){
        return this.#cpf;
    }
}

module.exports = PF;
