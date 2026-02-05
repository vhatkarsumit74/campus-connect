package com.aura.connectcampus.colleges;

import com.aura.connectcampus.colleges.dto.CollegeSummaryDto;
import com.aura.connectcampus.common.Exam;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EligibilityService {

    private final CutoffRepository cutoffRepository;

    @Transactional(readOnly = true)
    public List<CollegeSummaryDto> searchEligible(Exam exam, short year, BigDecimal studentPercentile) {
        List<College> colleges = cutoffRepository.findEligible(exam, year, studentPercentile);
        // Map to DTOs within the transaction to access lazy collections
        return colleges.stream().map(CollegeMapper::toSummary).toList();
    }
}
