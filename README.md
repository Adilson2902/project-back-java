# API de cadastro de clientes

**Java · Spring Boot · Maven**

O controlador recebe o cadastro de um cliente e consulta os registros pelo repositório. A aplicação foi preparada para trabalhar com um cliente Angular em localhost na porta 4200.

## Por onde começar

- [src/main/java/com/backcalcme/controller/ClientController.java](./src/main/java/com/backcalcme/controller/ClientController.java)
- [src/main/java/com/backcalcme/dto/ClientDTO.java](./src/main/java/com/backcalcme/dto/ClientDTO.java)
- [src/main/java/com/backcalcme/repository/ClientRepository.java](./src/main/java/com/backcalcme/repository/ClientRepository.java)

## Execução local

```bash
sh mvnw test
sh mvnw spring-boot:run
```

## Como conferir

Confira o banco em `application.properties` antes de iniciar. Em uma base de teste, compare `GET /` antes e depois de enviar um cadastro fictício pelo [formulário Angular](https://github.com/Adilson2902/project-front-angular).

## Triagem de clientes

Teste as entradas do formulário em lote e identifique conflitos de contato antes do envio.

Baixe o repositório e abra [o painel local](clientes/index.html) no navegador. O exemplo já vem preenchido. Use uma lista de objetos JSON com name, email e phone ou uma linha por cliente no formato nome;email;telefone. Use **Fixar referência**, altere os parâmetros e clique em **Analisar** para comparar os indicadores.

Até 500 registros de teste. As duplicidades e o mínimo de dígitos são alertas locais adicionais ao ClientInput. O relatório evita exibir nomes completos e contatos. O cenário salvo contém a entrada original. A análise roda localmente e não altera a aplicação. Use dados fictícios. O CSV respeita a busca e a ordenação. O JSON inclui toda a entrada e os parâmetros.

Para testar o cálculo com Node.js 18 ou superior, execute `node --test clientes/clientes.test.cjs`.
