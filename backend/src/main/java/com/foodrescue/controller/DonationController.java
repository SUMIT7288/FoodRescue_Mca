package com.foodrescue.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.foodrescue.model.Donation;
import com.foodrescue.service.DonationService;

@RestController
@RequestMapping("/api/donations")
@CrossOrigin(origins = "http://localhost:5173")
public class DonationController {

    private final DonationService donationService;

    public DonationController(DonationService donationService) {
        this.donationService = donationService;
    }

    // Add donation
    @PostMapping
    public String addDonation(@RequestBody Donation donation) {
        return donationService.addDonation(donation);
    }

    // Get all donations
    @GetMapping
    public List<Donation> getAllDonations() {
        return donationService.getAllDonations();
    }

    // Get donations of a restaurant
    @GetMapping("/restaurant/{restaurantId}")
    public List<Donation> getDonationsByRestaurant(
            @PathVariable int restaurantId) {

        return donationService.getDonationsByRestaurant(restaurantId);
    }

    // Delete donation
    @DeleteMapping("/{id}")
    public String deleteDonation(@PathVariable int id) {
        return donationService.deleteDonation(id);
    }

    // Get restaurant dashboard statistics
    @GetMapping("/stats/restaurant/{restaurantId}")
    public Map<String, Object> getRestaurantStats(
            @PathVariable int restaurantId) {

        return donationService.getRestaurantStats(restaurantId);
    }
}
