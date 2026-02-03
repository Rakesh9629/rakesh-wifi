package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "feedback")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String userName;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false, length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    private FeedbackType feedbackType;

    @Enumerated(EnumType.STRING)
    private Rating rating;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    private Status status = Status.PENDING;

    public enum FeedbackType { 
        BUG_REPORT, 
        FEATURE_REQUEST, 
        GENERAL_FEEDBACK, 
        NETWORK_ISSUE, 
        PERFORMANCE_ISSUE 
    }

    public enum Rating { 
        EXCELLENT, 
        GOOD, 
        AVERAGE, 
        POOR, 
        VERY_POOR 
    }

    public enum Status { 
        PENDING, 
        REVIEWED, 
        RESOLVED 
    }
}
