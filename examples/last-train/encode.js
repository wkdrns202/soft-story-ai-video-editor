// A small, single-track MP4 writer for this fixed-length, silent example.
// Input is the drawing in scene.js. This exercise never opens user files.
'use strict';
window.saveTrainMovie = (() => {
  const bytes = (...n) => Uint8Array.of(...n);
  const u16 = (n) => bytes(n >>> 8, n);
  const u32 = (n) => bytes(n >>> 24, n >>> 16, n >>> 8, n);
  const blank = (n) => new Uint8Array(n);
  const ascii = (s) => new TextEncoder().encode(s);
  function join(...parts) {
    const dst = blank(parts.reduce((size, part) => size + part.byteLength, 0));
    let pos = 0;
    for (const part of parts) {
      dst.set(part, pos);
      pos += part.byteLength;
    }
    return dst;
  }
  const box = (type, ...parts) =>
    join(u32(8 + parts.reduce((sum, p) => sum + p.length, 0)), ascii(type), ...parts);
  const full = (type, flags, ...rest) => box(type, u32(flags), ...rest);
  const one = u32(65536);
  const matrix = join(one, blank(12), one, blank(12), u32(0x40000000));
  function movie(s, frames, avcc) {
    // Constant frame rate. Store all samples as one chunk and place metadata first.
    const n = frames.length;
    const duration = u32(n * 1000),
      timescale = u32(s.fps * 1000);
    const ftyp = box('ftyp', ascii('isom'), u32(512), ascii('isomiso2avc1mp41'));
    const mvhd = full(
      'mvhd',
      0,
      blank(8),
      timescale,
      duration,
      one,
      u16(256),
      blank(10),
      matrix,
      blank(24),
      u32(2),
    );
    const tkhd = full(
      'tkhd',
      7,
      blank(8),
      u32(1),
      blank(4),
      duration,
      blank(16),
      matrix,
      u32(s.width * 65536),
      u32(s.height * 65536),
    );
    const mdhd = full('mdhd', 0, blank(8), timescale, duration, u16(0x55c4), blank(2));
    const hdlr = full('hdlr', 0, blank(4), ascii('vide'), blank(12), ascii('VideoHandler\0'));
    const vmhd = full('vmhd', 1, blank(8));
    const dinf = box('dinf', full('dref', 0, u32(1), full('url ', 1)));
    const avc1 = box(
      'avc1',
      blank(6),
      u16(1),
      blank(16),
      u16(s.width),
      u16(s.height),
      u32(72 * 65536),
      u32(72 * 65536),
      blank(4),
      u16(1),
      blank(32),
      u16(24),
      u16(65535),
      box('avcC', avcc),
    );
    const keys = frames.flatMap((f, i) => (f.key ? [u32(i + 1)] : []));
    const stsd = full('stsd', 0, u32(1), avc1);
    const stts = full('stts', 0, u32(1), u32(n), u32(1000));
    const stss = full('stss', 0, u32(keys.length), ...keys);
    const stsz = full('stsz', 0, u32(0), u32(n), ...frames.map((f) => u32(f.data.length)));
    const stsc = full('stsc', 0, u32(1), u32(1), u32(n), u32(1));
    function metadata(offset) {
      const stco = full('stco', 0, u32(1), u32(offset));
      const stbl = box('stbl', stsd, stts, stss, stsc, stsz, stco);
      const minf = box('minf', vmhd, dinf, stbl);
      return box('moov', mvhd, box('trak', tkhd, box('mdia', mdhd, hdlr, minf)));
    }
    const moov = metadata(ftyp.length + metadata(0).length + 8);
    const mdat = box('mdat', ...frames.map((f) => f.data));
    return new Blob([ftyp, moov, mdat], { type: 'video/mp4' });
  }
  return async function save(scene, progress) {
    if (!('VideoEncoder' in window) || !('VideoFrame' in window)) throw Error('No WebCodecs');
    const cfg = {
      codec: 'avc1.42001f',
      avc: { format: 'avc' },
      width: scene.width,
      height: scene.height,
      bitrate: 4500000,
      framerate: scene.fps,
      latencyMode: 'realtime',
      hardwareAcceleration: 'prefer-software',
    };
    if (!(await VideoEncoder.isConfigSupported(cfg)).supported) {
      cfg.hardwareAcceleration = 'no-preference';
      if (!(await VideoEncoder.isConfigSupported(cfg)).supported)
        throw Error('H.264 encoder unavailable');
    }
    const frames = [];
    let avcc = null,
      fault = null;
    const micros = (i) => Math.round((i * 1e6) / scene.fps);
    const encoder = new VideoEncoder({
      output(chunk, meta) {
        const desc = meta?.decoderConfig?.description;
        if (desc) {
          const fresh = new Uint8Array(desc);
          if (avcc && (fresh.length !== avcc.length || fresh.some((b, i) => b !== avcc[i]))) {
            fault = Error('Changed AVC parameters');
            return;
          }
          avcc = fresh;
        }
        const data = blank(chunk.byteLength);
        chunk.copyTo(data);
        frames.push({ key: chunk.type === 'key', timestamp: chunk.timestamp, data });
      },
      error(e) {
        fault = e;
      },
    });
    try {
      encoder.configure(cfg);
      for (let i = 0; i < scene.count; i++) {
        if (fault) throw fault;
        const f = new VideoFrame(scene.render(i), {
          timestamp: micros(i),
          duration: micros(i + 1) - micros(i),
        });
        try {
          encoder.encode(f, { keyFrame: i % scene.fps === 0 });
        } finally {
          f.close();
        }
        if (i % 6 === 5) {
          progress((i + 1) / scene.count);
          // Yield between batches. Never skip frames to catch up with the clock.
          await new Promise((resolve) => setTimeout(resolve, 0));
          if (encoder.encodeQueueSize > 10) await encoder.flush();
        }
      }
      await encoder.flush();
      if (fault) throw fault;
    } finally {
      if (encoder.state !== 'closed') encoder.close();
    }
    if (
      !avcc ||
      frames.length !== scene.count ||
      !frames[0].key ||
      frames.some((f, i) => f.timestamp !== micros(i))
    )
      throw Error('Incomplete or reordered encode');
    return movie(scene, frames, avcc);
  };
})();
