package com.ordo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main Spring Boot Application Entry Point
 * 
 * Starts the Event Planner backend server on http://localhost:8080
 * Serves both REST API endpoints and static frontend files
 */
@SpringBootApplication
public class EventPlannerApplication {

    public static void main(String[] args) {
        SpringApplication.run(EventPlannerApplication.class, args);
        System.out.println("\n✅ Event Planner Server started successfully!");
        System.out.println("📍 Frontend: http://localhost:8080");
        System.out.println("🔌 API: http://localhost:8080/api\n");
    }
}
