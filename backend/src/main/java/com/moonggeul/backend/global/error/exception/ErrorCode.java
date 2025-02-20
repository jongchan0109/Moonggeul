package com.moonggeul.backend.global.error.exception;

import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
@AllArgsConstructor
public enum ErrorCode {

    /* 400 */
    NOT_NULL_TOKEN(400, "토큰 값이 NULL일 수 없습니다"),
    MISMATCH_USER_OAUTH_ID(400, "유저의  OAuth ID값이 토큰 ID 값과 일치하지 않습니다"),
    DUPLICATED_NICKNAME(400,"중복된 작가명입니다." ),
    ALREADY_FOLLOWING(400,"이미 팔로우한 상대입니다," ),
    CANNOT_FOLLOW_SELF(400, "자기 자신을 팔로우할 수 없습니다."),
    NOT_FOLLOWING(400, "팔로우를 하지 않았습니다."),
    ESSAY_NOT_HOST(400, "장필의 주인이 아닙니다"),
    SHORT_ESSAY_DELETION_PERMISSION(400, "단필을 삭제할 권한이 없습니다."),
    SHORT_ESSAY_COMMENT_DELETION_PERMISSION(400, "단필의 댓글을 삭제할 권한이 없습니다."),
    SHORT_ESSAY_ALREADY_LIKED(400,"단필에 이미 좋아요를 누르셨습니다." ),
    SHORT_ESSAY_NOT_LIKED(400, "단필에 좋아요를 누르지 않으셨습니다."),
    ESSAY_COMMENT_NOT_HOST(400, "장필 댓글의 주인이 아닙니다"),
    NOVEL_COMMENT_NOT_HOST(400, "연필 댓글의 주인이 아닙니다"),
    PARAGRAPH_NOT_OWNER(400, "문단의 작성자가 아닙니다."),
    PARAGRAPH_IS_FINALIZED(400, "문단이 이미 작성 되었습니다."),
    PARAGRAPH_IS_CLOSED(400, "문단 작성 시간이 종료되었습니다."),
    PARAGRAPH_ALREADY_LIKED(400, "문단에 이미 좋아요를 눌렀습니다."),
    PARAGRAPH_NOT_LIKED(400, "문단에 좋아요를 누르지 않았습니다."),
    NOVEL_IS_END(400, "연필 작성 시간이 완료되었습니다."),
    NOTIFICATION_NOT_OWNER(400, "사용자의 알림이 아닙니다."),
    PARAGRAPH_TIME_END(400,"문단 작성 시간이 아닙니다." ),

    /* 401 UNAUTHORIZED : 인증되지 않은 사용자 */
    INVALID_TOKEN(401, "토큰이 유효하지 않습니다."),
    EXPIRED_TOKEN(401, "토큰이 만료되었습니다."),

    /* 403 UNAUTHORIZED : 인가되지 않은 사용자 */
    REFRESH_TOKEN_EXPIRED_TOKEN(HttpStatus.FORBIDDEN.value(),"refreshToken 만료."),
    NECESSARY_LOGIN(403,"로그인이 반드시 필요한 서비스입니다"),

    /* 404 NOT_FOUND : Resource를 찾을 수 없음 */
    USER_NOT_FOUND(404, "사용자를 찾을 수 없습니다."),
    ESSAY_DRAFT_NOT_FOUND(404, "임시 저장된 장필이 없습니다."),
    ESSAY_NOT_FOUND(404, "장필을 찾을 수 없습니다"),
    SHORT_ESSAY_NOT_FOUND(404, "단필을 찾을 수 없습니다."),
    ESSAY_COMMENT_NOT_FOUND(404, "단필의 댓글을 찾을 수 없습니다."),
    NOVEL_COMMENT_NOT_FOUND(404, "연필의 댓글을 찾을 수 없습니다."),
    ESSAY_LIKE_NOT_FOUND(404, "장필 좋아요를 찾을 수 없습니다"),
    ESSAY_LIKE_ALREADY_EXISTS(404, "이미 좋아요를 누른 상태 입니다"),
    NOVEL_LIKE_ALREADY_EXISTS(404, "소설에 이미 좋아요를 누른 상태 입니다"),
    NOVEL_LIKE_NOT_FOUND(404, "연필 좋아요를 찾을 수 없습니다"),
    SENTENCE_NOT_FOUND(404, "문장을 찾을 수 없습니다"),
    PHRASE_NOT_FOUND(404, "오늘의 문장을 찾을 수 없습니다"),
    BAD_FILE_EXTENSION(404,  "FILE extension error"),
    FILE_EMPTY(404,  "FILE empty"),
    FILE_UPLOAD_FAIL(404,  "FILE upload fail"),
    FILE_OVER_SIZE(404,  "FILE 크기가 10mb를 초과 하였습니다"),
    PROFILE_IMAGE_NOT_FOUND(404,  "프로필 이미지를 찾을 수 없습니다"),
    BAD_PROFILE_PATH(404,  "profile path error"),
    NOVEL_NOT_FOUND(404, "연필을 찾을 수 없습니다."),
    PARAGRAPH_NOT_FOUND(404, "문단을 찾을 수 없습니다."),

    /* 500 */
    INTERNAL_SERVER_ERROR(500,"서버 에러"),
    NO_SUCH_PUBLIC_KEY(500, " kid 값이 일치하는 데이터가 없습니다."),
    NO_SUCH_RSA_ALGORITHM(500, "RSA 암호화 알고리즘을 지원하지 않는 환경입니다.");
    private final int status;
    private final String reason;
}