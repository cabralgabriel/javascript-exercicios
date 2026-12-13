const Pessoa = require('./pessoas/Pessoa');
const PF = require('./pessoas/PF');
const PJ = require('./pessoas/PJ');
const MEI = require('./pessoas/MEI');

const pessoa = new Pessoa();
console.log("Pessoa válida:", pessoa.setNome("João Silva"));
console.log("E-mail da pessoa:", pessoa.setEmail("joao@email.com"));

const pf = new PF();
console.log("Pessoa Física válida:", pf.setNome("Maria Souza"));
console.log("E-mail da Pessoa Física:", pf.setEmail("maria@email.com"));
console.log("CPF válido:", pf.setCPF("123.456.789-00"));

const pj = new PJ();
console.log("Pessoa Jurídica válida:", pj.setNome("Empresa Exemplo"));
console.log("E-mail da Pessoa Jurídica:", pj.setEmail("contato@empresa.com"));
console.log("CNPJ válido:", pj.setCNPJ("12.345.678/0001-90"));

const pjInvalida = new PJ();
console.log("CNPJ inválido:", pjInvalida.setCNPJ("12.345.678"));

const pjEmailInvalido = new PJ();
console.log("E-mail inválido:", pjEmailInvalido.setEmail("empresaemail"));

const mei = new MEI();
console.log("MEI válido:", mei.setNome("MEI Serviços"));
console.log("E-mail do MEI:", mei.setEmail("contato@mei.com.br"));
console.log("CNPJ do MEI:", mei.setCNPJ("12.345.678/0001-90"));
console.log("Ramo de atividade:", mei.setRamoAtividade("Tecnologia"));
