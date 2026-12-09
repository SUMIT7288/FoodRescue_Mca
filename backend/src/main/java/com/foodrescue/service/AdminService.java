
package com.foodrescue.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.foodrescue.repository.AdminRepository;

@Service
public class AdminService {

    private final AdminRepository adminRepository;

    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    public Map<String, Object> getAdminStats() {
        return adminRepository.getAdminStats();
    }

    public List<Map<String, Object>> getAllUsers() {
        return adminRepository.getAllUsers();
    }

    public List<Map<String, Object>> getAllDonations() {
        return adminRepository.getAllDonations();
    }

    public List<Map<String, Object>> getAllRequests() {
        return adminRepository.getAllRequests();
    }
}
