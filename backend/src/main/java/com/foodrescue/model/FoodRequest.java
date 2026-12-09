package com.foodrescue.model;

public class FoodRequest {

    private Integer id;
    private Integer donationId;
    private Integer ngoId;
    private String status;

    public FoodRequest() {
    }

    public FoodRequest(Integer id, Integer donationId, Integer ngoId, String status) {
        this.id = id;
        this.donationId = donationId;
        this.ngoId = ngoId;
        this.status = status;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getDonationId() {
        return donationId;
    }

    public void setDonationId(Integer donationId) {
        this.donationId = donationId;
    }

    public Integer getNgoId() {
        return ngoId;
    }

    public void setNgoId(Integer ngoId) {
        this.ngoId = ngoId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
