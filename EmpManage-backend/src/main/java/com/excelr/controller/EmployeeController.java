
package com.excelr.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.excelr.dto.EmployeeResponse;
import com.excelr.entity.Employee;
import com.excelr.entity.EmployeeStatus;
import com.excelr.mapper.EmployeeMapper;
import com.excelr.pagination.PageResponse;
import com.excelr.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
public class EmployeeController {

    private final EmployeeService empService;

    private final EmployeeMapper employeeMapper;


    // Constructor Injection

    public EmployeeController(EmployeeService empService,
                              EmployeeMapper employeeMapper) {

        this.empService = empService;
        this.employeeMapper = employeeMapper;
    }


    // Add Employee

    @PostMapping("/add-employee")
    public ResponseEntity<EmployeeResponse> addEmployee(
            @Valid @RequestBody Employee employee) {

        Employee savedEmployee =
                empService.addEmployee(employee);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(employeeMapper.toResponse(savedEmployee));
    }


    // Get All Employees

    @GetMapping("/all-employees")
    public ResponseEntity<List<EmployeeResponse>>
            getAllEmployees() {

        return ResponseEntity.ok(
                employeeMapper.toResponseList(
                        empService.getAllEmployees()));
    }


    // Get Single Employee

    @GetMapping("/single-emp/{id}")
    public ResponseEntity<EmployeeResponse> readSingleEmp(
            @PathVariable Integer id) {

        Employee employee =
                empService.getEmpById(id);

        return ResponseEntity.ok(
                employeeMapper.toResponse(employee));
    }


    // Update Employee

    @PutMapping("/update-employee/{id}")
    public ResponseEntity<EmployeeResponse> updateEmployee(
            @PathVariable Integer id,
            @Valid @RequestBody Employee employee) {

        employee.setId(id);

        Employee updatedEmployee =
                empService.updateEmployee(employee);

        return ResponseEntity.ok(
                employeeMapper.toResponse(updatedEmployee));
    }


    // Delete Employee

    @DeleteMapping("/delete-employee/{id}")
    public ResponseEntity<Void> deleteEmployee(
            @PathVariable Integer id) {

        empService.deleteEmpById(id);

        return ResponseEntity.noContent().build();
    }


    // Search Employee By Name

    @GetMapping("/search-employee")
    public ResponseEntity<List<EmployeeResponse>>
            searchEmployee(@RequestParam String name) {

        return ResponseEntity.ok(
                employeeMapper.toResponseList(
                        empService.searchByName(name)));
    }


    // Filter Employees By Department

    @GetMapping("/employees/department/{department}")
    public ResponseEntity<List<EmployeeResponse>>
            getByDepartment(@PathVariable String department) {

        return ResponseEntity.ok(
                employeeMapper.toResponseList(
                        empService.getEmployeesByDepartment(
                                department)));
    }


    // Filter Employees By Status

    @GetMapping("/employees/status/{status}")
    public ResponseEntity<List<EmployeeResponse>>
            getByStatus(@PathVariable EmployeeStatus status) {

        return ResponseEntity.ok(
                employeeMapper.toResponseList(
                        empService.getEmployeesByStatus(status)));
    }


    // Search Employees By Designation

    @GetMapping("/employees/designation")
    public ResponseEntity<List<EmployeeResponse>>
            searchByDesignation(
                    @RequestParam String designation) {

        return ResponseEntity.ok(
                employeeMapper.toResponseList(
                        empService.searchByDesignation(
                                designation)));
    }


    // Pagination, Sorting, Searching and Filtering

    @GetMapping("/employees/paginated")
    public ResponseEntity<PageResponse<EmployeeResponse>>
            getPaginatedEmployees(

            @RequestParam(name = "page",
                          defaultValue = "0") int page,

            @RequestParam(name = "size",
                          defaultValue = "10") int size,

            @RequestParam(name = "sortBy",
                          defaultValue = "id") String sortBy,

            @RequestParam(name = "direction",
                          defaultValue = "asc") String direction,

            @RequestParam(name = "name",
                          required = false) String name,

            @RequestParam(name = "department",
                          required = false) String department,

            @RequestParam(name = "status",
                          required = false) EmployeeStatus status) {

        PageResponse<Employee> response =
                empService.getPaginatedEmployees(
                        page,
                        size,
                        sortBy,
                        direction,
                        name,
                        department,
                        status
                );

        return ResponseEntity.ok(
                employeeMapper.toPageResponse(response));
    }
}