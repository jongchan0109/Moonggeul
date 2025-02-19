package com.moonggeul.backend.domain.shortessay.presentation.response;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public class ShortEssayCheckResponse {
	List<String> validKeywords;
}
