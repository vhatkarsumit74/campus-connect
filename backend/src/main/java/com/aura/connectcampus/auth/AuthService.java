package com.aura.connectcampus.auth;

import com.aura.connectcampus.common.Role;
import com.aura.connectcampus.auth.dto.LoginRequest;
import com.aura.connectcampus.auth.dto.RegisterRequest;
import com.aura.connectcampus.auth.dto.AuthResponse;
import com.aura.connectcampus.users.User;
import com.aura.connectcampus.users.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthResponse register(RegisterRequest req) {
        if (userRepo.existsByEmail(req.email())) {
            throw new IllegalArgumentException("Email already registered");
        }
        User user = User.builder()
                .email(req.email())
                .passwordHash(encoder.encode(req.password()))
                .firstName(req.firstName())
                .lastName(req.lastName())
                .role(Role.STUDENT)
                .build();
        userRepo.save(user);
        return buildAuthResponse(user);
    }

    public AuthResponse login(LoginRequest req) {
        var user = userRepo.findByEmail(req.email())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));
        if (!encoder.matches(req.password(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid credentials");
        }
        return buildAuthResponse(user);
    }

    private AuthResponse buildAuthResponse(User user) {
        String token = jwt.generateToken(user.getEmail(), user.getRole());
        String fullName = buildFullName(user.getFirstName(), user.getLastName());
        var userDto = new AuthResponse.UserDto(
                user.getId(),
                user.getEmail(),
                fullName,
                user.getRole().name(),
                user.getCetPercentile(),
                user.getJeePercentile(),
                user.getMarks12th());
        return new AuthResponse(token, userDto);
    }

    private String buildFullName(String firstName, String lastName) {
        if (firstName == null && lastName == null)
            return "User";
        if (firstName == null)
            return lastName;
        if (lastName == null)
            return firstName;
        return firstName + " " + lastName;
    }
}
