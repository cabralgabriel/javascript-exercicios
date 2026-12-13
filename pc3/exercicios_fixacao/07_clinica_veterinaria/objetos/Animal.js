class Animal {
    #nome;
    #especie;
    #cliente;
    #prontuario;
    #veterinarios = [];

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

    setEspecie(especie){
        if (especie) {
            this.#especie = especie;
            return true;
        } else {
            return false;
        }
    }

    getEspecie(){
        return this.#especie;
    }

    setCliente(cliente){
        const Cliente = require('./Cliente');
        if (cliente instanceof Cliente) {
            if (this.#cliente !== cliente) {
                this.#cliente = cliente;
                cliente.addAnimal(this);
            }
            return true;
        } else {
            return false;
        }
    }

    getCliente(){
        return this.#cliente;
    }

    setProntuario(prontuario){
        const Prontuario = require('./Prontuario');
        if (prontuario instanceof Prontuario) {
            if (this.#prontuario !== prontuario) {
                this.#prontuario = prontuario;
                prontuario.setAnimal(this);
            }
            return true;
        } else {
            return false;
        }
    }

    getProntuario(){
        return this.#prontuario;
    }

    addVeterinario(veterinario){
        const Veterinario = require('./Veterinario');
        if (veterinario instanceof Veterinario) {
            if (!this.#veterinarios.includes(veterinario)) {
                this.#veterinarios.push(veterinario);
                veterinario.addAnimal(this);
            }
            return true;
        } else {
            return false;
        }
    }

    getVeterinarios(){
        return this.#veterinarios;
    }

    getInformacoes(){
        const clienteNome = this.#cliente ? this.#cliente.getNome() : 'Não informado';
        const prontuarioNum = this.#prontuario ? this.#prontuario.getNumero() : 'Não informado';
        const vetNomes = this.#veterinarios.length > 0
            ? this.#veterinarios.map(v => v.getNome()).join(', ')
            : 'Nenhum';

        return "Nome: " + this.#nome +
            "\nEspécie: " + this.#especie +
            "\nCliente: " + clienteNome +
            "\nProntuário: " + prontuarioNum +
            "\nVeterinários: " + vetNomes;
    }

    listarVeterinarios(){
        console.log("Veterinários do animal " + this.#nome + ":");
        console.log("");
        this.#veterinarios.forEach(vet => {
            console.log("• " + vet.getNome() + " (CRMV: " + vet.getCrmv() + ")");
        });
    }
}

module.exports = Animal;
