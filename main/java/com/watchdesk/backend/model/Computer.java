package com.watchdesk.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "computers")
@Data
public class Computer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String name;

    private String ip;
    private String username;

    @Column(name = "cpu_usage") // Ajouté
    private String cpuUsage;

    @Column(name = "ram_used_mb") // Ajouté (attention au _mb)
    private Long ramUsedMB;

    @Column(name = "ram_total_mb") // Ajouté
    private Long ramTotalMB;

    private String status;

    @Column(name = "last_seen") // Ajouté
    private LocalDateTime lastSeen;
}