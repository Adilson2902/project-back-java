package com.backcalcme.dto;

/** Normaliza campos do formulário antes de criar o documento persistido. */
final class ClientInput {
    private ClientInput() {}

    static String name(String value) {
        return text(value, 160);
    }

    static String email(String value) {
        String email = text(value, 254);
        int at = email.indexOf('@');
        if (at <= 0 || at == email.length() - 1 || at != email.lastIndexOf('@')
                || email.codePoints().anyMatch(Character::isWhitespace)) {
            throw new IllegalArgumentException("E-mail inválido.");
        }
        return email;
    }

    static String phone(String value) {
        String phone = text(value, 40);
        // Mantém a máscara enviada pelo formulário e aceita o prefixo internacional.
        if (!phone.matches("\\+?[0-9(). /-]+") || phone.chars().noneMatch(Character::isDigit)) {
            throw new IllegalArgumentException("Telefone inválido.");
        }
        return phone;
    }

    private static String text(String input, int limit) {
        if (input == null) throw new IllegalArgumentException("Campo ausente.");
        String value = input.strip();
        if (value.isEmpty() || value.length() > limit || value.chars().anyMatch(Character::isISOControl)) {
            throw new IllegalArgumentException("Confira os campos do cadastro.");
        }
        return value;
    }
}
