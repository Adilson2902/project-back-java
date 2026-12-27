package com.backcalcme.dto;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ClientInputTest {
    @Test void trimsWithoutChangingFormatting() {
        assertEquals("Nome de teste", ClientInput.name(" Nome de teste "));
        assertEquals("nome@example.org", ClientInput.email(" nome@example.org "));
        assertEquals("+55 (00) 00000-0000", ClientInput.phone(" +55 (00) 00000-0000 "));
    }

    @Test void rejectsIncompleteInput() {
        assertThrows(IllegalArgumentException.class, () -> ClientInput.name(null));
        assertThrows(IllegalArgumentException.class, () -> ClientInput.name("  "));
        assertThrows(IllegalArgumentException.class, () -> ClientInput.email("nome@@exemplo"));
        assertThrows(IllegalArgumentException.class, () -> ClientInput.email("nome @exemplo"));
        assertThrows(IllegalArgumentException.class, () -> ClientInput.phone("( ) -"));
        assertThrows(IllegalArgumentException.class, () -> ClientInput.phone("inexistente"));
    }
}
