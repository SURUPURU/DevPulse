package com.devpulse.recommendation;

import java.util.List;

public record Recommendation(
    String id,
    String title,
    String repository,
    String kind,
    int score,
    String level,
    String summary,
    List<PriorityFactor> factors
) {}
