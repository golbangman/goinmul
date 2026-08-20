# 새로 쓰기 시작한 Tailwind 유틸리티 클래스가 dev 서버에 바로 반영되지 않는다

**Symptom**: 오래 켜둔 `next dev`(Turbopack) 세션에서, 이전에 한 번도 쓰지 않았던 Tailwind 유틸리티 클래스(예: `h-48`, `w-48`, `h-[27rem]` 같은 임의값)를 컴포넌트에 새로 추가하면, 파일 저장 후 페이지를 새로고침하거나 다시 요청을 보내도 해당 클래스가 컴파일된 CSS에 포함되지 않는다. 그 결과 브라우저에서는 해당 스타일이 적용되지 않은 채로 렌더링된다(예: 고정 크기를 주려 한 이미지가 컨테이너 전체 너비를 채우며 원본 비율대로 늘어남).

**Observed evidence**: `.next/dev/static/chunks/[root-of-the-server]__0etfe4x._.css`를 직접 grep해보면 이미 저장한 소스 코드에 있는 `w-48`/`h-48`/`27rem` 문자열이 빌드된 CSS에 전혀 없음을 확인했다(`grep -c` 결과 0). `curl http://localhost:3000/`으로 페이지를 다시 요청해도 값이 그대로 0이었다. 반면 `preview_stop` 후 `preview_start`로 dev 서버 프로세스를 완전히 재시작하고 나서 같은 `curl` 요청을 한 번 더 보내면, 곧바로 해당 클래스가 CSS에 포함되고(`grep -c` 결과 1 이상) 브라우저에서도 즉시 정상 반영됐다. 이 문제는 이번 세션에서 두 번(`h-48`/`w-48` 도입 시, `h-[27rem]`/`w-[27rem]` 도입 시) 재현됐다.

**Suspected cause**: Turbopack의 Tailwind CSS 스캔이 아주 오래 떠 있는 dev 프로세스에서 "이 프로젝트에서 처음 쓰이는" 유틸리티 클래스를 파일 변경 감지(HMR)만으로는 다시 스캔하지 않고, 프로세스를 새로 띄울 때 수행하는 초기 전체 스캔에서만 포착하는 것으로 추정된다(확정되지 않음, Next.js/Turbopack 자체의 특성일 가능성).

**What was tried**: `curl`로 페이지를 재요청하거나 브라우저에서 `location.reload()`만 하는 것으로는 해결되지 않았다. `preview_stop` → `preview_start`로 dev 서버 프로세스를 완전히 재시작한 뒤에는 즉시 해결됐다.

**Proposed next step**: 이 저장소에서 새로운(그 세션에서 처음 쓰는) Tailwind 유틸리티 클래스를 추가했는데 브라우저에 반영되지 않으면, 우선 `.next/dev/static/chunks/[root-of-the-server]__0etfe4x._.css`에 해당 클래스 값이 실제로 포함됐는지 grep으로 확인하고, 없다면 코드를 더 의심하기 전에 dev 서버를 재시작(`preview_stop` 후 `preview_start`)해서 문제가 사라지는지부터 확인한다. 재현이 잦다면 Next.js/Turbopack 버전 업그레이드나 이슈 트래커 확인이 필요할 수 있다.
