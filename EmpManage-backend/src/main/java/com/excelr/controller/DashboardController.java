package com.excelr.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.excelr.dto.DashboardSummary;
import com.excelr.dto.DepartmentStats;
import com.excelr.dto.EmployeeResponse;
import com.excelr.dto.EmployeeStatusStats;

import com.excelr.service.DashboardService;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;


    // Constructor Injection

    public DashboardController(
            DashboardService dashboardService) {

        this.dashboardService = dashboardService;
    }


    // Dashboard Summary

    @GetMapping("/summary")
    public ResponseEntity<DashboardSummary>
            getDashboardSummary() {

        return ResponseEntity.ok(
                dashboardService.getDashboardSummary());
    }


    // Department Statistics

    @GetMapping("/departments")
    public ResponseEntity<List<DepartmentStats>>
            getDepartmentStats() {

        return ResponseEntity.ok(
                dashboardService.getDepartmentStats());
    }


    // Employee Status Statistics

    @GetMapping("/status")
    public ResponseEntity<List<EmployeeStatusStats>>
            getEmployeeStatusStats() {

        return ResponseEntity.ok(
                dashboardService.getEmployeeStatusStats());
    }


    // Recent Employees

    @GetMapping("/recent-employees")
    public ResponseEntity<List<EmployeeResponse>>
            getRecentEmployees() {

        return ResponseEntity.ok(
                dashboardService.getRecentEmployees());
    }
}