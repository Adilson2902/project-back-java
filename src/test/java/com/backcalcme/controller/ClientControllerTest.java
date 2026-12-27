package com.backcalcme.controller;

import com.backcalcme.model.Client;
import com.backcalcme.repository.ClientRepository;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class ClientControllerTest {
    private final ClientRepository repository = mock(ClientRepository.class);
    private final MockMvc api = MockMvcBuilders.standaloneSetup(new ClientController(repository)).build();

    @Test void rejectsMissingEmailBeforeSave() throws Exception {
        api.perform(post("/").contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"Exemplo\",\"phone\":\"000000000\"}"))
                .andExpect(status().isBadRequest());
        verifyNoInteractions(repository);
    }

    @Test void acceptsOriginalPayloadAndReturnsDocument() throws Exception {
        when(repository.save(any(Client.class))).thenAnswer(call -> call.getArgument(0));
        api.perform(post("/").contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\" Exemplo \",\"email\":\"nome@example.org\",\"phone\":\"000000000\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Exemplo"));
        verify(repository).save(any(Client.class));
    }
}
