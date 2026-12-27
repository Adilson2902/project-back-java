package com.backcalcme.dto;

import com.backcalcme.model.Client;
import lombok.Data;

@Data
public class ClientDTO {
    private String name;
    private String email;
    private String phone;

    public Client converter() {
        return new Client(ClientInput.name(name), ClientInput.email(email), ClientInput.phone(phone));
    }
}
