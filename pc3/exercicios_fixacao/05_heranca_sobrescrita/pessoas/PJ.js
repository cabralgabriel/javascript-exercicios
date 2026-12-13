const Pessoa = require('./Pessoa');

class PJ extends Pessoa {

    #cnpj;

    setCNPJ(cnpj){
        if (cnpj && cnpj.length >= 18) {
            this.#cnpj = cnpj;
            return true;
        }
        return false;
    }

    getCNPJ(){
        return this.#cnpj;
    }

    setEmail(email, dominio = ".com"){
        if (email && email.includes("@")) {
            if (email.endsWith(dominio)) {
                return super.setEmail(email);
            }
        }
        return false;
    }
}

module.exports = PJ;
