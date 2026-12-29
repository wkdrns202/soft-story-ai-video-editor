'use strict';
(() => {
  const q = (id) => document.getElementById(id);
  const scene = window.LastTrain;
  const ctx = q('view').getContext('2d', { alpha: false });
  const str = {
    en: {
      label: 'Editing exercise',
      title: 'Last Train',
      view: 'An orange train crosses a bridge at sunset.',
      preview: 'Caption preview',
      off: 'Off',
      make: 'Get the source files',
      lead: 'Make a silent clip on this device. Captions stay in separate files so you can edit them.',
      save: 'Save MP4',
      lesson: 'Try a cut at 00:05',
      steps:
        'Open your MP4 in the editor. Select the clip, pause at five seconds and ask in chat.',
      ask: 'Split the selected clip at the playhead.',
      open: 'Open editor',
      foot: 'The exercise runs offline. The web editor opens separately. AI chat requires sign-in and credits.',
      frame: 'Frame',
      play: 'Play',
      pause: 'Pause',
      ready: 'For MP4 export, use desktop Chrome or Edge.',
      done: 'Your MP4 is ready. Check your downloads.',
      rendering: 'Drawing frames',
      fail: 'Could not save the video. Try an up-to-date desktop Chrome or Edge with H.264 encoding enabled.',
    },
    ko: {
      label: '영상 편집 실습',
      title: '막차',
      view: '노을 진 다리 위를 주황색 열차가 지나갑니다.',
      preview: '자막 미리보기',
      off: '끄기',
      make: '실습 파일 받기',
      lead: '이 기기에서 무음 영상을 만듭니다. 자막은 직접 고칠 수 있게 별도 파일로 저장합니다.',
      save: 'MP4 저장',
      lesson: '5초에서 영상 자르기',
      steps: '편집기에 MP4를 넣고 영상을 선택하세요. 5초에서 멈춘 뒤 채팅에 요청을 적어 보세요.',
      ask: '선택한 영상을 지금 재생 위치에서 둘로 나눠 줘.',
      open: '편집기 열기',
      foot: '실습 파일은 인터넷 연결 없이 만들 수 있습니다. 웹 편집기는 새 창에서 열립니다. AI 채팅을 이용하려면 로그인과 크레딧이 필요합니다.',
      frame: '프레임',
      play: '재생',
      pause: '일시 정지',
      ready: 'MP4 저장은 PC용 Chrome 또는 Edge를 권장합니다.',
      done: '영상을 만들었습니다. 다운로드 목록을 확인하세요.',
      rendering: '장면 그리는 중',
      fail: '저장하지 못했습니다. H.264 인코딩이 가능한 최신 PC용 Chrome이나 Edge에서 다시 시도하세요.',
    },
  };
  const cues = [
    [6, 66, 'Did you catch the last train?', '막차 탔어?'],
    [78, 138, 'No. I let it go.', '아니. 그냥 보냈어.'],
    [156, 231, 'I wanted to walk you home.', '데려다주고 싶어서.'],
  ];
  let lang = navigator.language.startsWith('ko') ? 'ko' : 'en',
    track = lang,
    n = 120,
    playing = false,
    raf = null,
    busy = false,
    progress = 0,
    state = 'ready';
  function draw(i) {
    n = i;
    ctx.drawImage(scene.render(n), 0, 0);
    const cue = cues.find(([a, b]) => a <= n && n < b);
    q('sub').textContent = cue && track !== 'off' ? cue[track === 'en' ? 2 : 3] : '';
    q('sub').lang = track === 'off' ? lang : track;
    q('seek').value = n;
    q('now').value = (n / scene.fps).toFixed(2).padStart(5, '0');
  }
  function controls() {
    const t = str[lang];
    q('play').setAttribute('aria-label', playing ? t.pause : t.play);
    q('playicon').setAttribute(
      'd',
      playing ? 'M4 3H8V17H4Z M12 3H16V17H12Z' : 'M5 3L17 10L5 17Z',
    );
    q('state').textContent = busy
      ? t.rendering + ' · ' + Math.round(progress * 100) + '%'
      : t[state];
    q('state').classList.toggle('warn', state === 'fail' && !busy);
    q('save-text').textContent = t.save;
    q('save').disabled = q('seek').disabled = q('play').disabled = busy;
  }
  function showTrack(next) {
    track = next;
    for (const [id, l] of [
      ['track-en', 'en'],
      ['track-ko', 'ko'],
      ['off', 'off'],
    ])
      q(id).setAttribute('aria-pressed', String(l === track));
    draw(n);
  }
  function localize(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.title = str[lang].title + ' · Soft Story';
    for (const item of document.querySelectorAll('[data-copy]'))
      item.textContent = str[lang][item.dataset.copy];
    for (const l of ['en', 'ko']) q(l).setAttribute('aria-pressed', String(l === lang));
    for (const [id, key] of [
      ['view', 'view'],
      ['seek', 'frame'],
      ['tracks', 'preview'],
    ])
      q(id).setAttribute('aria-label', str[lang][key]);
    showTrack(next);
    controls();
  }
  function stop() {
    playing = false;
    cancelAnimationFrame(raf);
    controls();
  }
  q('play').onclick = () => {
    if (playing) {
      stop();
      return;
    }
    if (n === scene.count - 1) draw(0);
    playing = true;
    controls();
    const base = performance.now() - (1000 * n) / scene.fps;
    const step = (now) => {
      if (!playing) return;
      const i = Math.min(
        scene.count - 1,
        Math.max(0, Math.floor(((now - base) * scene.fps) / 1000)),
      );
      if (i !== n) draw(i);
      if (i === scene.count - 1) {
        stop();
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  q('seek').oninput = (e) => {
    stop();
    draw(Number(e.target.value));
  };
  for (const l of ['en', 'ko']) {
    q(l).onclick = () => localize(l);
    q('track-' + l).onclick = () => showTrack(l);
  }
  q('off').onclick = () => showTrack('off');
  q('save').onclick = async () => {
    if (busy) return;
    stop();
    busy = true;
    progress = 0;
    controls();
    try {
      const blob = await window.saveTrainMovie(scene, (x) => {
        progress = x;
        controls();
      });
      const link = document.createElement('a');
      link.download = 'last-train.mp4';
      const url = URL.createObjectURL(blob);
      link.href = url;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      state = 'done';
    } catch (e) {
      state = 'fail';
      console.warn(e.message);
    } finally {
      busy = false;
      draw(n);
      controls();
    }
  };

  // Local file links can navigate instead of downloading. Use the preview frames as the timing source.
  function stamp(frame) {
    const ms = Math.round((1000 * frame) / scene.fps);
    return (
      '00:00:' +
      String(Math.floor(ms / 1000)).padStart(2, '0') +
      ',' +
      String(ms % 1000).padStart(3, '0')
    );
  }
  for (const a of document.querySelectorAll('a[download]')) {
    const col = a.lang === 'ko' ? 3 : 2;
    const text =
      cues
        .map((cue, i) => [i + 1, stamp(cue[0]) + ' --> ' + stamp(cue[1]), cue[col]].join('\n'))
        .join('\n\n') + '\n';
    a.href = URL.createObjectURL(
      new Blob([text], { type: 'application/x-subrip;charset=utf-8' }),
    );
  }
  localize(lang);
})();
