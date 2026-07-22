package com.navaflow.capacitacoes.controller;

import com.navaflow.capacitacoes.dto.LoginRequest;
import com.navaflow.capacitacoes.dto.LoginResponse;
import com.navaflow.capacitacoes.entity.User;
import com.navaflow.capacitacoes.security.JwtTokenProvider;
import com.navaflow.capacitacoes.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class AuthController {

    private final UserService userService;
    private final JwtTokenProvider jwtTokenProvider;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        User user = userService.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Senha inválida");
        }

        String accessToken = jwtTokenProvider.generateAccessToken(user.getEmail());
        String refreshToken = jwtTokenProvider.generateRefreshToken(user.getEmail());

        LoginResponse response = LoginResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .user(userService.convertToDTO(user))
                .tokenType("Bearer")
                .build();

        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        return ResponseEntity.ok(new Object() {
            public String message = "Logout realizado com sucesso";
        });
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refreshToken(@RequestHeader("Authorization") String bearerToken) {
        String token = bearerToken.substring(7);
        if (!jwtTokenProvider.validateToken(token)) {
            throw new RuntimeException("Token inválido");
        }
        String email = jwtTokenProvider.getEmailFromToken(token);
        String newAccessToken = jwtTokenProvider.generateAccessToken(email);
        return ResponseEntity.ok(new Object() {
            public String accessToken = newAccessToken;
            public String tokenType = "Bearer";
        });
    }
}
