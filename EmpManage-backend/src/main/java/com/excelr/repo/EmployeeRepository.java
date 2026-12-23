
package com.excelr.repo;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.excelr.entity.Employee;
import com.excelr.entity.EmployeeStatus;

@Repository
public interface EmployeeRepository
        extends JpaRepository<Employee, Integer> {


    // ==================================
    // Existing Employee Management
    // ==================================

    List<Employee> findByNameContainingIgnoreCase(
            String name);

    List<Employee> findByDepartmentIgnoreCase(
            String department);

    Employee findByEmailIgnoreCase(String email);

    List<Employee> findByStatus(EmployeeStatus status);

    List<Employee> findByDesignationContainingIgnoreCase(
            String designation);

    boolean existsByEmailIgnoreCase(String email);


    // ==================================
    // Existing Dashboard Methods
    // ==================================

    long countByStatus(EmployeeStatus status);

    @Query("SELECT COUNT(DISTINCT e.department) " +
           "FROM Employee e")
    long countDistinctDepartments();


    @Query("SELECT e.department, COUNT(e) " +
           "FROM Employee e " +
           "GROUP BY e.department " +
           "ORDER BY COUNT(e) DESC")
    List<Object[]> countEmployeesByDepartment();


    List<Employee> findTop5ByOrderByIdDesc();


    // ==================================
    // Pagination, Search and Filtering
    // ==================================

    @Query("SELECT e FROM Employee e " +
           "WHERE (:name IS NULL OR " +
           "LOWER(e.name) LIKE " +
           "LOWER(CONCAT('%', :name, '%'))) " +

           "AND (:department IS NULL OR " +
           "LOWER(e.department) = LOWER(:department)) " +

           "AND (:status IS NULL OR " +
           "e.status = :status)")

    Page<Employee> searchAndFilterEmployees(

            @Param("name") String name,

            @Param("department") String department,

            @Param("status") EmployeeStatus status,

            Pageable pageable
    );
}