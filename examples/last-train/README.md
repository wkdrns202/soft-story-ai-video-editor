# Last Train

[Open the editor guide](../../README.md) · [한국어](#한국어)

**Make the clip offline.** [Download the ZIP](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip), extract it and open `examples/last-train/index.html` in a current desktop version of Chrome or Edge. Keep the files together. Choose **Save MP4**. The page draws the animation from scratch and saves `last-train.mp4` to your downloads. No server, sign-in or package installation is needed for this step.

The preview opens at the midpoint. Drag the slider back or press play to watch the train leave. The two subtitle buttons let you download `en.srt` and `ko.srt`. Preview text stays separate from the video so you can edit it afterward. Your browser needs an H.264 encoder for MP4 export.

**Inside the example.** [scene.js](scene.js) draws the city, train, sky and reflections on a canvas. [encode.js](encode.js) takes the 240 frames in order and packages them as a single video track at 1280 × 720 and 24 fps. The sample has no audio track. [sample.js](sample.js) handles preview playback and saves the two UTF-8 SubRip tracks.

**Play it locally.** Open the MP4 in a player with external subtitle support. Load `en.srt` or `ko.srt` as the subtitle file. If your player looks for a matching name, place a copy of one track beside the video and rename the copy to `last-train.srt`.

**Keep both languages in a single file.** With FFmpeg installed, place `last-train.mp4`, `en.srt` and `ko.srt` in one folder and run the following command there. Use the subtitle menu in a compatible player to switch languages.

```sh
ffmpeg -n -i last-train.mp4 -i en.srt -i ko.srt -map 0:v:0 -map 1:s:0 -map 2:s:0 -c:v copy -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:s:1 language=kor last-train-bilingual.mp4
```

Check the third line at 00:07. In English it reads “I wanted to walk you home.” In Korean it reads “데려다주고 싶어서.” The command leaves the input files intact and stops if the output name already exists.

## 한국어

[편집기 안내](../../README.ko.md) · [편집 요청 예시](../../PROMPTS.md#한국어)

**오프라인에서 영상 만들기** — [ZIP 파일](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip)의 압축을 풉니다. 파일을 같은 폴더에 두고 최신 PC용 Chrome 또는 Edge에서 `examples/last-train/index.html`을 여세요. **MP4 저장**을 누르면 브라우저가 장면을 그려 `last-train.mp4`로 저장합니다. 이 실습에는 서버 연결이나 로그인, 추가 설치가 필요 없습니다. MP4 저장에는 브라우저의 H.264 인코더를 사용합니다.

처음에는 열차가 다리 가운데 오는 5초 장면이 보입니다. 재생 위치를 앞으로 옮기거나 재생 버튼을 눌러 보세요. 미리보기의 글자는 영상에 들어가지 않습니다. 자막이 필요하면 한국어와 영어 중 하나를 골라 SRT 파일을 받으세요.

**예제 구성** — [scene.js](scene.js)가 도시와 열차, 하늘과 수면을 그리고 [encode.js](encode.js)가 240프레임을 가로 1280 × 세로 720, 초당 24프레임의 무음 영상으로 저장합니다. [sample.js](sample.js)는 미리보기와 자막 저장을 담당합니다.

**기기에서 재생하기** — 외부 자막을 지원하는 플레이어에서 영상을 열고 `ko.srt` 또는 `en.srt`를 불러오세요. 같은 이름의 자막을 자동으로 읽는 플레이어라면 자막 파일 하나를 복사해 영상과 같은 폴더에 `last-train.srt`로 저장하세요.

**두 언어를 한 파일에 담기** — FFmpeg가 설치돼 있다면 `last-train.mp4`, `en.srt`, `ko.srt`를 한 폴더에 두고 그 폴더에서 위 명령을 실행하세요. 영상은 다시 인코딩하지 않고 자막 두 개를 선택 가능한 트랙으로 추가합니다. 결과 파일이 이미 있으면 덮어쓰지 않고 멈춥니다.

7초에서 플레이어의 자막 언어를 바꿔 보세요. 한국어로는 “데려다주고 싶어서.”가, 영어로는 “I wanted to walk you home.”이 보입니다.
