
package com.foodrescue.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.foodrescue.service.AdminService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/stats")
    public Map<String, Object> getAdminStats() {
        return adminService.getAdminStats();
    }

    @GetMapping("/users")
    public List<Map<String, Object>> getAllUsers() {
        return adminService.getAllUsers();
    }

    @GetMapping("/donations")
    public List<Map<String, Object>> getAllDonations() {
        return adminService.getAllDonations();
    }

    @GetMapping("/requests")
    public List<Map<String, Object>> getAllRequests() {
        return adminService.getAllRequests();
    }
}
