package com.aura.connectcampus.admin.dto;

public record DashboardStatsDto(
        long totalUsers,
        long totalColleges,
        long activeTickets,
        long totalBlogs) {
}
