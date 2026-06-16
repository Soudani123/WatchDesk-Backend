package com.watchdesk.backend.service;

import com.watchdesk.backend.dto.AgentReportDTO;
import com.watchdesk.backend.model.Computer;
import com.watchdesk.backend.model.Incident;
import com.watchdesk.backend.repository.ComputerRepository;
import com.watchdesk.backend.repository.IncidentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AgentService {

    @Autowired
    private ComputerRepository computerRepo;

    @Autowired
    private IncidentRepository incidentRepo;

    @Transactional
    public void processReport(AgentReportDTO data) {
        // 1. Mettre à jour l'ordinateur
        Computer pc = computerRepo.findByName(data.getPcName())
                .orElse(new Computer());

        pc.setName(data.getPcName());
        pc.setUsername(data.getUsername());
        pc.setCpuUsage(data.getCpuUsage());
        pc.setRamUsedMB(data.getRamUsedMB());
        pc.setRamTotalMB(data.getRamTotalMB());
        pc.setStatus(data.getStatus());
        pc.setLastSeen(LocalDateTime.now());

        if (pc.getIp() == null) {
            pc.setIp("192.168.1." + (int)(Math.random() * 200 + 1));
        }

        computerRepo.save(pc);

        // 2. Créer les incidents (avec anti-doublon amélioré)
        if (data.getIncidents() != null) {
            for (AgentReportDTO.IncidentDTO inc : data.getIncidents()) {

                // Extrait le "type" de problème depuis la description
                // Ex: "RAM faible (977MB)" → "RAM faible"
                String problemType = extractProblemType(inc.getDescription());

                // Vérifie si un incident similaire existe (même PC + même type)
                boolean exists = incidentRepo.existsSimilarIncident(
                        data.getPcName(),
                        problemType,
                        LocalDateTime.now().minusMinutes(30)
                );

                if (!exists) {
                    Incident incident = new Incident();
                    incident.setMachine(data.getMachineName());
                    incident.setPcName(data.getPcName());
                    incident.setSeverity(inc.getSeverity());
                    incident.setDescription(inc.getDescription());
                    incident.setStatus("Nouveau");
                    incident.setCreatedAt(LocalDateTime.now());

                    incidentRepo.save(incident);
                    System.out.println("✅ Nouvel incident créé : " + inc.getDescription());
                } else {
                    System.out.println("⏭️ Incident ignoré (doublon) : " + problemType + " sur " + data.getPcName());
                }
            }
        }
    }

    /**
     * Extrait le type de problème depuis la description
     * "RAM faible (977MB)" → "RAM faible"
     * "CPU 98%" → "CPU"
     * "Disque C: critique" → "Disque"
     */
    private String extractProblemType(String description) {
        if (description == null) return "";

        // Supprime tout ce qui est entre parenthèses
        int parenthesisIndex = description.indexOf('(');
        if (parenthesisIndex > 0) {
            return description.substring(0, parenthesisIndex).trim();
        }

        // Supprime les pourcentages
        int percentIndex = description.indexOf('%');
        if (percentIndex > 0) {
            return description.substring(0, percentIndex).trim();
        }

        // Premier mot comme fallback
        String[] words = description.split(" ");
        return words.length > 0 ? words[0] : description;
    }

    public boolean validateApiKey(String key) {
        return "watchdesk-secret-key-2026".equals(key);
    }
}