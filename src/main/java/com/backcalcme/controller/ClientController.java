package com.backcalcme.controller;

import com.backcalcme.dto.ClientDTO;
import com.backcalcme.model.Client;
import com.backcalcme.repository.ClientRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@CrossOrigin(origins = "http://localhost:4200", maxAge = 3600)
@RequestMapping("/")
@RestController
public class ClientController {
    private final ClientRepository repository;

    public ClientController(ClientRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Client> listClient() {
        return repository.findAll();
    }

    @PostMapping
    public Client cadastrar(@RequestBody ClientDTO data) {
        Client client;
        try {
            client = data.converter();
        } catch (IllegalArgumentException failure) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Confira nome, e-mail e telefone.");
        }
        return repository.save(client);
    }
}
