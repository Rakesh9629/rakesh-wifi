package com.examly.springapp.repository;

import com.examly.springapp.model.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByStatus(Feedback.Status status);
    List<Feedback> findByFeedbackType(Feedback.FeedbackType feedbackType);
    List<Feedback> findByRating(Feedback.Rating rating);
}
