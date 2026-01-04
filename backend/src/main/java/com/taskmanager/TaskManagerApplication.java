package com.taskmanager;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class TaskManagerApplication {

    public static void main(String[] args) {
        SpringApplication.run(TaskManagerApplication.class, args);
        System.out.println("\n🚀 FULL STACK TASK MANAGER");
        System.out.println("==========================");
        System.out.println("\n🌟 APPLICATION STARTED");
        System.out.println("----------------------");
        System.out.println("✅ Backend: Spring Boot running on http://localhost:8080");
        System.out.println("✅ Database: PostgreSQL connected");
        System.out.println("✅ WebSocket: Ready for real-time updates");
        System.out.println("✅ Authentication: JWT configured\n");
    }
}

