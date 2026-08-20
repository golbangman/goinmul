# 실시간 웹 검색 + AI로 최신 밈/신조어 문제를 생성하고 싶다

**Symptom**: 사용자가 "인터넷에서 실시간으로 유행하는 최신 밈/신조어를 웹 검색 + AI로 자동 생성해서 문제은행에 추가하고 싶다"고 요청했다. 이 저장소에는 `ANTHROPIC_API_KEY` 환경 변수가 설정되어 있지 않고 `ant` CLI도 설치되어 있지 않아, 지금 구현하더라도 이 세션에서 실제로 호출해 검증할 방법이 없었다.

**Observed evidence**: `echo $ANTHROPIC_API_KEY`가 빈 값을 반환했고, `command -v ant`도 실패했다(`ant CLI not installed`). 사용자에게 "지금 키를 제공해서 구현" vs "20문제 기본 자원으로 마무리"를 물었을 때, 후자를 선택했다 — 오프라인에서도 항상 동작해야 한다는 요구사항 때문에, [lib/generation-quiz.ts](../../lib/generation-quiz.ts)의 `QUESTION_BANK` 20문항(정적 데이터, 네트워크 불필요)을 기본 자원으로 유지하기로 확정했다.

**Suspected cause**: 해당 없음(기능 미구현 상태, 결함 아님). 필요한 것은 API 인증 정보 확보뿐이다.

**What was tried**: `ANTHROPIC_API_KEY`/`ant auth status` 확인만 수행했고, 실제 웹 검색+AI 호출 코드는 작성하지 않았다.

**Proposed next step**: 온라인일 때만 동작하는 보강 레이어로 구현한다. Next.js Route Handler(예: `app/api/questions/route.ts`)에서 서버 사이드로 Claude API(`web_search` 툴 + Claude 모델)를 호출해 최신 밈·신조어 문제·정답 쌍을 생성하고, 클라이언트는 온라인이고 이 호출이 성공했을 때만 `QUESTION_BANK`에 병합한다. 오프라인이거나 호출이 실패하면 지금처럼 정적 20문항만으로 폴백한다. 구현을 재개하려면 먼저 `ANTHROPIC_API_KEY`를 환경 변수로 받아야 한다.
