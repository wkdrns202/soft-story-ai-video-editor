# Soft Story — 대화로 편집하는 무료 영상 편집기

**Soft Story에서는 AI에게 원하는 편집을 말로 설명하고, 제안을 확인한 뒤 적용하거나 되돌릴 수 있습니다.** 내레이션 한 줄을 고치면 그 문장만 다시 녹음할 수 있고, 뒤에 이어지는 음성과 자막은 새 길이에 맞춰 함께 움직입니다.

**[영상 편집기 열기](https://softstoryaudio.com/studio/edit?utm_source=github&utm_medium=referral&utm_campaign=edit01&utm_content=ko)** · [실습 파일 내려받기](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip) · [English](README.md)

[![막차. 노을 진 강 위로 열차가 지나가는 동안 세 줄의 한국어 대화가 나타납니다.](assets/last-train-ko.gif)](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip)

*막차* · 10초. 미리보기는 가로로 길게 잘라 자막을 넣었습니다. [오프라인 실습 파일](examples/last-train/README.md#한국어)에서 만든 원본 MP4에는 소리와 자막이 없습니다. [한국어 자막](examples/last-train/ko.srt) · [영어 자막](examples/last-train/en.srt)

## 첫 편집 해 보기

1. [실습 파일](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip)의 압축을 풉니다. PC용 Chrome이나 Edge에서 `examples/last-train/index.html`을 열고 **MP4 저장**을 누르세요. [웹 편집기](https://softstoryaudio.com/studio/edit?utm_source=github&utm_medium=referral&utm_campaign=edit01&utm_content=ko_start)에 로그인한 뒤 `last-train.mp4`를 추가합니다.
2. 영상을 선택하고 열차가 다리 한가운데 오는 **5초**에서 멈춥니다. 위쪽 말풍선을 눌러 다음 문장을 보냅니다.

   > 선택한 영상을 지금 재생 위치에서 둘로 나눠 줘.

3. 제안을 확인하고 **적용하기**를 누릅니다. 5초짜리 장면 두 개로 나뉩니다. **실행 취소**를 눌러 원래 장면으로 돌아갑니다.
4. **자막 → 자막 파일 가져오기 (SRT)**에서 `ko.srt` 또는 `en.srt`를 고르고 **자막만**을 누릅니다. 대사가 나오는 시점을 확인하고 MP4로 저장합니다.

직접 자르기와 자막 가져오기로도 같은 결과를 만들 수 있습니다. 기본 편집과 MP4 내보내기는 무료입니다. AI 채팅은 로그인 후 공용 크레딧이 남아 있을 때 이용할 수 있습니다. 음성 생성과 더빙에는 크레딧이 듭니다. [요금과 이용 조건](https://softstoryaudio.com/pricing)

## 마지막 한마디로 결말 바꾸기

마지막 자막을 선택하고 채팅에 다음과 같이 요청하세요.

> 선택한 자막을 “너 기다리고 있었어.”로 바꿔 줘.

이렇게 하면 화면에 보이는 글자가 바뀝니다. **녹음한 대사**도 바꾸려면 목소리 탭에서 해당 원고를 고치고, 필요한 크레딧을 확인한 뒤 그 문장만 다시 만듭니다.

- **글로 목소리 만들기** — 새 프로젝트에 영상을 넣고 자막 파일을 가져올 때 **목소리도 만들기**를 선택합니다. 원고 언어를 지원하는 목소리를 고르고 대사 세 줄과 예상 크레딧을 확인한 뒤 생성하세요.
- **녹음된 영상 더빙하기** — [AI 영상 더빙/번역](https://softstoryaudio.com/studio/dub?utm_source=github&utm_medium=referral&utm_campaign=edit01&utm_content=ko_dub)에 사용 권한이 있고 대사가 녹음된 영상을 올리세요. 대사를 번역하고 문장별로 목소리와 자막을 다듬을 수 있습니다.

## 저장소 구성

이 저장소에는 실습용 [애니메이션 코드](examples/last-train/scene.js), [MP4 저장 코드](examples/last-train/encode.js), 두 언어의 자막, [편집 요청 예시](PROMPTS.md#한국어), [오프라인 재생 방법](examples/last-train/README.md#한국어)이 있습니다. 편집기는 웹에서 이용합니다. 서비스 소스와 AI 모델은 비공개입니다.

기본 편집은 원본 영상을 기기에 둔 채 진행합니다. 영상 더빙은 원본을 업로드해야 합니다. 무료 플랜의 AI 음성은 개인·비상업 용도로 사용할 수 있으며, 공유 시 [이용약관](https://softstoryaudio.com/terms)에 따라 출처를 표시해야 합니다.

[문제 제보](https://github.com/wkdrns202/soft-story-ai-video-editor/issues/new/choose)에는 예제 이름과 재생 시각을 적어 주세요. 공개 글에 개인 영상, 음성, 계정 정보는 올리지 마세요.
