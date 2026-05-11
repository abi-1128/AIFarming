package com.aifarm.mentor.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "crops")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Crop {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String category;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String idealSeason;
    private String soilType;
    private Double minTemperature;
    private Double maxTemperature;
    private Double waterRequirement; // in mm
}
