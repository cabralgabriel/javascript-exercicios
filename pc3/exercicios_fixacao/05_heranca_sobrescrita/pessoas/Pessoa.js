class Pessoa {

    #nome;
    #email;

    setNome(nome){
        if (nome && nome.length >= 3) {
            this.#nome = nome;
            return true;
        }
        return false;
    }

    getNome(){
        return this.#nome;
    }

    setEmail(email){
        if (email && email !== '') {
            this.#email = email;
            return true;
        }
        return false;
    }

    getEmail(){
        return this.#email;
    }
}

module.exports = Pessoa;
