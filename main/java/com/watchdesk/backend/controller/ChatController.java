package com.watchdesk.backend.controller;

import com.watchdesk.backend.model.Incident;
import com.watchdesk.backend.repository.IncidentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import java.util.*;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*") // Crucial pour la connexion avec React
public class ChatController {

    @Autowired
    private IncidentRepository incidentRepo;

    @Autowired
    private RestTemplate restTemplate;

    // TA CLÉ API (Vérifiée)
    private final String GEMINI_API_KEY = "AIzaSyCaI0nhT8tTm0IadKQItBpzYjxT5tgDAjw";

    // URL CORRIGÉE : gemini-2.5-flash (gratuit avec rate limits, remplace le 1.5 obsolète)
    private final String GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + GEMINI_API_KEY;

    @PostMapping("/ask")
    public Map<String, String> askGemini(@RequestBody Map<String, String> payload) {
        try {
            String userMessage = payload.get("message");

            // 1. Récupération du contexte (Derniers incidents)
            List<Incident> recentIncidents = incidentRepo.findAll();
            StringBuilder context = new StringBuilder("Tu es l'assistant IA de WatchDesk. Voici les derniers incidents détectés sur le parc : ");

            recentIncidents.stream()
                    .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                    .limit(3)
                    .forEach(inc -> context.append(String.format("[%s sur le PC %s] ", inc.getDescription(), inc.getPcName())));

            // 2. Construction du Prompt
            String fullPrompt = context.toString() + ". Question de l'utilisateur : " + userMessage;

            // 3. Structure JSON exacte demandée par l'API Google Gemini
            Map<String, Object> textPart = Map.of("text", fullPrompt);
            Map<String, Object> parts = Map.of("parts", List.of(textPart));
            Map<String, Object> contents = Map.of("contents", List.of(parts));

            // 4. Envoi de la requête HTTP
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(contents, headers);

            ResponseEntity<Map> response = restTemplate.postForEntity(GEMINI_URL, entity, Map.class);

            // 5. Extraction sécurisée de la réponse
            if (response.getBody() != null && response.getBody().containsKey("candidates")) {
                List candidates = (List) response.getBody().get("candidates");
                if (!candidates.isEmpty()) {
                    Map firstCandidate = (Map) candidates.get(0);
                    Map content = (Map) firstCandidate.get("content");
                    List partsList = (List) content.get("parts");
                    Map firstPart = (Map) partsList.get(0);

                    String aiReply = (String) firstPart.get("text");
                    return Map.of("reply", aiReply);
                }
            }

            return Map.of("reply", "L'IA a retourné une réponse vide.");

        } catch (Exception e) {
            System.err.println("ERREUR CHATBOT : " + e.getMessage());
            // Retourne l'erreur précise pour pouvoir débugger dans l'interface
            return Map.of("reply", "Erreur de communication : " + e.getMessage());
        }
    }
}