package com.watchdesk.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "incidents")
@Data
public class Incident {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String machine;
    private String pcName;
    private String severity;
    private String description;
    private String status;

    private LocalDateTime createdAt;
    private LocalDateTime resolvedAt;
}