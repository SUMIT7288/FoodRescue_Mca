package com.foodrescue.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.foodrescue.model.FoodRequest;
import com.foodrescue.model.NGORequestDetails;
import com.foodrescue.model.RequestDetails;
import com.foodrescue.service.FoodRequestService;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "http://localhost:5173")
public class FoodRequestController {

    private final FoodRequestService foodRequestService;

    public FoodRequestController(FoodRequestService foodRequestService) {
        this.foodRequestService = foodRequestService;
    }

    @PostMapping
    public String createRequest(@RequestBody FoodRequest request) {
        return foodRequestService.createRequest(request);
    }

    @GetMapping("/restaurant/{restaurantId}")
    public List<RequestDetails> getRequestsByRestaurant(
            @PathVariable int restaurantId) {

        return foodRequestService.getRequestsByRestaurant(restaurantId);
    }

    @GetMapping("/ngo/{ngoId}")
    public List<NGORequestDetails> getRequestsByNGO(
            @PathVariable int ngoId) {

        return foodRequestService.getRequestsByNGO(ngoId);
    }

    @PutMapping("/{requestId}/approve")
    public String approveRequest(@PathVariable int requestId) {
        return foodRequestService.approveRequest(requestId);
    }

    @PutMapping("/{requestId}/reject")
    public String rejectRequest(@PathVariable int requestId) {
        return foodRequestService.rejectRequest(requestId);
    }

    @PutMapping("/{requestId}/complete")
    public String completeRequest(@PathVariable int requestId) {
        return foodRequestService.completeRequest(requestId);
    }

    // Get NGO dashboard statistics
    @GetMapping("/stats/ngo/{ngoId}")
    public Map<String, Object> getNGOStats(
            @PathVariable int ngoId) {

        return foodRequestService.getNGOStats(ngoId);
    }
}
