# Questões Teóricas

## Qual a diferença entre um relacionamento 1:1 e um relacionamento 1:N?
Em um relacionamento 1:1, um objeto está relacionado a apenas um objeto da outra classe. Ex: cada Animal possui apenas um Prontuario e cada Prontuario pertence a apenas um Animal.

Em um relacionamento 1:N, um objeto está relacionado a vários objetos da outra classe. Ex: um Cliente pode possuir vários Animais.

## Em quais situações utilizamos um relacionamento N:N?
Utilizamos um relacionamento N:N quando objetos de duas classes podem se relacionar de forma variada entre si. Ex: um Veterinario pode atender vários Animais e um mesmo Animal pode ser atendido por vários Veterinarios.

## Qual a finalidade do operador instanceof neste exercício?
Verifica se o objeto fornecido é uma instância da classe antes de realizar a associação. Assim, o código impede relacionamentos incorretos, como tentar associar um objeto que não seja um Animal.

## O que são referências cruzadas entre objetos?
Referências cruzadas são associações mantidas nos dois lados do relacionamento. Ex: adicionar um Animal a um Cliente, o Cliente guarda o Animal em seu vetor e o Animal guarda uma referência ao Cliente.

## Qual a vantagem de organizar cada classe em um arquivo separado?
Essa organização separa as responsabilidades e facilita a manutenção do código. Também permite importar cada classe como um módulo específico da aplicação.

## Qual a diferença entre herança e composição?
Na herança, uma classe filha especializa elementos de uma classe pai por meio da palavra-chave extends. Na composição, uma classe mantém objetos de outras classes como atributos e estabelece relações entre eles.

## Em qual relacionamento do exercício foi utilizada a composição?
A composição foi utilizada no relacionamento entre Animal e Prontuario. O Prontuario é exclusivo do Animal e guarda o histórico desse animal.

## Explique como os relacionamentos implementados tornam o sistema mais próximo da realidade.
Os relacionamentos permitem que um Cliente possua vários animais, que cada Animal tenha um Prontuario exclusivo e que cada Animal possa ser atendido por diferentes Veterinarios.