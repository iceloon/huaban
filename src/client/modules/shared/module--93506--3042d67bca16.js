// Webpack 93506
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { o: () => el });
  var s = r(10683),
    i = r(67886),
    n = r(7016),
    o = r(1772);
  let a = (e) => (0, o.rz)(e.subscribe, e.getState);
  var l = r(19372);
  let c = (0, l.Z)((e) => {
    let t,
      r,
      s,
      i = (0, n.c)(8),
      { runtime: o } = e,
      l = a(o);
    return (
      i[0] !== l ? ((t = () => l), (i[0] = l), (i[1] = t)) : (t = i[1]),
      i[2] !== o ? ((r = () => o), (i[2] = o), (i[3] = r)) : (r = i[3]),
      i[4] !== o.remove || i[5] !== t || i[6] !== r
        ? ((s = { getState: t, remove: o.remove, __internal_getRuntime: r }),
          (i[4] = o.remove),
          (i[5] = t),
          (i[6] = r),
          (i[7] = s))
        : (s = i[7]),
      s
    );
  });
  var u = r(22564),
    d = r(95452),
    h = r(49161),
    p = r(87);
  function g(e) {
    let t,
      r,
      s,
      i,
      o,
      a,
      l = (0, n.c)(15);
    l[0] !== e ? ((t = e.map(b)), (l[0] = e), (l[1] = t)) : (t = l[1]);
    let c = (0, h.f)(t);
    l[2] !== c ? ((r = Object.keys(c)), (l[2] = c), (l[3] = r)) : (r = l[3]);
    let u = r;
    l[4] !== c ? ((s = c.reduce(f, {})), (l[4] = c), (l[5] = s)) : (s = l[5]);
    let d = s;
    l[6] !== c ? ((i = c.map(m)), (l[6] = c), (l[7] = i)) : (i = l[7]);
    let p = i;
    return (
      l[8] !== d || l[9] !== u || l[10] !== c
        ? ((o = (e) => {
            if ("index" in e) {
              if (e.index < 0 || e.index >= u.length)
                throw Error(
                  `useClientLookup: Index ${e.index} out of bounds (length: ${u.length})`,
                );
              return c[e.index].methods;
            }
            let t = d[e.key];
            if (void 0 === t) throw Error(`useClientLookup: Key "${e.key}" not found`);
            return c[t].methods;
          }),
          (l[8] = d),
          (l[9] = u),
          (l[10] = c),
          (l[11] = o))
        : (o = l[11]),
      l[12] !== p || l[13] !== o
        ? ((a = { state: p, get: o }), (l[12] = p), (l[13] = o), (l[14] = a))
        : (a = l[14]),
      a
    );
  }
  function m(e) {
    return e.state;
  }
  function f(e, t, r) {
    return ((e[t.key] = r), e);
  }
  function b(e) {
    return (0, p.i)(
      ((e) => {
        if (void 0 === e.key) throw Error("useClientLookup: Element has no key");
        return e.key;
      })(e),
      (0, d.Yy)(e),
      e.deps,
    );
  }
  var _ = r(66676);
  let v = (0, l.Z)((e) => {
      let t,
        r,
        s = (0, n.c)(5),
        { runtime: i, index: o } = e;
      s[0] !== o || s[1] !== i
        ? ((t = i.getAttachmentByIndex(o)), (s[0] = o), (s[1] = i), (s[2] = t))
        : (t = s[2]);
      let a = t;
      return (
        s[3] !== a ? ((r = c({ runtime: a })), (s[3] = a), (s[4] = r)) : (r = s[4]),
        (0, _.q)(r)
      );
    }),
    y = (0, l.Z)(({ item: e, onSteer: t, onRemove: r }) => ({
      getState: () => e,
      steer: t,
      remove: r,
    })),
    S = (0, l.Z)((e) => {
      let t,
        r,
        s,
        i,
        l,
        c,
        d,
        h,
        m,
        f,
        b = (0, n.c)(55),
        { threadIdRef: _, messageIdRef: S, runtime: x } = e,
        I = a(x),
        E = (0, u.Nn)();
      if (
        (b[0] !== E || b[1] !== S || b[2] !== x || b[3] !== _
          ? ((t = () => {
              let e = [];
              for (let t of ["send", "attachmentAdd"]) {
                let r = x.unstable_on(t, () => {
                  E(`composer.${t}`, { threadId: _.current, ...(S && { messageId: S.current }) });
                });
                e.push(r);
              }
              return (
                e.push(
                  x.unstable_on("attachmentAddError", (e) => {
                    E("composer.attachmentAddError", {
                      threadId: _.current,
                      ...(S && { messageId: S.current }),
                      ...(e.attachmentId && { attachmentId: e.attachmentId }),
                      reason: e.reason,
                      message: e.message,
                    });
                  }),
                ),
                () => {
                  for (let t of e) t();
                }
              );
            }),
            (r = [x, E, _, S]),
            (b[0] = E),
            (b[1] = S),
            (b[2] = x),
            (b[3] = _),
            (b[4] = t),
            (b[5] = r))
          : ((t = b[4]), (r = b[5])),
        (0, o.vJ)(t, r),
        b[6] !== x || b[7] !== I.attachments)
      ) {
        let e;
        (b[9] !== x
          ? ((e = (e, t) => (0, p.i)(e.id, v({ runtime: x, index: t }), [x, t])),
            (b[9] = x),
            (b[10] = e))
          : (e = b[10]),
          (s = I.attachments.map(e)),
          (b[6] = x),
          (b[7] = I.attachments),
          (b[8] = s));
      } else s = b[8];
      let T = g(s),
        C = I.queue;
      if (b[11] !== C || b[12] !== x) {
        let e;
        (b[14] !== x
          ? ((e = (e) =>
              (0, p.i)(
                e.id,
                y({
                  item: e,
                  onSteer: () => x.steerQueueItem(e.id),
                  onRemove: () => x.removeQueueItem(e.id),
                }),
              )),
            (b[14] = x),
            (b[15] = e))
          : (e = b[15]),
          (i = C.map(e)),
          (b[11] = C),
          (b[12] = x),
          (b[13] = i));
      } else i = b[13];
      let A = g(i),
        M = I.type ?? "thread";
      b[16] !== T.state ||
      b[17] !== C ||
      b[18] !== I.attachmentAccept ||
      b[19] !== I.canCancel ||
      b[20] !== I.canSend ||
      b[21] !== I.dictation ||
      b[22] !== I.isEditing ||
      b[23] !== I.isEmpty ||
      b[24] !== I.quote ||
      b[25] !== I.role ||
      b[26] !== I.runConfig ||
      b[27] !== I.text ||
      b[28] !== M
        ? ((l = {
            text: I.text,
            role: I.role,
            attachments: T.state,
            runConfig: I.runConfig,
            isEditing: I.isEditing,
            canCancel: I.canCancel,
            canSend: I.canSend,
            attachmentAccept: I.attachmentAccept,
            isEmpty: I.isEmpty,
            type: M,
            dictation: I.dictation,
            quote: I.quote,
            queue: C,
          }),
          (b[16] = T.state),
          (b[17] = C),
          (b[18] = I.attachmentAccept),
          (b[19] = I.canCancel),
          (b[20] = I.canSend),
          (b[21] = I.dictation),
          (b[22] = I.isEditing),
          (b[23] = I.isEmpty),
          (b[24] = I.quote),
          (b[25] = I.role),
          (b[26] = I.runConfig),
          (b[27] = I.text),
          (b[28] = M),
          (b[29] = l))
        : (l = b[29]);
      let R = l;
      b[30] !== R ? ((c = () => R), (b[30] = R), (b[31] = c)) : (c = b[31]);
      let k = x.beginEdit ?? w;
      return (
        b[32] !== T
          ? ((d = (e) => ("id" in e ? T.get({ key: e.id }) : T.get(e))), (b[32] = T), (b[33] = d))
          : (d = b[33]),
        b[34] !== A ? ((h = (e) => A.get(e)), (b[34] = A), (b[35] = h)) : (h = b[35]),
        b[36] !== x ? ((m = () => x), (b[36] = x), (b[37] = m)) : (m = b[37]),
        b[38] !== x.addAttachment ||
        b[39] !== x.cancel ||
        b[40] !== x.clearAttachments ||
        b[41] !== x.reset ||
        b[42] !== x.send ||
        b[43] !== x.setQuote ||
        b[44] !== x.setRole ||
        b[45] !== x.setRunConfig ||
        b[46] !== x.setText ||
        b[47] !== x.startDictation ||
        b[48] !== x.stopDictation ||
        b[49] !== h ||
        b[50] !== m ||
        b[51] !== c ||
        b[52] !== k ||
        b[53] !== d
          ? ((f = {
              getState: c,
              setText: x.setText,
              setRole: x.setRole,
              setRunConfig: x.setRunConfig,
              addAttachment: x.addAttachment,
              reset: x.reset,
              clearAttachments: x.clearAttachments,
              send: x.send,
              cancel: x.cancel,
              beginEdit: k,
              startDictation: x.startDictation,
              stopDictation: x.stopDictation,
              setQuote: x.setQuote,
              attachment: d,
              queueItem: h,
              __internal_getRuntime: m,
            }),
            (b[38] = x.addAttachment),
            (b[39] = x.cancel),
            (b[40] = x.clearAttachments),
            (b[41] = x.reset),
            (b[42] = x.send),
            (b[43] = x.setQuote),
            (b[44] = x.setRole),
            (b[45] = x.setRunConfig),
            (b[46] = x.setText),
            (b[47] = x.startDictation),
            (b[48] = x.stopDictation),
            (b[49] = h),
            (b[50] = m),
            (b[51] = c),
            (b[52] = k),
            (b[53] = d),
            (b[54] = f))
          : (f = b[54]),
        f
      );
    });
  function w() {
    throw Error("beginEdit is not supported in this runtime");
  }
  let x = (e) => ({
      get current() {
        return e();
      },
    }),
    I = (0, l.Z)((e) => {
      let t,
        r,
        s,
        i,
        o,
        l,
        c = (0, n.c)(13),
        { runtime: u } = e,
        d = a(u);
      return (
        c[0] !== d ? ((t = () => d), (c[0] = d), (c[1] = t)) : (t = c[1]),
        c[2] !== u
          ? ((r = (e) => u.addToolResult(e)),
            (s = (e) => u.resumeToolCall(e)),
            (i = (e) => u.respondToToolApproval(e)),
            (o = () => u),
            (c[2] = u),
            (c[3] = r),
            (c[4] = s),
            (c[5] = i),
            (c[6] = o))
          : ((r = c[3]), (s = c[4]), (i = c[5]), (o = c[6])),
        c[7] !== t || c[8] !== r || c[9] !== s || c[10] !== i || c[11] !== o
          ? ((l = {
              getState: t,
              addToolResult: r,
              resumeToolCall: s,
              respondToToolApproval: i,
              __internal_getRuntime: o,
            }),
            (c[7] = t),
            (c[8] = r),
            (c[9] = s),
            (c[10] = i),
            (c[11] = o),
            (c[12] = l))
          : (l = c[12]),
        l
      );
    }),
    E = (0, l.Z)((e) => {
      let t,
        r,
        s = (0, n.c)(5),
        { runtime: i, index: o } = e;
      s[0] !== o || s[1] !== i
        ? ((t = i.getAttachmentByIndex(o)), (s[0] = o), (s[1] = i), (s[2] = t))
        : (t = s[2]);
      let a = t;
      return (
        s[3] !== a ? ((r = c({ runtime: a })), (s[3] = a), (s[4] = r)) : (r = s[4]),
        (0, _.q)(r)
      );
    }),
    T = (0, l.Z)((e) => {
      let t,
        r,
        s = (0, n.c)(5),
        { runtime: i, index: o } = e;
      s[0] !== o || s[1] !== i
        ? ((t = i.getMessagePartByIndex(o)), (s[0] = o), (s[1] = i), (s[2] = t))
        : (t = s[2]);
      let a = t;
      return (
        s[3] !== a ? ((r = I({ runtime: a })), (s[3] = a), (s[4] = r)) : (r = s[4]),
        (0, _.q)(r)
      );
    }),
    C = (0, l.Z)((e) => {
      let t,
        r,
        s,
        i,
        l,
        c,
        u,
        h,
        m,
        f,
        b,
        _,
        v,
        y,
        w,
        I,
        C,
        A,
        M,
        R = (0, n.c)(55),
        { runtime: k, threadIdRef: D } = e,
        P = a(k),
        [O, j] = (0, o.J0)(!1),
        [B, N] = (0, o.J0)(!1);
      R[0] !== k ? ((t = x(() => k.getState().id)), (R[0] = k), (R[1] = t)) : (t = R[1]);
      let q = t;
      R[2] !== q || R[3] !== k.composer || R[4] !== D
        ? ((r = S({ runtime: k.composer, threadIdRef: D, messageIdRef: q })),
          (R[2] = q),
          (R[3] = k.composer),
          (R[4] = D),
          (R[5] = r))
        : (r = R[5]);
      let L = (0, d.Di)(r);
      if (R[6] !== k || R[7] !== P.content) {
        let e;
        (R[9] !== k
          ? ((e = (e, t) =>
              (0, p.i)(
                "toolCallId" in e && null != e.toolCallId
                  ? `toolCallId-${e.toolCallId}`
                  : `index-${t}`,
                T({ runtime: k, index: t }),
                [k, t],
              )),
            (R[9] = k),
            (R[10] = e))
          : (e = R[10]),
          (s = P.content.map(e)),
          (R[6] = k),
          (R[7] = P.content),
          (R[8] = s));
      } else s = R[8];
      let V = g(s);
      if (
        (R[11] !== P.attachments
          ? ((i = P.attachments ?? []), (R[11] = P.attachments), (R[12] = i))
          : (i = R[12]),
        R[13] !== k || R[14] !== i)
      ) {
        let e;
        (R[16] !== k
          ? ((e = (e, t) => (0, p.i)(e.id, E({ runtime: k, index: t }), [k, t])),
            (R[16] = k),
            (R[17] = e))
          : (e = R[17]),
          (l = i.map(e)),
          (R[13] = k),
          (R[14] = i),
          (R[15] = l));
      } else l = R[15];
      let J = g(l);
      R[18] !== L.state || R[19] !== O || R[20] !== B || R[21] !== V.state || R[22] !== P
        ? ((c = { ...P, parts: V.state, composer: L.state, isCopied: O, isHovering: B }),
          (R[18] = L.state),
          (R[19] = O),
          (R[20] = B),
          (R[21] = V.state),
          (R[22] = P),
          (R[23] = c))
        : (c = R[23]);
      let F = c;
      return (
        R[24] !== F ? ((u = () => F), (R[24] = F), (R[25] = u)) : (u = R[25]),
        R[26] !== L.methods
          ? ((h = () => L.methods), (R[26] = L.methods), (R[27] = h))
          : (h = R[27]),
        R[28] !== k
          ? ((m = () => k.delete()),
            (f = (e) => k.reload(e)),
            (b = () => k.speak()),
            (_ = () => k.stopSpeaking()),
            (v = (e) => k.submitFeedback(e)),
            (y = (e) => k.switchToBranch(e)),
            (w = () => k.unstable_getCopyText()),
            (R[28] = k),
            (R[29] = m),
            (R[30] = f),
            (R[31] = b),
            (R[32] = _),
            (R[33] = v),
            (R[34] = y),
            (R[35] = w))
          : ((m = R[29]),
            (f = R[30]),
            (b = R[31]),
            (_ = R[32]),
            (v = R[33]),
            (y = R[34]),
            (w = R[35])),
        R[36] !== V
          ? ((I = (e) =>
              "index" in e
                ? V.get({ index: e.index })
                : V.get({ key: `toolCallId-${e.toolCallId}` })),
            (R[36] = V),
            (R[37] = I))
          : (I = R[37]),
        R[38] !== J
          ? ((C = (e) => ("id" in e ? J.get({ key: e.id }) : J.get(e))), (R[38] = J), (R[39] = C))
          : (C = R[39]),
        R[40] !== k ? ((A = () => k), (R[40] = k), (R[41] = A)) : (A = R[41]),
        R[42] !== m ||
        R[43] !== f ||
        R[44] !== b ||
        R[45] !== _ ||
        R[46] !== v ||
        R[47] !== y ||
        R[48] !== w ||
        R[49] !== I ||
        R[50] !== C ||
        R[51] !== A ||
        R[52] !== u ||
        R[53] !== h
          ? ((M = {
              getState: u,
              composer: h,
              delete: m,
              reload: f,
              speak: b,
              stopSpeaking: _,
              submitFeedback: v,
              switchToBranch: y,
              getCopyText: w,
              part: I,
              attachment: C,
              setIsCopied: j,
              setIsHovering: N,
              __internal_getRuntime: A,
            }),
            (R[42] = m),
            (R[43] = f),
            (R[44] = b),
            (R[45] = _),
            (R[46] = v),
            (R[47] = y),
            (R[48] = w),
            (R[49] = I),
            (R[50] = C),
            (R[51] = A),
            (R[52] = u),
            (R[53] = h),
            (R[54] = M))
          : (M = R[54]),
        M
      );
    }),
    A = (0, l.Z)((e) => {
      let t,
        r,
        s = (0, n.c)(6),
        { runtime: i, id: o, threadIdRef: a } = e;
      s[0] !== o || s[1] !== i
        ? ((t = i.getMessageById(o)), (s[0] = o), (s[1] = i), (s[2] = t))
        : (t = s[2]);
      let l = t;
      return (
        s[3] !== l || s[4] !== a
          ? ((r = C({ runtime: l, threadIdRef: a })), (s[3] = l), (s[4] = a), (s[5] = r))
          : (r = s[5]),
        (0, _.q)(r)
      );
    }),
    M = (0, l.Z)((e) => {
      let t,
        r,
        s,
        i,
        l,
        c,
        h,
        m,
        f,
        b,
        _,
        v = (0, n.c)(58),
        { runtime: y } = e,
        w = a(y),
        I = (0, u.Nn)();
      (v[0] !== I || v[1] !== y
        ? ((t = () => {
            let e = [];
            for (let t of ["runStart", "runEnd", "initialize", "modelContextUpdate"]) {
              let r = y.unstable_on(t, () => {
                I(`thread.${t}`, { threadId: y.getState()?.threadId || "unknown" });
              });
              e.push(r);
            }
            return () => {
              for (let t of e) t();
            };
          }),
          (r = [y, I]),
          (v[0] = I),
          (v[1] = y),
          (v[2] = t),
          (v[3] = r))
        : ((t = v[2]), (r = v[3])),
        (0, o.vJ)(t, r),
        v[4] !== y ? ((s = x(() => y.getState().threadId)), (v[4] = y), (v[5] = s)) : (s = v[5]));
      let E = s;
      v[6] !== y.composer || v[7] !== E
        ? ((i = S({ runtime: y.composer, threadIdRef: E })),
          (v[6] = y.composer),
          (v[7] = E),
          (v[8] = i))
        : (i = v[8]);
      let T = (0, d.Di)(i);
      if (v[9] !== y || v[10] !== w.messages || v[11] !== E) {
        let e;
        (v[13] !== y || v[14] !== E
          ? ((e = (e) => (0, p.i)(e.id, A({ runtime: y, id: e.id, threadIdRef: E }), [y, e.id, E])),
            (v[13] = y),
            (v[14] = E),
            (v[15] = e))
          : (e = v[15]),
          (l = w.messages.map(e)),
          (v[9] = y),
          (v[10] = w.messages),
          (v[11] = E),
          (v[12] = l));
      } else l = v[12];
      let C = g(l),
        M = 0 === C.state.length && !w.isLoading;
      v[16] !== T.state ||
      v[17] !== C.state ||
      v[18] !== w.capabilities ||
      v[19] !== w.extras ||
      v[20] !== w.isDisabled ||
      v[21] !== w.isLoading ||
      v[22] !== w.isRunning ||
      v[23] !== w.speech ||
      v[24] !== w.state ||
      v[25] !== w.suggestions ||
      v[26] !== w.voice ||
      v[27] !== M
        ? ((c = {
            isEmpty: M,
            isDisabled: w.isDisabled,
            isLoading: w.isLoading,
            isRunning: w.isRunning,
            capabilities: w.capabilities,
            state: w.state,
            suggestions: w.suggestions,
            extras: w.extras,
            speech: w.speech,
            voice: w.voice,
            composer: T.state,
            messages: C.state,
          }),
          (v[16] = T.state),
          (v[17] = C.state),
          (v[18] = w.capabilities),
          (v[19] = w.extras),
          (v[20] = w.isDisabled),
          (v[21] = w.isLoading),
          (v[22] = w.isRunning),
          (v[23] = w.speech),
          (v[24] = w.state),
          (v[25] = w.suggestions),
          (v[26] = w.voice),
          (v[27] = M),
          (v[28] = c))
        : (c = v[28]);
      let R = c;
      return (
        v[29] !== R ? ((h = () => R), (v[29] = R), (v[30] = h)) : (h = v[30]),
        v[31] !== T.methods
          ? ((m = () => T.methods), (v[31] = T.methods), (v[32] = m))
          : (m = v[32]),
        v[33] !== C
          ? ((f = (e) => ("id" in e ? C.get({ key: e.id }) : C.get(e))), (v[33] = C), (v[34] = f))
          : (f = v[34]),
        v[35] !== y ? ((b = () => y), (v[35] = y), (v[36] = b)) : (b = v[36]),
        v[37] !== y.append ||
        v[38] !== y.cancelRun ||
        v[39] !== y.connectVoice ||
        v[40] !== y.deleteMessage ||
        v[41] !== y.disconnectVoice ||
        v[42] !== y.export ||
        v[43] !== y.getModelContext ||
        v[44] !== y.getVoiceVolume ||
        v[45] !== y.import ||
        v[46] !== y.muteVoice ||
        v[47] !== y.reset ||
        v[48] !== y.resumeRun ||
        v[49] !== y.startRun ||
        v[50] !== y.stopSpeaking ||
        v[51] !== y.subscribeVoiceVolume ||
        v[52] !== y.unmuteVoice ||
        v[53] !== f ||
        v[54] !== b ||
        v[55] !== h ||
        v[56] !== m
          ? ((_ = {
              getState: h,
              composer: m,
              append: y.append,
              deleteMessage: y.deleteMessage,
              startRun: y.startRun,
              resumeRun: y.resumeRun,
              cancelRun: y.cancelRun,
              getModelContext: y.getModelContext,
              export: y.export,
              import: y.import,
              reset: y.reset,
              stopSpeaking: y.stopSpeaking,
              connectVoice: y.connectVoice,
              disconnectVoice: y.disconnectVoice,
              getVoiceVolume: y.getVoiceVolume,
              subscribeVoiceVolume: y.subscribeVoiceVolume,
              muteVoice: y.muteVoice,
              unmuteVoice: y.unmuteVoice,
              message: f,
              __internal_getRuntime: b,
            }),
            (v[37] = y.append),
            (v[38] = y.cancelRun),
            (v[39] = y.connectVoice),
            (v[40] = y.deleteMessage),
            (v[41] = y.disconnectVoice),
            (v[42] = y.export),
            (v[43] = y.getModelContext),
            (v[44] = y.getVoiceVolume),
            (v[45] = y.import),
            (v[46] = y.muteVoice),
            (v[47] = y.reset),
            (v[48] = y.resumeRun),
            (v[49] = y.startRun),
            (v[50] = y.stopSpeaking),
            (v[51] = y.subscribeVoiceVolume),
            (v[52] = y.unmuteVoice),
            (v[53] = f),
            (v[54] = b),
            (v[55] = h),
            (v[56] = m),
            (v[57] = _))
          : (_ = v[57]),
        _
      );
    }),
    R = (0, l.Z)((e) => {
      let t,
        r,
        s,
        i,
        l,
        c = (0, n.c)(20),
        { runtime: d } = e,
        h = a(d),
        p = (0, u.Nn)();
      return (
        c[0] !== p || c[1] !== d
          ? ((t = () => {
              let e = [];
              for (let t of ["switchedTo", "switchedAway"]) {
                let r = d.unstable_on(t, () => {
                  p(`threadListItem.${t}`, { threadId: d.getState().id });
                });
                e.push(r);
              }
              return () => {
                for (let t of e) t();
              };
            }),
            (r = [d, p]),
            (c[0] = p),
            (c[1] = d),
            (c[2] = t),
            (c[3] = r))
          : ((t = c[2]), (r = c[3])),
        (0, o.vJ)(t, r),
        c[4] !== h ? ((s = () => h), (c[4] = h), (c[5] = s)) : (s = c[5]),
        c[6] !== d ? ((i = () => d), (c[6] = d), (c[7] = i)) : (i = c[7]),
        c[8] !== d.archive ||
        c[9] !== d.delete ||
        c[10] !== d.detach ||
        c[11] !== d.generateTitle ||
        c[12] !== d.initialize ||
        c[13] !== d.rename ||
        c[14] !== d.switchTo ||
        c[15] !== d.unarchive ||
        c[16] !== d.updateCustom ||
        c[17] !== s ||
        c[18] !== i
          ? ((l = {
              getState: s,
              switchTo: d.switchTo,
              rename: d.rename,
              updateCustom: d.updateCustom,
              archive: d.archive,
              unarchive: d.unarchive,
              delete: d.delete,
              generateTitle: d.generateTitle,
              initialize: d.initialize,
              detach: d.detach,
              __internal_getRuntime: i,
            }),
            (c[8] = d.archive),
            (c[9] = d.delete),
            (c[10] = d.detach),
            (c[11] = d.generateTitle),
            (c[12] = d.initialize),
            (c[13] = d.rename),
            (c[14] = d.switchTo),
            (c[15] = d.unarchive),
            (c[16] = d.updateCustom),
            (c[17] = s),
            (c[18] = i),
            (c[19] = l))
          : (l = c[19]),
        l
      );
    }),
    k = (0, l.Z)((e) => {
      let t,
        r,
        s = (0, n.c)(5),
        { runtime: i, id: o } = e;
      s[0] !== o || s[1] !== i
        ? ((t = i.getItemById(o)), (s[0] = o), (s[1] = i), (s[2] = t))
        : (t = s[2]);
      let a = t;
      return (
        s[3] !== a ? ((r = R({ runtime: a })), (s[3] = a), (s[4] = r)) : (r = s[4]),
        (0, _.q)(r)
      );
    }),
    D = (0, l.Z)((e) => {
      let t,
        r,
        s,
        i,
        o,
        l,
        c,
        u,
        h,
        m,
        f,
        b,
        _,
        v = (0, n.c)(40),
        { runtime: y, __internal_assistantRuntime: S } = e,
        w = a(y);
      v[0] !== y.main ? ((t = M({ runtime: y.main })), (v[0] = y.main), (v[1] = t)) : (t = v[1]);
      let x = (0, d.Di)(t);
      v[2] !== y || v[3] !== w.threadItems
        ? ((r = Object.keys(w.threadItems).map((e) =>
            (0, p.i)(e, k({ runtime: y, id: e }), [y, e]),
          )),
          (v[2] = y),
          (v[3] = w.threadItems),
          (v[4] = r))
        : (r = v[4]);
      let I = g(r),
        E = w.newThreadId ?? null;
      v[5] !== x.state ||
      v[6] !== w.archivedThreadIds ||
      v[7] !== w.hasMore ||
      v[8] !== w.isLoading ||
      v[9] !== w.isLoadingMore ||
      v[10] !== w.mainThreadId ||
      v[11] !== w.threadIds ||
      v[12] !== E ||
      v[13] !== I.state
        ? ((s = {
            mainThreadId: w.mainThreadId,
            newThreadId: E,
            isLoading: w.isLoading,
            isLoadingMore: w.isLoadingMore,
            hasMore: w.hasMore,
            threadIds: w.threadIds,
            archivedThreadIds: w.archivedThreadIds,
            threadItems: I.state,
            main: x.state,
          }),
          (v[5] = x.state),
          (v[6] = w.archivedThreadIds),
          (v[7] = w.hasMore),
          (v[8] = w.isLoading),
          (v[9] = w.isLoadingMore),
          (v[10] = w.mainThreadId),
          (v[11] = w.threadIds),
          (v[12] = E),
          (v[13] = I.state),
          (v[14] = s))
        : (s = v[14]);
      let T = s;
      return (
        v[15] !== T ? ((i = () => T), (v[15] = T), (v[16] = i)) : (i = v[16]),
        v[17] !== x.methods
          ? ((o = () => x.methods), (v[17] = x.methods), (v[18] = o))
          : (o = v[18]),
        v[19] !== T || v[20] !== I
          ? ((l = (e) => {
              if ("main" === e) return I.get({ key: T.mainThreadId });
              if ("id" in e) return I.get({ key: e.id });
              let { index: t, archived: r } = e,
                s = void 0 !== r && r ? T.archivedThreadIds[t] : T.threadIds[t];
              return I.get({ key: s });
            }),
            (v[19] = T),
            (v[20] = I),
            (v[21] = l))
          : (l = v[21]),
        v[22] !== y
          ? ((m = async (e, t) => {
              await y.switchToThread(e, t);
            }),
            (f = async () => {
              await y.switchToNewThread();
            }),
            (c = () => y.getLoadThreadsPromise()),
            (u = () => y.reload()),
            (h = () => y.loadMore()),
            (v[22] = y),
            (v[23] = c),
            (v[24] = u),
            (v[25] = h),
            (v[26] = m),
            (v[27] = f))
          : ((c = v[23]), (u = v[24]), (h = v[25]), (m = v[26]), (f = v[27])),
        v[28] !== S ? ((b = () => S), (v[28] = S), (v[29] = b)) : (b = v[29]),
        v[30] !== c ||
        v[31] !== u ||
        v[32] !== h ||
        v[33] !== b ||
        v[34] !== i ||
        v[35] !== o ||
        v[36] !== l ||
        v[37] !== m ||
        v[38] !== f
          ? ((_ = {
              getState: i,
              thread: o,
              item: l,
              switchToThread: m,
              switchToNewThread: f,
              getLoadThreadsPromise: c,
              reload: u,
              loadMore: h,
              __internal_getAssistantRuntime: b,
            }),
            (v[30] = c),
            (v[31] = u),
            (v[32] = h),
            (v[33] = b),
            (v[34] = i),
            (v[35] = o),
            (v[36] = l),
            (v[37] = m),
            (v[38] = f),
            (v[39] = _))
          : (_ = v[39]),
        _
      );
    });
  var P = r(82414);
  let O = [],
    j = { modelName: void 0, toolNames: O },
    B = (e, t) => {
      let r,
        s = e.getModelContext(),
        i = s.config?.modelName,
        n = s.tools ? Object.keys(s.tools).sort() : O,
        o = n.length ? n : O;
      return i === t.modelName &&
        (o === (r = t.toolNames) || (o.length === r.length && o.every((e, t) => e === r[t])))
        ? t
        : { modelName: i, toolNames: o };
    },
    N = (0, l.Z)(() => {
      let e,
        t,
        r,
        s,
        i,
        a,
        l,
        c,
        u,
        d = (0, n.c)(11);
      d[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = new P.w()), (d[0] = e)) : (e = d[0]);
      let h = e;
      d[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => B(h, j)), (d[1] = t))
        : (t = d[1]);
      let [p, g] = (0, o.J0)(t);
      return (
        d[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = () => (
              g((e) => B(h, e)),
              h.subscribe(() => {
                g((e) => B(h, e));
              })
            )),
            (s = [h]),
            (d[2] = r),
            (d[3] = s))
          : ((r = d[2]), (s = d[3])),
        (0, o.vJ)(r, s),
        d[4] !== p ? ((i = () => B(h, p)), (d[4] = p), (d[5] = i)) : (i = d[5]),
        d[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = () => h.getModelContext()),
            (l = (e) => h.subscribe(e)),
            (c = (e) => h.registerModelContextProvider(e)),
            (d[6] = a),
            (d[7] = l),
            (d[8] = c))
          : ((a = d[6]), (l = d[7]), (c = d[8])),
        d[9] !== i
          ? ((u = { getState: i, getModelContext: a, subscribe: l, register: c }),
            (d[9] = i),
            (d[10] = u))
          : (u = d[10]),
        u
      );
    }),
    q = (0, l.Z)((e) => ({ getState: () => e })),
    L = (0, l.Z)((e) => {
      let t,
        r,
        s,
        i,
        a,
        l = (0, n.c)(11);
      l[0] !== e
        ? ((t = () => ({ suggestions: (e ?? []).map(V) })), (l[0] = e), (l[1] = t))
        : (t = l[1]);
      let [c] = (0, o.J0)(t);
      l[2] !== c.suggestions
        ? ((r = c.suggestions.map(J)), (l[2] = c.suggestions), (l[3] = r))
        : (r = l[3]);
      let u = g(r);
      return (
        l[4] !== c ? ((s = () => c), (l[4] = c), (l[5] = s)) : (s = l[5]),
        l[6] !== u
          ? ((i = (e) => {
              let { index: t } = e;
              return u.get({ index: t });
            }),
            (l[6] = u),
            (l[7] = i))
          : (i = l[7]),
        l[8] !== s || l[9] !== i
          ? ((a = { getState: s, suggestion: i }), (l[8] = s), (l[9] = i), (l[10] = a))
          : (a = l[10]),
        a
      );
    });
  function V(e) {
    return "string" == typeof e
      ? { title: e, label: "", prompt: e }
      : { title: e.title, label: e.label, prompt: e.prompt };
  }
  function J(e, t) {
    return (0, p.i)(t, q(e), [e]);
  }
  var F = r(52185);
  let $ = (0, l.Z)(() => {
    let e,
      t,
      r,
      s = (0, n.c)(4),
      [i, a] = (0, o.J0)(z);
    s[0] === Symbol.for("react.memo_cache_sentinel")
      ? ((e = (e, t) => (
          a((r) => ({ ...r, renderers: { ...r.renderers, [e]: [...(r.renderers[e] ?? []), t] } })),
          () => {
            a((r) => ({
              ...r,
              renderers: { ...r.renderers, [e]: r.renderers[e]?.filter((e) => e !== t) ?? [] },
            }));
          }
        )),
        (s[0] = e))
      : (e = s[0]);
    let l = e;
    s[1] === Symbol.for("react.memo_cache_sentinel")
      ? ((t = (e) => (
          a((t) => ({ ...t, fallbacks: [...t.fallbacks, e] })),
          () => {
            a((t) => ({ ...t, fallbacks: t.fallbacks.filter((t) => t !== e) }));
          }
        )),
        (s[1] = t))
      : (t = s[1]);
    let c = t;
    return (
      s[2] !== i
        ? ((r = { getState: () => i, setDataUI: l, setFallbackDataUI: c }), (s[2] = i), (s[3] = r))
        : (r = s[3]),
      r
    );
  });
  function z() {
    return { renderers: {}, fallbacks: [] };
  }
  let U = (e) => (void 0 !== e.display ? "standalone" === e.display : "human" === e.type),
    K = (e) =>
      function (t) {
        if (t.status?.type !== "running" && t.status?.type !== "requires-action") {
          let r = e.complete;
          return "function" != typeof r ? (r ?? null) : r({ args: t.args, result: t.result });
        }
        let r = e.running;
        return "function" != typeof r ? (r ?? null) : r({ args: t.args });
      };
  var Y = r(71234);
  let Z = (e) => {
      let t,
        r,
        s,
        i,
        a,
        l,
        c,
        d = (0, n.c)(15),
        { toolkit: g, mcpApp: m } = e;
      d[0] !== m ? ((t = m ? [(0, p.i)("mcpApp", m)] : []), (d[0] = m), (d[1] = t)) : (t = d[1]);
      let f = (0, h.f)(t)[0],
        [b, _] = (0, o.J0)(Q);
      (d[2] !== b
        ? ((r = Object.fromEntries(Object.entries(b).map(G))), (d[2] = b), (d[3] = r))
        : (r = d[3]),
        d[4] !== f || d[5] !== r || d[6] !== b
          ? ((s = { toolUIs: b, mcpApp: f, tools: r }),
            (d[4] = f),
            (d[5] = r),
            (d[6] = b),
            (d[7] = s))
          : (s = d[7]));
      let v = s,
        y = (0, u._4)();
      d[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (e, t, r) => {
            let s = { render: t, standalone: r?.standalone ?? !1 };
            return (
              _((t) => ({ ...t, [e]: [...(t[e] ?? []), s] })),
              () => {
                _((t) => {
                  let r = t[e]?.filter((e) => e !== s) ?? [];
                  if (r.length > 0) return { ...t, [e]: r };
                  let i = { ...t };
                  return (delete i[e], i);
                });
              }
            );
          }),
          (d[8] = i))
        : (i = d[8]);
      let S = i;
      return (
        d[9] !== y || d[10] !== g
          ? ((a = () => {
              if (!g) return;
              let e = [];
              for (let [t, r] of Object.entries(g)) {
                let s = "render" in r ? r.render : void 0,
                  i = "renderText" in r ? r.renderText : void 0,
                  n = s ?? (i ? K(i) : void 0);
                n && e.push(S(t, n, { standalone: U(r) }));
              }
              let t = Object.entries(g).reduce(X, {});
              return (
                e.push(
                  y.current.modelContext().register({ getModelContext: () => ({ tools: t }) }),
                ),
                () => {
                  e.forEach(ee);
                }
              );
            }),
            (l = [g, S, y]),
            (d[9] = y),
            (d[10] = g),
            (d[11] = a),
            (d[12] = l))
          : ((a = d[11]), (l = d[12])),
        (0, o.vJ)(a, l),
        d[13] !== v
          ? ((c = { getState: () => v, setToolUI: S }), (d[13] = v), (d[14] = c))
          : (c = d[14]),
        c
      );
    },
    H = (0, l.Z)(Z);
  function Q() {
    return {};
  }
  function W(e) {
    return e.render;
  }
  function G(e) {
    let [t, r] = e;
    return [t, r.map(W)];
  }
  function X(e, t) {
    let [r, s] = t;
    if ("mcp" === s.type) return e;
    let { display: i, render: n, renderText: o, ...a } = s;
    return ((e[r] = a), e);
  }
  function ee(e) {
    return e();
  }
  (0, Y.B_)(Z, (e, t) => {
    e.modelContext || null !== t.modelContext.source || (e.modelContext = N());
  });
  let et = (e) => {
      let t,
        r,
        s,
        i = (0, n.c)(6),
        a = (0, u._4)();
      return (
        i[0] !== a || i[1] !== e
          ? ((t = () => e.registerModelContextProvider(a.current.modelContext())),
            (r = [e, a]),
            (i[0] = a),
            (i[1] = e),
            (i[2] = t),
            (i[3] = r))
          : ((t = i[2]), (r = i[3])),
        (0, o.vJ)(t, r),
        i[4] !== e
          ? ((s = D({ runtime: e.threads, __internal_assistantRuntime: e })),
            (i[4] = e),
            (i[5] = s))
          : (s = i[5]),
        (0, _.q)(s)
      );
    },
    er = (0, l.Z)(et);
  (0, Y.B_)(et, (e, t) => {
    ((e.thread ??= (0, F.w)({
      source: "threads",
      query: { type: "main" },
      get: (e) => e.threads().thread("main"),
    })),
      (e.threadListItem ??= (0, F.w)({
        source: "threads",
        query: { type: "main" },
        get: (e) => e.threads().item("main"),
      })),
      (e.composer ??= (0, F.w)({
        source: "thread",
        query: {},
        get: (e) => e.threads().thread("main").composer(),
      })),
      e.modelContext || null !== t.modelContext.source || (e.modelContext = N()),
      e.suggestions || null !== t.suggestions.source || (e.suggestions = L()),
      e.tools || null !== t.tools.source || (e.tools = H({})),
      e.dataRenderers || null !== t.dataRenderers.source || (e.dataRenderers = $()));
  });
  var es = r(63718),
    ei = r(12115),
    en = r(95155);
  let eo = (0, ei.memo)(({ runtime: e, aui: t = null, children: r }) => {
    let s = (0, i.v)({ threads: er(e) }, { parent: t }),
      n = e._core?.RenderComponent,
      o = (0, en.jsxs)(es.lv, { value: s, children: [n && (0, en.jsx)(n, {}), r] });
    return t ? (0, en.jsx)(es.lv, { value: t, children: o }) : o;
  });
  r(41463);
  let ea = () => {
      let e,
        t,
        r = (0, n.c)(3),
        s = (0, i.v)();
      return (
        r[0] !== s
          ? ((e = () => {}), (t = [s]), (r[0] = s), (r[1] = e), (r[2] = t))
          : ((e = r[1]), (t = r[2])),
        (0, o.vJ)(e, t),
        null
      );
    },
    el = (0, ei.memo)((e) => {
      let t,
        r,
        i,
        o = (0, n.c)(7),
        { children: a, aui: l, runtime: c } = e,
        u = l ?? null;
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, en.jsx)(ea, {})), (o[0] = t))
          : (t = o[0]),
        o[1] !== a ? ((r = (0, en.jsx)(s.n, { children: a })), (o[1] = a), (o[2] = r)) : (r = o[2]),
        o[3] !== c || o[4] !== u || o[5] !== r
          ? ((i = (0, en.jsxs)(eo, { runtime: c, aui: u, children: [t, r] })),
            (o[3] = c),
            (o[4] = u),
            (o[5] = r),
            (o[6] = i))
          : (i = o[6]),
        i
      );
    });
};
export default factory;
