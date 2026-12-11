// Webpack 12412 · Exports encodeDirectorFilm
const factory = (e, t, r) => {
  r.d(t, { encodeDirectorFilm: () => a });
  async function a(e, t, o, i, n = 0) {
    let d = Math.max(1, Math.ceil(t * o - 1e-9)),
      l = {
        codec: "vp8",
        width: e.width,
        height: e.height,
        framerate: t,
        bitrate: Math.max(2e6, e.width * e.height * 6),
        latencyMode: "quality",
      };
    if ("u" > typeof VideoEncoder && (await VideoEncoder.isConfigSupported(l)).supported) {
      let a,
        { Muxer: h, ArrayBufferTarget: f } = await r.e(9644).then(r.bind(r, 59644)),
        w = new f(),
        c = new h({
          target: w,
          video: { codec: "V_VP8", width: e.width, height: e.height, frameRate: t },
        }),
        s = new VideoEncoder({
          output: (e, t) => c.addVideoChunk(e, t),
          error: (e) => {
            a = e;
          },
        });
      try {
        s.configure(l);
        for (let r = 0; r < d; r++) {
          let d = r / t;
          await i(n + d);
          let l = new VideoFrame(e, {
            timestamp: Math.round(1e6 * d),
            duration: Math.round(1e6 * Math.min(o, (r + 1) / t)) - Math.round(1e6 * d),
          });
          try {
            s.encode(l, { keyFrame: r % (2 * t) == 0 });
          } finally {
            l.close();
          }
          if ((s.encodeQueueSize > 8 && (await s.flush()), a)) throw a;
        }
        return (
          await s.flush(),
          c.finalize(),
          !(function (e, t) {
            let r = new Uint8Array(e),
              a = new DataView(e);
            function o(e, t, a) {
              let o = e;
              function i(e) {
                let a = r[o++],
                  i = 128,
                  n = 1;
                for (; n <= 8 && !(a & i); ) (n++, (i >>= 1));
                if (n > (e ? 4 : 8) || o + n - 1 > t) throw Error("视频封装头无效");
                let d = e ? a : a & (i - 1);
                for (let e = 1; e < n; e++) d = 256 * d + r[o++];
                return d;
              }
              for (; o < t; ) {
                let e = i(!0),
                  r = i(!1),
                  n = o + r;
                if (n > t) throw Error("视频封装长度无效");
                if (e === a) return { start: o, end: n };
                o = n;
              }
              throw Error("视频封装缺少时长信息");
            }
            let i = o(0, r.length, 0x18538067),
              n = o(i.start, i.end, 0x1549a966),
              d = o(n.start, n.end, 17545),
              l = o(n.start, n.end, 2807729),
              h = 0;
            for (let e = l.start; e < l.end; e++) h = 256 * h + r[e];
            if (d.end - d.start != 8 || !h) throw Error("视频封装时间单位无效");
            a.setFloat64(d.start, (1e9 * t) / h);
          })(w.buffer, o),
          new Blob([w.buffer], { type: "video/webm" })
        );
      } finally {
        "closed" !== s.state && s.close();
      }
    }
    if ("u" < typeof MediaRecorder || !e.captureStream) throw Error("此浏览器不支持视频导出");
    await i(n);
    let h = e.captureStream(t);
    try {
      let e = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((e) =>
        MediaRecorder.isTypeSupported(e),
      );
      if (!e) throw Error("此浏览器不支持 WebM 录制");
      let r = new MediaRecorder(h, { mimeType: e }),
        a = [],
        l = new Promise((t, o) => {
          ((r.ondataavailable = (e) => {
            e.data.size && a.push(e.data);
          }),
            (r.onstop = () => t(new Blob(a, { type: e }))),
            (r.onerror = () => o(Error("视频录制失败"))));
        });
      try {
        r.start();
        let e = performance.now();
        for (let r = 0; r < d; ) {
          await i(n + Math.min(o, r / t));
          let a = Math.max(r + 1, Math.floor(((performance.now() - e) * t) / 1e3)),
            l = e + 1e3 * Math.min(o, a / t) - performance.now();
          (l > 0 && (await new Promise((e) => setTimeout(e, l))), (r = Math.min(d, a)));
        }
        return (r.stop(), await l);
      } finally {
        "inactive" !== r.state && r.stop();
      }
    } finally {
      h.getTracks().forEach((e) => e.stop());
    }
  }
};
export default factory;
