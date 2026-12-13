const PJ = require('./PJ');

class MEI extends PJ {

    #ramoAtividade;

    setRamoAtividade(ramoAtividade){
        if (ramoAtividade && ramoAtividade.length >= 3) {
            this.#ramoAtividade = ramoAtividade;
            return true;
        }
        return false;
    }

    getRamoAtividade(){
        return this.#ramoAtividade;
    }

    setEmail(email){
        if (email && email.includes("@") && email.endsWith(".com.br")) {
            return super.setEmail(email, ".com.br");
        }
        return false;
    }
}

module.exports = MEI;
