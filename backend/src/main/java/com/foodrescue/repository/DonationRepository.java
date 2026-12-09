package com.foodrescue.repository;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.foodrescue.model.Donation;

@Repository
public class DonationRepository {

    private final JdbcTemplate jdbcTemplate;

    public DonationRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // Add a new donation
    public int addDonation(Donation donation) {

        String sql = "INSERT INTO donations " +
                "(food_name, description, quantity, location, expiry_date, status, restaurant_id) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?)";

        return jdbcTemplate.update(
                sql,
                donation.getFoodName(),
                donation.getDescription(),
                donation.getQuantity(),
                donation.getLocation(),
                (donation.getExpiryDate() == null ||
                 donation.getExpiryDate().isBlank())
                        ? null
                        : java.sql.Date.valueOf(donation.getExpiryDate()),
                donation.getStatus(),
                donation.getRestaurantId()
        );
    }

    // View all donations
    public List<Donation> getAllDonations() {

        String sql = "SELECT * FROM donations ORDER BY id DESC";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            Donation donation = new Donation();

            donation.setId(rs.getInt("id"));
            donation.setFoodName(rs.getString("food_name"));
            donation.setDescription(rs.getString("description"));
            donation.setQuantity(rs.getString("quantity"));
            donation.setLocation(rs.getString("location"));

            if (rs.getDate("expiry_date") != null) {
                donation.setExpiryDate(rs.getDate("expiry_date").toString());
            }

            donation.setStatus(rs.getString("status"));
            donation.setRestaurantId(rs.getInt("restaurant_id"));

            return donation;
        });
    }

    // View donations of a particular restaurant
    public List<Donation> getDonationsByRestaurant(int restaurantId) {

        String sql = "SELECT * FROM donations WHERE restaurant_id = ? ORDER BY id DESC";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            Donation donation = new Donation();

            donation.setId(rs.getInt("id"));
            donation.setFoodName(rs.getString("food_name"));
            donation.setDescription(rs.getString("description"));
            donation.setQuantity(rs.getString("quantity"));
            donation.setLocation(rs.getString("location"));

            if (rs.getDate("expiry_date") != null) {
                donation.setExpiryDate(rs.getDate("expiry_date").toString());
            }

            donation.setStatus(rs.getString("status"));
            donation.setRestaurantId(rs.getInt("restaurant_id"));

            return donation;
        }, restaurantId);
    }

    // Find a donation by ID
    public Donation getDonationById(int id) {

        String sql = "SELECT * FROM donations WHERE id = ?";

        return jdbcTemplate.query(sql, rs -> {

            if (rs.next()) {

                Donation donation = new Donation();

                donation.setId(rs.getInt("id"));
                donation.setFoodName(rs.getString("food_name"));
                donation.setDescription(rs.getString("description"));
                donation.setQuantity(rs.getString("quantity"));
                donation.setLocation(rs.getString("location"));
                donation.setExpiryDate(rs.getString("expiry_date"));
                donation.setStatus(rs.getString("status"));
                donation.setRestaurantId(rs.getInt("restaurant_id"));

                return donation;
            }

            return null;
        }, id);
    }

    // Delete a donation
    public int deleteDonation(int id) {
        String sql = "DELETE FROM donations WHERE id = ?";
        return jdbcTemplate.update(sql, id);
    }

    // Get statistics for a restaurant
    public Map<String, Object> getRestaurantStats(int restaurantId) {

        String sql = """
                SELECT
                    COUNT(*) AS totalDonations,

                    COALESCE(SUM(
                        CASE WHEN UPPER(status) = 'AVAILABLE'
                        THEN 1 ELSE 0 END
                    ), 0) AS availableDonations,

                    COALESCE(SUM(
                        CASE WHEN UPPER(status) = 'COMPLETED'
                        THEN 1 ELSE 0 END
                    ), 0) AS completedDonations,

                    (
                        SELECT COUNT(*)
                        FROM food_requests fr
                        JOIN donations d ON fr.donation_id = d.id
                        WHERE d.restaurant_id = ?
                    ) AS totalRequests

                FROM donations
                WHERE restaurant_id = ?
                """;

        return jdbcTemplate.queryForMap(
                sql,
                restaurantId,
                restaurantId
        );
    }
}
