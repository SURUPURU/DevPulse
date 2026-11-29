package com.devpulse.recommendation;

import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PriorityScoringService {

    public Recommendation score(
        String id, String title, String repository, String kind,
        int ciFailure, int reviewWaiting, int age, int severity, int activity
    ) {
        List<PriorityFactor> factors = new ArrayList<>();
        add(factors, "CI failure", ciFailure, "A failing workflow can block safe delivery.");
        add(factors, "Review waiting", reviewWaiting, "A teammate is waiting for review.");
        add(factors, "Age", age, "The item has remained open and may be getting stale.");
        add(factors, "Severity", severity, "The issue has a higher reported severity.");
        add(factors, "Repository activity", activity, "The repository has active development.");

        int score = factors.stream().mapToInt(PriorityFactor::points).sum();
        score = Math.min(100, Math.max(0, score));
        String level = score >= 85 ? "Critical" : score >= 65 ? "High" : score >= 40 ? "Medium" : "Low";
        String summary = factors.isEmpty()
            ? "No urgency signals were provided."
            : "Ranked using " + factors.size() + " visible signals. Each contribution is shown below.";

        return new Recommendation(id, title, repository, kind, score, level, summary, List.copyOf(factors));
    }

    private void add(List<PriorityFactor> factors, String label, int points, String explanation) {
        if (points < 0 || points > 100) {
            throw new IllegalArgumentException("Factor points must be between 0 and 100: " + label);
        }
        if (points > 0) factors.add(new PriorityFactor(label, points, explanation));
    }
}
