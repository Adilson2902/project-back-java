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
