package com.moonggeul.backend.domain.shortessay.presentation.request;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CheckShortEssayRequest {
	List<String> currentKeywords;
	String content;
}
