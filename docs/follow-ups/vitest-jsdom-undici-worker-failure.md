# bun run test 실행 시 모든 Vitest 워커가 시작 단계에서 실패한다

**Symptom**: `bun run test`(Vitest)를 실행하면 테스트가 하나도 실행되지 않고, 모든 테스트 파일에서 워커 시작 자체가 실패한다. 파일당 "Failed to start forks worker" 에러가 발생하며 전체 결과는 "no tests / 4 errors"로 끝난다.

**Observed evidence**: 저장소 루트에서 `bun run test` 실행 시 4개 테스트 파일 모두에서 `TypeError: webidl.util.markAsUncloneable is not a function`가 발생한다. 스택은 `node_modules/undici/lib/web/cache/cachestorage.js:20` → `node_modules/undici/index.js:179` → `node_modules/jsdom/lib/api.js:12` 경로를 통해 올라온다. `git stash`로 이번 세션에서 추가한 변경 사항을 모두 제거하고 원래 커밋(05c65fb) 상태로 되돌린 뒤 다시 실행해도 동일하게 4개 에러가 재현되어, 이번 세션에서 만든 코드나 테스트가 원인이 아님을 확인했다.

**Suspected cause**: 현재 devDependencies에 고정된 jsdom(`^30.0.1`)이 내부적으로 요구하는 undici 버전과, 실제 실행 중인 Bun/Node 런타임의 Web API(webidl) 구현 사이에 호환되지 않는 조합이 설치되어 있는 것으로 추정된다.

**What was tried**: `git stash`를 이용한 원인 격리만 수행해 "이번 작업 이전부터 있던 환경 문제"라는 점만 확인했다. jsdom/undici 버전 변경이나 Node/Bun 런타임 조정 같은 실제 수정은 이번 스펙 범위 밖이라 시도하지 않았다.

**Proposed next step**: jsdom 또는 undici 패키지 버전을 현재 Bun/Node 런타임과 호환되는 조합으로 올리거나 고정한다. `vitest.config.mts`의 `environment` 설정과 `package.json`의 jsdom 버전 고정 여부를 먼저 점검하는 것으로 시작한다.
