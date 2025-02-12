package com.moonggeul.backend.domain.asset.keyword.domain;

import com.moonggeul.backend.domain.asset.keyword.domain.vo.KeywordInfoVo;
import com.moonggeul.backend.global.database.BaseEntity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "keywrods")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Getter
public class Keyword extends BaseEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "keyword_id")
	private Long id;

	private String word;

	public Keyword(String word) {
		this.word = word;
	}

	public KeywordInfoVo getKeywordInfo() {
		return new KeywordInfoVo(id, word);
	}
}
