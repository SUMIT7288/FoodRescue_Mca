package com.foodrescue.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.foodrescue.model.LoginResponse;
import com.foodrescue.model.User;
import com.foodrescue.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public String registerUser(User user) {

        if (user.getName() == null || user.getName().isBlank()) {
            return "Name is required";
        }

        if (user.getEmail() == null || user.getEmail().isBlank()) {
            return "Email is required";
        }

        if (user.getPassword() == null || user.getPassword().length() < 6) {
            return "Password must contain at least 6 characters";
        }

        if (user.getRole() == null) {
            return "Role is required";
        }

        String email = user.getEmail().trim().toLowerCase();
        String role = user.getRole().trim().toUpperCase();

        if (!role.equals("RESTAURANT") && !role.equals("NGO")) {
            return "Invalid role";
        }

        if (userRepository.emailExists(email)) {
            return "Email already registered";
        }

        user.setEmail(email);
        user.setRole(role);
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        userRepository.registerUser(user);

        return "Registration successful";
    }

    public LoginResponse loginUser(String email, String password) {

        if (email == null) {
            return null;
        }

        User user = userRepository.findByEmail(email.trim().toLowerCase());

        if (user == null) {
            return null;
        }

        if (!passwordEncoder.matches(password, user.getPassword())) {
            return null;
        }

        return new LoginResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getRole()
        );
    }
}