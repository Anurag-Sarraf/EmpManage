package com.excelr.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.HttpSessionCsrfTokenRepository;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    // Password Encoder

    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder() {

        return new BCryptPasswordEncoder();
    }


    // Authentication Provider

    @Bean
    public DaoAuthenticationProvider authenticationProvider(
            UserDetailsService userDetailsService,
            BCryptPasswordEncoder passwordEncoder) {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider(userDetailsService);

        provider.setPasswordEncoder(passwordEncoder);

        return provider;
    }


    // Authentication Manager

    @Bean
    public AuthenticationManager authenticationManager(
            DaoAuthenticationProvider authenticationProvider) {

        return new ProviderManager(
                List.of(authenticationProvider));
    }


    // Store Authentication in HTTP Session

    @Bean
    public SecurityContextRepository securityContextRepository() {

        return new HttpSessionSecurityContextRepository();
    }


    // Security Filter Chain

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            DaoAuthenticationProvider authenticationProvider,
            SecurityContextRepository securityContextRepository)
            throws Exception {

        http

            .authenticationProvider(authenticationProvider)

            .csrf(csrf -> csrf
                .csrfTokenRepository(
                    new HttpSessionCsrfTokenRepository()))

            .cors(cors -> cors
                .configurationSource(corsConfigurationSource()))

            .securityContext(context -> context
                .securityContextRepository(
                        securityContextRepository)
                .requireExplicitSave(true))

            .sessionManagement(session -> session
                .sessionCreationPolicy(
                        SessionCreationPolicy.IF_REQUIRED))

            .authorizeHttpRequests(auth -> auth

                // Allow CORS Preflight Requests

                .requestMatchers(
                        HttpMethod.OPTIONS, "/**")
                .permitAll()


                // Public Authentication APIs

                .requestMatchers(
                        HttpMethod.POST,
                        "/register",
                        "/login")
                .permitAll()

                .requestMatchers(
                        HttpMethod.GET,
                        "/csrf")
                .permitAll()


                // Public Employee APIs

                .requestMatchers(
                        HttpMethod.GET,
                        "/all-employees",
                        "/single-emp/*",
                        "/search-employee",
                        "/employees/department/*",
                        "/employees/status/*",
                        "/employees/designation",
                        "/employees/paginated")
                .permitAll()


                // Public Dashboard APIs

                .requestMatchers(
                        HttpMethod.GET,
                        "/dashboard/summary",
                        "/dashboard/departments",
                        "/dashboard/status",
                        "/dashboard/recent-employees")
                .permitAll()


                // Admin Employee Management

                .requestMatchers(
                        HttpMethod.POST,
                        "/add-employee")
                .hasRole("ADMIN")

                .requestMatchers(
                        HttpMethod.PUT,
                        "/update-employee/*")
                .hasRole("ADMIN")

                .requestMatchers(
                        HttpMethod.DELETE,
                        "/delete-employee/*")
                .hasRole("ADMIN")


                // Admin User Management

                .requestMatchers(
                        HttpMethod.GET,
                        "/users",
                        "/user/*",
                        "/users/role/*",
                        "/users/count",
                        "/users/count/*")
                .hasRole("ADMIN")

                .requestMatchers(
                        HttpMethod.PUT,
                        "/update-user/*")
                .hasRole("ADMIN")

                .requestMatchers(
                        HttpMethod.DELETE,
                        "/delete/*")
                .hasRole("ADMIN")


                // Authenticated User APIs

                .requestMatchers(
                        HttpMethod.GET,
                        "/me")
                .hasAnyRole("ADMIN", "EMPLOYEE")

                .requestMatchers(
                        HttpMethod.PUT,
                        "/me")
                .hasAnyRole("ADMIN", "EMPLOYEE")

                .requestMatchers(
                        HttpMethod.POST,
                        "/logout")
                .hasAnyRole("ADMIN", "EMPLOYEE")


                // Block Unspecified APIs

                .anyRequest().denyAll()
            )


            // Use Our Custom Logout Controller

            .logout(logout -> logout.disable())


            // Security Exception Handling

            .exceptionHandling(exception -> exception

                .authenticationEntryPoint(
                        (request, response, ex) -> {

                    response.setStatus(401);

                    response.setContentType(
                            "application/json");

                    response.getWriter().write(
                        "{\"status\":401,"
                        + "\"error\":\"Unauthorized\","
                        + "\"message\":\"Please login first\"}");
                })

                .accessDeniedHandler(
                        (request, response, ex) -> {

                    response.setStatus(403);

                    response.setContentType(
                            "application/json");

                    response.getWriter().write(
                        "{\"status\":403,"
                        + "\"error\":\"Forbidden\","
                        + "\"message\":\"Access denied or invalid CSRF token\"}");
                })
            );

        return http.build();
    }


    // CORS Configuration

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();

        configuration.setAllowedOrigins(
                List.of("http://localhost:5173"));

        configuration.setAllowedMethods(
                List.of("GET", "POST", "PUT",
                        "DELETE", "OPTIONS"));

        configuration.setAllowedHeaders(
                List.of("*"));

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
                "/**", configuration);

        return source;
    }
}