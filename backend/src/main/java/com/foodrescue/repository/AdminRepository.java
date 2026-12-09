
package com.foodrescue.repository;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class AdminRepository {

    private final JdbcTemplate jdbcTemplate;

    public AdminRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public Map<String, Object> getAdminStats() {

        String sql = """
            SELECT
                (SELECT COUNT(*) FROM users
                    WHERE UPPER(role) IN ('RESTAURANT', 'NGO')) AS totalUsers,

                (SELECT COUNT(*) FROM donations) AS totalDonations,

                (SELECT COUNT(*) FROM food_requests
                    WHERE UPPER(status) = 'PENDING') AS pendingRequests,

                (SELECT COUNT(*) FROM donations
                    WHERE UPPER(status) = 'COMPLETED') AS completedDonations
        """;

        return jdbcTemplate.queryForMap(sql);
    }

    public List<Map<String, Object>> getAllUsers() {

        String sql = """
            SELECT id, name, email, role
            FROM users
            WHERE UPPER(role) IN ('RESTAURANT', 'NGO')
            ORDER BY id DESC
        """;

        return jdbcTemplate.queryForList(sql);
    }

    public List<Map<String, Object>> getAllDonations() {

        String sql = """
            SELECT
                d.id,
                d.food_name,
                u.name AS restaurant_name,
                d.quantity,
                d.location,
                d.status
            FROM donations d
            JOIN users u ON d.restaurant_id = u.id
            ORDER BY d.id DESC
        """;

        return jdbcTemplate.queryForList(sql);
    }

    public List<Map<String, Object>> getAllRequests() {

        String sql = """
            SELECT
                fr.id,
                fr.donation_id,
                d.food_name,
                u.name AS ngo_name,
                fr.status
            FROM food_requests fr
            JOIN donations d ON fr.donation_id = d.id
            JOIN users u ON fr.ngo_id = u.id
            ORDER BY fr.id DESC
        """;

        return jdbcTemplate.queryForList(sql);
    }
}
