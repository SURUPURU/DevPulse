package com.devpulse.recommendation;

import java.util.Comparator;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {
    private final PriorityScoringService scoringService;

    public RecommendationController(PriorityScoringService scoringService) {
        this.scoringService = scoringService;
    }

    @GetMapping("/demo")
    public List<Recommendation> demo() {
        return List.of(
            scoringService.score("PR #142", "Fix payment webhook retry handling", "checkout-service", "Pull request", 35, 25, 19, 0, 15),
            scoringService.score("#89", "Resolve token refresh race condition", "auth-platform", "Issue", 0, 0, 22, 30, 18),
            scoringService.score("PR #136", "Add request tracing to worker jobs", "checkout-service", "Pull request", 0, 28, 18, 10, 15),
            scoringService.score("#74", "Document local development setup", "developer-portal", "Issue", 0, 0, 18, 10, 15)
        ).stream().sorted(Comparator.comparingInt(Recommendation::score).reversed()).toList();
    }
}
