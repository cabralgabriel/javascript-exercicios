# Questões Teóricas

## Qual a diferença entre herança e sobrescrita de métodos?
A herança permite que uma classe filha reutilize atributos e métodos de uma classe pai por meio de `extends`. A sobrescrita substitui o método herdado em uma classe filha, mantendo o mesmo nome.

## Para que serve a palavra-chave `super`?
Permite acessar o construtor ou os métodos da classe pai.

## Qual a vantagem de reutilizar métodos da classe pai?
Evita repetição de código e facilita a manutenção.

## Por que utilizar atributos privados (`#`)?
Os atributos privados impedem o acesso direto aos dados do objeto e exigem o uso dos métodos `set` e `get`, que podem aplicar validações.

## Qual a diferença entre `!=` e `!==`?
O operador `!=` compara valores após tentar convertê-los para tipos compatíveis. O operador `!==` compara tipo e valor sem conversão implícita.

## Qual a função do método `includes()`?
O método `includes()` verifica se uma string contém determinada sequência de caracteres e retorna `true` ou `false`.

## Em que situação a sobrescrita é mais indicada do que criar um método completamente novo?
A sobrescrita é indicada quando uma classe filha precisa manter a finalidade do método herdado, mas com regras adicionais.