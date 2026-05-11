package com.aifarm.mentor.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "soil_reports")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SoilReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private Double ph;
    private Double nitrogen;
    private Double phosphorus;
    private Double potassium;
    private Double moisture;
    
    private LocalDateTime timestamp;
    
    @Column(columnDefinition = "TEXT")
    private String aiRecommendation;
}
