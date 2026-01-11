package com.aura.connectcampus.admin;

import com.aura.connectcampus.admin.dto.DashboardStatsDto;
import com.aura.connectcampus.blogs.BlogPostRepository;
import com.aura.connectcampus.colleges.CollegeRepository;
import com.aura.connectcampus.common.TicketStatus;
import com.aura.connectcampus.tickets.ContactTicketRepository;
import com.aura.connectcampus.users.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import org.springframework.transaction.annotation.Transactional;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
public class AdminDashboardController {

        private final UserRepository userRepository;
        private final CollegeRepository collegeRepository;
        private final ContactTicketRepository ticketRepository;
        private final BlogPostRepository blogRepository;

        @GetMapping("/stats")
        public DashboardStatsDto getStats() {
                long users = userRepository.count();
                long colleges = collegeRepository.count();
                long blogs = blogRepository.count();
                long activeTickets = ticketRepository
                                .countByStatusIn(List.of(TicketStatus.OPEN, TicketStatus.IN_PROGRESS));

                return new DashboardStatsDto(users, colleges, activeTickets, blogs);
        }

        @GetMapping("/activity")
        @Transactional(readOnly = true)
        public List<com.aura.connectcampus.admin.dto.DashboardActivityDto> getActivity() {
                List<com.aura.connectcampus.admin.dto.DashboardActivityDto> activities = new java.util.ArrayList<>();

                // Users
                userRepository.findTop5ByCreatedAtNotNullOrderByCreatedAtDesc()
                                .forEach(u -> activities.add(new com.aura.connectcampus.admin.dto.DashboardActivityDto(
                                                u.getFirstName() != null
                                                                ? u.getFirstName() + " "
                                                                                + (u.getLastName() != null
                                                                                                ? u.getLastName()
                                                                                                : "")
                                                                : u.getEmail(),
                                                "joined",
                                                "the platform",
                                                u.getCreatedAt(),
                                                "USER")));

                // Tickets
                ticketRepository.findTop5ByCreatedAtNotNullOrderByCreatedAtDesc().forEach(t -> {
                        String userName = "Unknown User";
                        if (t.getCreatedBy() != null) {
                                userName = t.getCreatedBy().getFirstName() != null
                                                ? t.getCreatedBy().getFirstName()
                                                : t.getCreatedBy().getEmail();
                        }
                        activities.add(new com.aura.connectcampus.admin.dto.DashboardActivityDto(
                                        userName,
                                        "raised a ticket",
                                        t.getSubject(),
                                        t.getCreatedAt(),
                                        "TICKET"));
                });

                // Blogs
                blogRepository.findTop5ByCreatedAtNotNullOrderByCreatedAtDesc()
                                .forEach(b -> activities.add(new com.aura.connectcampus.admin.dto.DashboardActivityDto(
                                                b.getAuthorName(),
                                                "published",
                                                b.getTitle(),
                                                b.getCreatedAt(),
                                                "BLOG")));

                return activities.stream()
                                .filter(a -> a.time() != null)
                                .sorted(java.util.Comparator
                                                .comparing(com.aura.connectcampus.admin.dto.DashboardActivityDto::time)
                                                .reversed())
                                .limit(6)
                                .toList();
        }

}
