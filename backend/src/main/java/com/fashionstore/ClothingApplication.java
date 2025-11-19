package com.fashionstore;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.fashionstore.repository")
@EntityScan(basePackages = "com.fashionstore.entity")
public class ClothingApplication {
    public static void main(String[] args) {
        SpringApplication.run(ClothingApplication.class, args);
    }
}




















