
package com.foodrescue.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminInitializer {

    @Bean
    public CommandLineRunner resetAdminPassword(
            JdbcTemplate jdbcTemplate,
            PasswordEncoder passwordEncoder) {

        return args -> {

            String email = "admin@foodrescue.com";
            String password = "Admin@123";

            String encodedPassword =
                    passwordEncoder.encode(password);

            String sql = """
                    UPDATE users
                    SET password = ?
                    WHERE email = ?
                    AND role = 'ADMIN'
                    """;

            int updated = jdbcTemplate.update(
                    sql,
                    encodedPassword,
                    email
            );

            if (updated > 0) {
                System.out.println("Admin password reset successfully!");
            } else {
                System.out.println("Admin account not found!");
            }
        };
    }
}
