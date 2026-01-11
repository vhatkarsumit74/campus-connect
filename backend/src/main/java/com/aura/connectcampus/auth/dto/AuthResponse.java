package com.aura.connectcampus.auth.dto;

import java.math.BigDecimal;

public record AuthResponse(String token, UserDto user) {
    public record UserDto(Long id, String email, String name, String role,
            BigDecimal cetPercentile, BigDecimal jeePercentile, BigDecimal marks12th) {
    }
}
