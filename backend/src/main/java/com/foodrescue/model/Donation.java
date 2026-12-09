package com.foodrescue.model;

public class Donation {

    private Integer id;
    private String foodName;
    private String description;
    private String quantity;
    private String location;
    private String expiryDate;
    private String status;
    private Integer restaurantId;

    public Donation() {
    }

    public Donation(Integer id, String foodName, String description,
                    String quantity, String location, String expiryDate,
                    String status, Integer restaurantId) {

        this.id = id;
        this.foodName = foodName;
        this.description = description;
        this.quantity = quantity;
        this.location = location;
        this.expiryDate = expiryDate;
        this.status = status;
        this.restaurantId = restaurantId;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getFoodName() {
        return foodName;
    }

    public void setFoodName(String foodName) {
        this.foodName = foodName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getQuantity() {
        return quantity;
    }

    public void setQuantity(String quantity) {
        this.quantity = quantity;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getExpiryDate() {
        return expiryDate;
    }

    public void setExpiryDate(String expiryDate) {
        this.expiryDate = expiryDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getRestaurantId() {
        return restaurantId;
    }

    public void setRestaurantId(Integer restaurantId) {
        this.restaurantId = restaurantId;
    }
}