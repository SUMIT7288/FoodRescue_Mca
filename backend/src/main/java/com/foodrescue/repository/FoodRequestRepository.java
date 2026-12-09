package com.foodrescue.repository;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.foodrescue.model.FoodRequest;
import com.foodrescue.model.NGORequestDetails;
import com.foodrescue.model.RequestDetails;

@Repository
public class FoodRequestRepository {

    private final JdbcTemplate jdbcTemplate;

    public FoodRequestRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public int addRequest(FoodRequest request) {

        String sql = "INSERT INTO food_requests (donation_id, ngo_id, status) VALUES (?, ?, ?)";

        return jdbcTemplate.update(
                sql,
                request.getDonationId(),
                request.getNgoId(),
                request.getStatus()
        );
    }

    public List<RequestDetails> getRequestsByRestaurant(int restaurantId) {

        String sql = """
                SELECT
                    fr.id AS request_id,
                    fr.donation_id,
                    fr.ngo_id,
                    u.name AS ngo_name,
                    u.email AS ngo_email,
                    d.food_name,
                    d.quantity,
                    d.location,
                    fr.status
                FROM food_requests fr
                JOIN donations d ON fr.donation_id = d.id
                JOIN users u ON fr.ngo_id = u.id
                WHERE d.restaurant_id = ?
                ORDER BY fr.id DESC
                """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            RequestDetails details = new RequestDetails();

            details.setRequestId(rs.getInt("request_id"));
            details.setDonationId(rs.getInt("donation_id"));
            details.setNgoId(rs.getInt("ngo_id"));
            details.setNgoName(rs.getString("ngo_name"));
            details.setNgoEmail(rs.getString("ngo_email"));
            details.setFoodName(rs.getString("food_name"));
            details.setQuantity(rs.getString("quantity"));
            details.setLocation(rs.getString("location"));
            details.setStatus(rs.getString("status"));

            return details;

        }, restaurantId);
    }

    public int updateRequestStatus(int requestId, String status) {

        String sql = "UPDATE food_requests SET status = ? WHERE id = ?";

        return jdbcTemplate.update(sql, status, requestId);
    }

    public int updateDonationStatus(int donationId, String status) {

        String sql = "UPDATE donations SET status = ? WHERE id = ?";

        return jdbcTemplate.update(sql, status, donationId);
    }

    public String getRequestStatus(int requestId) {

        String sql = "SELECT status FROM food_requests WHERE id = ?";

        List<String> result = jdbcTemplate.query(
                sql,
                (rs, rowNum) -> rs.getString("status"),
                requestId
        );

        return result.isEmpty() ? null : result.get(0);
    }

    public int getDonationIdByRequest(int requestId) {

        String sql = "SELECT donation_id FROM food_requests WHERE id = ?";

        return jdbcTemplate.queryForObject(sql, Integer.class, requestId);
    }

    public List<NGORequestDetails> getRequestsByNGO(int ngoId) {

        String sql = """
                SELECT
                    fr.id AS request_id,
                    fr.donation_id,
                    d.food_name,
                    d.quantity,
                    d.location,
                    u.name AS restaurant_name,
                    u.email AS restaurant_email,
                    fr.status
                FROM food_requests fr
                JOIN donations d ON fr.donation_id = d.id
                JOIN users u ON d.restaurant_id = u.id
                WHERE fr.ngo_id = ?
                ORDER BY fr.id DESC
                """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            NGORequestDetails details = new NGORequestDetails();

            details.setRequestId(rs.getInt("request_id"));
            details.setDonationId(rs.getInt("donation_id"));
            details.setFoodName(rs.getString("food_name"));
            details.setQuantity(rs.getString("quantity"));
            details.setLocation(rs.getString("location"));
            details.setRestaurantName(rs.getString("restaurant_name"));
            details.setRestaurantEmail(rs.getString("restaurant_email"));
            details.setStatus(rs.getString("status"));

            return details;

        }, ngoId);
    }

    public Map<String, Object> getNGOStats(int ngoId) {

        String sql = """
                SELECT
                    COUNT(*) AS totalRequests,

                    COALESCE(SUM(
                        CASE WHEN UPPER(status) = 'PENDING'
                        THEN 1 ELSE 0 END
                    ), 0) AS pendingRequests,

                    COALESCE(SUM(
                        CASE WHEN UPPER(status) = 'APPROVED'
                        THEN 1 ELSE 0 END
                    ), 0) AS approvedRequests,

                    COALESCE(SUM(
                        CASE WHEN UPPER(status) = 'COMPLETED'
                        THEN 1 ELSE 0 END
                    ), 0) AS completedRequests

                FROM food_requests
                WHERE ngo_id = ?
                """;

        return jdbcTemplate.queryForMap(sql, ngoId);
    }
}
