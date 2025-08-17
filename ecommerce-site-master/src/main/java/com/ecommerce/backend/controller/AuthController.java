// backend/src/main/java/com/ecommerce/backend/controller/AuthController.java
package com.ecommerce.backend.controller;

import com.ecommerce.backend.dto.SigninRequest;
import com.ecommerce.backend.dto.SignupRequest;
import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.UserRepository;
import com.ecommerce.backend.util.JwtUtil;
import com.ecommerce.backend.util.PasswordUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepo;
    private final PasswordUtil passwordUtil;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepo, PasswordUtil passwordUtil, JwtUtil jwtUtil) {
        this.userRepo = userRepo;
        this.passwordUtil = passwordUtil;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignupRequest req) {
        if (userRepo.findByEmail(req.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email already registered"));
        }
        if (!passwordUtil.isStrong(req.getPassword())) {
            String suggestion = passwordUtil.generateStrongPassword();
            return ResponseEntity.badRequest().body(Map.of(
                "error", "Password does not meet strength requirements: 8-10 chars, uppercase, lowercase, digit, special.",
                "suggestedPassword", suggestion
            ));
        }
        String salt = passwordUtil.generateSalt();
        String hash = passwordUtil.hash(req.getPassword(), salt);

        User user = new User();
        user.setFirstName(req.getFirstName());
        user.setLastName(req.getLastName());
        user.setDob(req.getDob());
        user.setEmail(req.getEmail());
        user.setSalt(salt);
        user.setPasswordHash(hash);
        user.setRole("USER");

        userRepo.save(user);
        return ResponseEntity.ok(Map.of("message", "Signup successful. Please sign in."));
    }

    @PostMapping("/signin")
    public ResponseEntity<?> signin(@RequestBody SigninRequest req) {
        Optional<User> opt = userRepo.findByEmail(req.getEmail());
        if (opt.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
        }
        User user = opt.get();
        if (!passwordUtil.matches(req.getPassword(), user.getSalt(), user.getPasswordHash())) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
        }
        String token = jwtUtil.generateToken(user.getEmail());
        return ResponseEntity.ok(Map.of("token", token));
    }
}
