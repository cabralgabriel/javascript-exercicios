const Cliente = require('./objetos/Cliente');
const Animal = require('./objetos/Animal');
const Prontuario = require('./objetos/Prontuario');
const Veterinario = require('./objetos/Veterinario');

const cliente = new Cliente();
cliente.setNome('João Silva');
cliente.setTelefone('(61) 99999-8888');

const animal1 = new Animal();
animal1.setNome('Rex');
animal1.setEspecie('Cachorro');

const animal2 = new Animal();
animal2.setNome('Luna');
animal2.setEspecie('Gato');

const prontuario1 = new Prontuario();
prontuario1.setNumero('PRONT-001');
prontuario1.setObservacoes('Vacinação em dia, apresentar vermífugo.');

const prontuario2 = new Prontuario();
prontuario2.setNumero('PRONT-002');
prontuario2.setObservacoes('Castração realizada com sucesso.');

const vet1 = new Veterinario();
vet1.setNome('Dra. Ana Costa');
vet1.setCrmv('CRMV-DF 1234');

const vet2 = new Veterinario();
vet2.setNome('Dr. Carlos Souza');
vet2.setCrmv('CRMV-DF 5678');

// estabelecer os relacionamentos
cliente.addAnimal(animal1);
cliente.addAnimal(animal2);

animal1.setProntuario(prontuario1);
animal2.setProntuario(prontuario2);

vet1.addAnimal(animal1);
vet1.addAnimal(animal2);
vet2.addAnimal(animal1);

console.log("=== INFORMAÇÕES DO CLIENTE ===");
console.log("Cliente:", cliente.getNome());
console.log("Telefone:", cliente.getTelefone());

console.log("\n=== ANIMAIS DO CLIENTE ===");
cliente.getAnimais().forEach(animal => {
    console.log("-", animal.getNome(), "(" + animal.getEspecie() + ")");
});

console.log("\n=== PRONTUÁRIOS E VETERINÁRIOS POR ANIMAL ===");
[animal1, animal2].forEach(animal => {
    console.log("\nAnimal:", animal.getNome(), "(" + animal.getEspecie() + ")");
    console.log("  Prontuário:", animal.getProntuario().getNumero(), "- Observações:", animal.getProntuario().getObservacoes());
    console.log("  Veterinários:", animal.getVeterinarios().map(v => v.getNome()).join(", "));
});

console.log("\n=== REFERÊNCIAS CRUZADAS ===");
console.log("Dono do Rex (via Animal.getCliente()):", animal1.getCliente().getNome());
console.log("Animal do Prontuário 1 (via Prontuario.getAnimal()):", prontuario1.getAnimal().getNome());
console.log("Animais atendidos por " + vet1.getNome() + " (via Veterinario.getAnimais()):", vet1.getAnimais().map(a => a.getNome()).join(", "));

console.log("\n=== TESTANDO MÉTODOS DO DESAFIO ===");
cliente.listarAnimais();
console.log("");
animal1.listarVeterinarios();
animal2.listarVeterinarios();
