package com.foodrescue.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.foodrescue.model.Donation;
import com.foodrescue.model.FoodRequest;
import com.foodrescue.model.NGORequestDetails;
import com.foodrescue.model.RequestDetails;
import com.foodrescue.repository.DonationRepository;
import com.foodrescue.repository.FoodRequestRepository;

@Service
public class FoodRequestService {

    private final FoodRequestRepository foodRequestRepository;
    private final DonationRepository donationRepository;

    public FoodRequestService(
            FoodRequestRepository foodRequestRepository,
            DonationRepository donationRepository) {

        this.foodRequestRepository = foodRequestRepository;
        this.donationRepository = donationRepository;
    }

    public String createRequest(FoodRequest request) {

        Donation donation = donationRepository.getDonationById(
                request.getDonationId()
        );

        if (donation == null) {
            return "Donation not found";
        }

        if (!"AVAILABLE".equalsIgnoreCase(donation.getStatus())) {
            return "This food is not available";
        }

        request.setStatus("PENDING");

        int result = foodRequestRepository.addRequest(request);

        if (result > 0) {
            return "Food request submitted successfully";
        }

        return "Failed to submit request";
    }

    public List<RequestDetails> getRequestsByRestaurant(int restaurantId) {
        return foodRequestRepository.getRequestsByRestaurant(restaurantId);
    }

    public List<NGORequestDetails> getRequestsByNGO(int ngoId) {
        return foodRequestRepository.getRequestsByNGO(ngoId);
    }

    public String approveRequest(int requestId) {

        String status = foodRequestRepository.getRequestStatus(requestId);

        if (status == null) {
            return "Request not found";
        }

        if (!status.equalsIgnoreCase("PENDING")) {
            return "Request is already processed";
        }

        int donationId = foodRequestRepository.getDonationIdByRequest(requestId);

        Donation donation = donationRepository.getDonationById(donationId);

        if (donation == null || !donation.getStatus().equalsIgnoreCase("AVAILABLE")) {
            return "Donation is no longer available";
        }

        foodRequestRepository.updateRequestStatus(requestId, "APPROVED");
        foodRequestRepository.updateDonationStatus(donationId, "REQUESTED");

        return "Request approved successfully";
    }

    public String rejectRequest(int requestId) {

        String status = foodRequestRepository.getRequestStatus(requestId);

        if (status == null) {
            return "Request not found";
        }

        if (!status.equalsIgnoreCase("PENDING")) {
            return "Request is already processed";
        }

        foodRequestRepository.updateRequestStatus(requestId, "REJECTED");

        return "Request rejected successfully";
    }

    public String completeRequest(int requestId) {

        String status = foodRequestRepository.getRequestStatus(requestId);

        if (status == null) {
            return "Request not found";
        }

        if (!status.equalsIgnoreCase("APPROVED")) {
            return "Only approved requests can be completed";
        }

        int donationId =
                foodRequestRepository.getDonationIdByRequest(requestId);

        Donation donation =
                donationRepository.getDonationById(donationId);

        if (donation == null) {
            return "Donation not found";
        }

        if (!donation.getStatus().equalsIgnoreCase("REQUESTED")) {
            return "Donation is not ready for completion";
        }

        foodRequestRepository.updateRequestStatus(requestId, "COMPLETED");

        foodRequestRepository.updateDonationStatus(donationId, "COMPLETED");

        return "Donation completed successfully";
    }

    public Map<String, Object> getNGOStats(int ngoId) {
        return foodRequestRepository.getNGOStats(ngoId);
    }
}
