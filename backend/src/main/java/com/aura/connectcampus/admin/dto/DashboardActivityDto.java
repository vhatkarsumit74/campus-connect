package com.aura.connectcampus.admin.dto;

import java.time.Instant;

public record DashboardActivityDto(
        String user,
        String action,
        String target,
        Instant time,
        String type) {
}
