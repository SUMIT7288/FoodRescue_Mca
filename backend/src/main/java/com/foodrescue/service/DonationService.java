package com.foodrescue.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.foodrescue.model.Donation;
import com.foodrescue.repository.DonationRepository;

@Service
public class DonationService {

    private final DonationRepository donationRepository;

    public DonationService(DonationRepository donationRepository) {
        this.donationRepository = donationRepository;
    }

    // Add donation
    public String addDonation(Donation donation) {

        if (donation.getFoodName() == null ||
                donation.getFoodName().isBlank()) {
            return "Food name is required";
        }

        if (donation.getQuantity() == null ||
                donation.getQuantity().isBlank()) {
            return "Quantity is required";
        }

        if (donation.getLocation() == null ||
                donation.getLocation().isBlank()) {
            return "Location is required";
        }

        donation.setStatus("AVAILABLE");

        donationRepository.addDonation(donation);

        return "Food donation added successfully";
    }

    // View all donations
    public List<Donation> getAllDonations() {
        return donationRepository.getAllDonations();
    }

    // View restaurant donations
    public List<Donation> getDonationsByRestaurant(int restaurantId) {
        return donationRepository.getDonationsByRestaurant(restaurantId);
    }

    // Delete donation
    public String deleteDonation(int id) {
        int result = donationRepository.deleteDonation(id);

        if (result > 0) {
            return "Donation deleted successfully";
        }

        return "Donation not found";
    }

    // Get restaurant stats
    public Map<String, Object> getRestaurantStats(int restaurantId) {
        return donationRepository.getRestaurantStats(restaurantId);
    }
}
