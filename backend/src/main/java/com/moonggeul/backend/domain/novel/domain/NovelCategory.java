package com.moonggeul.backend.domain.novel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum NovelCategory {
	MON("판타지"),
	TUE("무협"),
	WED("로맨스"),
	THU("스릴러"),
	FRI("일상"),
	SAT("코믹"),
	SUN("포스트 아포칼립스");

	private final String value;
}
