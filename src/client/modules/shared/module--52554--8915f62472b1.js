// Webpack 52554
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { U: () => te });
  let s = Symbol("skip-update");
  var i = class {
      _subscribers = new Set();
      subscribe(e) {
        return (this._subscribers.add(e), () => this._subscribers.delete(e));
      }
      waitForUpdate() {
        return new Promise((e) => {
          let t = this.subscribe(() => {
            (t(), e());
          });
        });
      }
      _notifySubscribers() {
        let e = [];
        for (let t of this._subscribers)
          try {
            t();
          } catch (t) {
            e.push(t);
          }
        if (e.length > 0)
          if (1 === e.length) throw e[0];
          else {
            for (let t of e) console.error(t);
            throw AggregateError(e);
          }
      }
    },
    n = class {
      _subscriptions = new Set();
      _connection;
      get isConnected() {
        return !!this._connection;
      }
      notifySubscribers(e) {
        for (let t of this._subscriptions) t(e);
      }
      _updateConnection() {
        this._subscriptions.size > 0
          ? this._connection || (this._connection = this._connect())
          : (this._connection?.(), (this._connection = void 0));
      }
      subscribe(e) {
        return (
          this._subscriptions.add(e),
          this._updateConnection(),
          () => {
            (this._subscriptions.delete(e), this._updateConnection());
          }
        );
      }
    },
    o = class extends n {
      binding;
      get path() {
        return this.binding.path;
      }
      constructor(e) {
        (super(), (this.binding = e));
        let t = e.getState();
        if (t === s) throw Error("Entry not available in the store");
        this._previousState = t;
      }
      _previousState;
      getState = () => (this.isConnected || this._syncState(), this._previousState);
      _syncState() {
        let e = this.binding.getState();
        return (
          !(
            e === s ||
            (function (e, t) {
              if (void 0 === e && void 0 === t) return !0;
              if (void 0 === e || void 0 === t) return !1;
              for (let r of Object.keys(e)) if (!Object.is(e[r], t[r])) return !1;
              return !0;
            })(e, this._previousState)
          ) && ((this._previousState = e), !0)
        );
      }
      _connect() {
        let e = () => {
          this._syncState() && this.notifySubscribers();
        };
        return this.binding.subscribe(e);
      }
    },
    a = class extends n {
      binding;
      get path() {
        return this.binding.path;
      }
      constructor(e) {
        (super(), (this.binding = e));
      }
      _previousStateDirty = !0;
      _previousState;
      getState = () => {
        if (!this.isConnected || this._previousStateDirty) {
          let e = this.binding.getState();
          (e !== s && (this._previousState = e), (this._previousStateDirty = !1));
        }
        if (void 0 === this._previousState) throw Error("Entry not available in the store");
        return this._previousState;
      };
      _connect() {
        let e = () => {
          ((this._previousStateDirty = !0), this.notifySubscribers());
        };
        return this.binding.subscribe(e);
      }
    },
    l = class extends n {
      binding;
      get path() {
        return this.binding.path;
      }
      constructor(e) {
        (super(), (this.binding = e));
      }
      getState() {
        return this.binding.getState();
      }
      outerSubscribe(e) {
        return this.binding.subscribe(e);
      }
      _connect() {
        let e = () => {
            this.notifySubscribers();
          },
          t = this.binding.getState(),
          r = t?.subscribe(e),
          s = () => {
            let s = this.binding.getState();
            s !== t && ((t = s), r?.(), (r = s?.subscribe(e)), e());
          },
          i = this.outerSubscribe(s);
        return () => {
          (i?.(), r?.());
        };
      }
    },
    c = class extends n {
      config;
      constructor(e) {
        (super(), (this.config = e));
      }
      getState() {
        return this.config.binding.getState();
      }
      outerSubscribe(e) {
        return this.config.binding.subscribe(e);
      }
      _connect() {
        let e = (e) => {
            this.notifySubscribers(e);
          },
          t = this.config.binding.getState(),
          r = t?.unstable_on(this.config.event, e),
          s = () => {
            let s = this.config.binding.getState();
            s !== t && ((t = s), r?.(), (r = s?.unstable_on(this.config.event, e)));
          },
          i = this.outerSubscribe(s);
        return () => {
          (i?.(), r?.());
        };
      }
    },
    u = class {
      _core;
      _threadListBinding;
      get path() {
        return this._core.path;
      }
      constructor(e, t) {
        ((this._core = e), (this._threadListBinding = t), this.__internal_bindMethods());
      }
      __internal_bindMethods() {
        ((this.switchTo = this.switchTo.bind(this)),
          (this.rename = this.rename.bind(this)),
          (this.updateCustom = this.updateCustom.bind(this)),
          (this.archive = this.archive.bind(this)),
          (this.unarchive = this.unarchive.bind(this)),
          (this.delete = this.delete.bind(this)),
          (this.initialize = this.initialize.bind(this)),
          (this.generateTitle = this.generateTitle.bind(this)),
          (this.subscribe = this.subscribe.bind(this)),
          (this.unstable_on = this.unstable_on.bind(this)),
          (this.getState = this.getState.bind(this)),
          (this.detach = this.detach.bind(this)));
      }
      getState() {
        return this._core.getState();
      }
      switchTo(e) {
        let t = this._core.getState();
        return this._threadListBinding.switchToThread(t.id, e);
      }
      rename(e) {
        let t = this._core.getState();
        return this._threadListBinding.rename(t.id, e);
      }
      updateCustom(e) {
        let t = this._core.getState();
        if (!this._threadListBinding.updateCustom)
          throw Error("Thread list runtime does not support updating custom metadata");
        return this._threadListBinding.updateCustom(t.id, e);
      }
      archive() {
        let e = this._core.getState();
        return this._threadListBinding.archive(e.id);
      }
      unarchive() {
        let e = this._core.getState();
        return this._threadListBinding.unarchive(e.id);
      }
      delete() {
        let e = this._core.getState();
        return this._threadListBinding.delete(e.id);
      }
      initialize() {
        let e = this._core.getState();
        return this._threadListBinding.initialize(e.id);
      }
      generateTitle() {
        let e = this._core.getState();
        return this._threadListBinding.generateTitle(e.id);
      }
      unstable_on(e, t) {
        let r = this._core.getState().isMain,
          s = this._core.getState().id;
        return this.subscribe(() => {
          let i = this._core.getState(),
            n = i.isMain,
            o = i.id;
          (r === n && s === o) ||
            ((r = n), (s = o), ("switchedTo" === e && !n) || ("switchedAway" === e && n) || t({}));
        });
      }
      subscribe(e) {
        return this._core.subscribe(e);
      }
      detach() {
        let e = this._core.getState();
        this._threadListBinding.detach(e.id);
      }
      __internal_getRuntime() {
        return this;
      }
    };
  let d = Symbol("innerMessage"),
    h = Symbol("innerMessages"),
    p = [],
    g = (e) => {
      let t = "messages" in e ? e.messages : e,
        r = t[h] || t[d];
      return r ? (Array.isArray(r) ? r : ((t[h] = [r]), t[h])) : p;
    };
  var m = class {
      _core;
      get path() {
        return this._core.path;
      }
      constructor(e) {
        ((this._core = e), this.__internal_bindMethods());
      }
      __internal_bindMethods() {
        ((this.getState = this.getState.bind(this)),
          (this.remove = this.remove.bind(this)),
          (this.subscribe = this.subscribe.bind(this)));
      }
      getState() {
        return this._core.getState();
      }
      subscribe(e) {
        return this._core.subscribe(e);
      }
    },
    f = class extends m {
      _composerApi;
      constructor(e, t) {
        (super(e), (this._composerApi = t));
      }
      remove() {
        let e = this._composerApi.getState();
        if (!e) throw Error("Composer is not available");
        return e.removeAttachment(this.getState().id);
      }
    },
    b = class extends f {
      get source() {
        return "thread-composer";
      }
    },
    _ = class extends f {
      get source() {
        return "edit-composer";
      }
    },
    v = class extends m {
      get source() {
        return "message";
      }
      remove() {
        throw Error("Message attachments cannot be removed");
      }
    };
  let y = Object.freeze([]),
    S = Object.freeze({});
  var w = class {
      _core;
      get path() {
        return this._core.path;
      }
      constructor(e) {
        this._core = e;
      }
      __internal_bindMethods() {
        ((this.setText = this.setText.bind(this)),
          (this.setRunConfig = this.setRunConfig.bind(this)),
          (this.getState = this.getState.bind(this)),
          (this.subscribe = this.subscribe.bind(this)),
          (this.addAttachment = this.addAttachment.bind(this)),
          (this.reset = this.reset.bind(this)),
          (this.clearAttachments = this.clearAttachments.bind(this)),
          (this.send = this.send.bind(this)),
          (this.cancel = this.cancel.bind(this)),
          (this.steerQueueItem = this.steerQueueItem.bind(this)),
          (this.removeQueueItem = this.removeQueueItem.bind(this)),
          (this.setRole = this.setRole.bind(this)),
          (this.getAttachmentByIndex = this.getAttachmentByIndex.bind(this)),
          (this.startDictation = this.startDictation.bind(this)),
          (this.stopDictation = this.stopDictation.bind(this)),
          (this.setQuote = this.setQuote.bind(this)),
          (this.unstable_on = this.unstable_on.bind(this)));
      }
      setText(e) {
        let t = this._core.getState();
        if (!t) throw Error("Composer is not available");
        t.setText(e);
      }
      setRunConfig(e) {
        let t = this._core.getState();
        if (!t) throw Error("Composer is not available");
        t.setRunConfig(e);
      }
      addAttachment(e) {
        let t = this._core.getState();
        if (!t) throw Error("Composer is not available");
        return t.addAttachment(e);
      }
      reset() {
        let e = this._core.getState();
        if (!e) throw Error("Composer is not available");
        return e.reset();
      }
      clearAttachments() {
        let e = this._core.getState();
        if (!e) throw Error("Composer is not available");
        return e.clearAttachments();
      }
      send(e) {
        let t = this._core.getState();
        if (!t) throw Error("Composer is not available");
        t.send(e);
      }
      cancel() {
        let e = this._core.getState();
        if (!e) throw Error("Composer is not available");
        e.cancel();
      }
      steerQueueItem(e) {
        let t = this._core.getState();
        if (!t) throw Error("Composer is not available");
        t.steerQueueItem(e);
      }
      removeQueueItem(e) {
        let t = this._core.getState();
        if (!t) throw Error("Composer is not available");
        t.removeQueueItem(e);
      }
      setRole(e) {
        let t = this._core.getState();
        if (!t) throw Error("Composer is not available");
        t.setRole(e);
      }
      startDictation() {
        let e = this._core.getState();
        if (!e) throw Error("Composer is not available");
        e.startDictation();
      }
      stopDictation() {
        let e = this._core.getState();
        if (!e) throw Error("Composer is not available");
        e.stopDictation();
      }
      setQuote(e) {
        let t = this._core.getState();
        if (!t) throw Error("Composer is not available");
        t.setQuote(e);
      }
      subscribe(e) {
        return this._core.subscribe(e);
      }
      _eventSubscriptionSubjects = new Map();
      unstable_on(e, t) {
        let r = this._eventSubscriptionSubjects.get(e);
        return (
          r ||
            ((r = new c({ event: e, binding: this._core })),
            this._eventSubscriptionSubjects.set(e, r)),
          r.subscribe(t)
        );
      }
    },
    x = class extends w {
      get path() {
        return this._core.path;
      }
      get type() {
        return "thread";
      }
      _getState;
      constructor(e) {
        let t = new a({
          path: e.path,
          getState: () => {
            let t;
            return (
              (t = e.getState()),
              Object.freeze({
                type: "thread",
                isEditing: t?.isEditing ?? !1,
                canCancel: t?.canCancel ?? !1,
                canSend: t?.canSend ?? !1,
                isEmpty: t?.isEmpty ?? !0,
                attachments: t?.attachments ?? y,
                text: t?.text ?? "",
                role: t?.role ?? "user",
                runConfig: t?.runConfig ?? S,
                attachmentAccept: t?.attachmentAccept ?? "",
                dictation: t?.dictation,
                quote: t?.quote,
                queue: t?.queue ?? y,
                value: t?.text ?? "",
              })
            );
          },
          subscribe: (t) => e.subscribe(t),
        });
        (super({ path: e.path, getState: () => e.getState(), subscribe: (e) => t.subscribe(e) }),
          (this._getState = t.getState.bind(t)),
          this.__internal_bindMethods());
      }
      getState() {
        return this._getState();
      }
      getAttachmentByIndex(e) {
        return new b(
          new o({
            path: {
              ...this.path,
              attachmentSource: "thread-composer",
              attachmentSelector: { type: "index", index: e },
              ref: `${this.path.ref}.attachments[${e}]`,
            },
            getState: () => {
              let t = this.getState().attachments[e];
              return t ? { ...t, source: "thread-composer" } : s;
            },
            subscribe: (e) => this._core.subscribe(e),
          }),
          this._core,
        );
      }
    },
    I = class extends w {
      _beginEdit;
      get path() {
        return this._core.path;
      }
      get type() {
        return "edit";
      }
      _getState;
      constructor(e, t) {
        let r = new a({
          path: e.path,
          getState: () => {
            let t;
            return (
              (t = e.getState()),
              Object.freeze({
                type: "edit",
                isEditing: t?.isEditing ?? !1,
                canCancel: t?.canCancel ?? !1,
                canSend: t?.canSend ?? !1,
                isEmpty: t?.isEmpty ?? !0,
                text: t?.text ?? "",
                role: t?.role ?? "user",
                attachments: t?.attachments ?? y,
                runConfig: t?.runConfig ?? S,
                attachmentAccept: t?.attachmentAccept ?? "",
                dictation: t?.dictation,
                quote: t?.quote,
                queue: t?.queue ?? y,
                parentId: t?.parentId ?? null,
                sourceId: t?.sourceId ?? null,
                value: t?.text ?? "",
              })
            );
          },
          subscribe: (t) => e.subscribe(t),
        });
        (super({ path: e.path, getState: () => e.getState(), subscribe: (e) => r.subscribe(e) }),
          (this._beginEdit = t),
          (this._getState = r.getState.bind(r)),
          this.__internal_bindMethods());
      }
      __internal_bindMethods() {
        (super.__internal_bindMethods(), (this.beginEdit = this.beginEdit.bind(this)));
      }
      getState() {
        return this._getState();
      }
      beginEdit() {
        this._beginEdit();
      }
      getAttachmentByIndex(e) {
        return new _(
          new o({
            path: {
              ...this.path,
              attachmentSource: "edit-composer",
              attachmentSelector: { type: "index", index: e },
              ref: `${this.path.ref}.attachments[${e}]`,
            },
            getState: () => {
              let t = this.getState().attachments[e];
              return t ? { ...t, source: "edit-composer" } : s;
            },
            subscribe: (e) => this._core.subscribe(e),
          }),
          this._core,
        );
      }
    };
  let E = (e) =>
      e.content
        .filter((e) => "text" === e.type)
        .map((e) => e.text)
        .join("\n\n"),
    T = { "allow-once": !0, "allow-always": !0, "reject-once": !1, "reject-always": !1 },
    C = Symbol.for("aui.tool-response");
  var A = class e {
      get [C]() {
        return !0;
      }
      artifact;
      result;
      isError;
      modelContent;
      messages;
      constructor(e) {
        (void 0 !== e.artifact && (this.artifact = e.artifact),
          (this.result = e.result),
          (this.isError = e.isError ?? !1),
          void 0 !== e.modelContent && (this.modelContent = e.modelContent),
          void 0 !== e.messages && (this.messages = e.messages));
      }
      static [Symbol.hasInstance](e) {
        return "object" == typeof e && null !== e && C in e;
      }
      static toResponse(t) {
        return t instanceof e ? t : new e({ result: void 0 === t ? "<no result>" : t });
      }
    },
    M = class {
      contentBinding;
      messageApi;
      threadApi;
      get path() {
        return this.contentBinding.path;
      }
      constructor(e, t, r) {
        ((this.contentBinding = e),
          (this.messageApi = t),
          (this.threadApi = r),
          this.__internal_bindMethods());
      }
      __internal_bindMethods() {
        ((this.addToolResult = this.addToolResult.bind(this)),
          (this.resumeToolCall = this.resumeToolCall.bind(this)),
          (this.respondToToolApproval = this.respondToToolApproval.bind(this)),
          (this.getState = this.getState.bind(this)),
          (this.subscribe = this.subscribe.bind(this)));
      }
      getState() {
        return this.contentBinding.getState();
      }
      addToolResult(e) {
        let t = this.contentBinding.getState();
        if (!t) throw Error("Message part is not available");
        if ("tool-call" !== t.type)
          throw Error("Tried to add tool result to non-tool message part");
        if (!this.messageApi)
          throw Error("Message API is not available. This is likely a bug in assistant-ui.");
        if (!this.threadApi) throw Error("Thread API is not available");
        let r = this.messageApi.getState();
        if (!r) throw Error("Message is not available");
        let s = t.toolName,
          i = t.toolCallId,
          n = A.toResponse(e);
        this.threadApi
          .getState()
          .addToolResult({
            messageId: r.id,
            toolName: s,
            toolCallId: i,
            result: n.result,
            artifact: n.artifact,
            isError: n.isError,
          });
      }
      resumeToolCall(e) {
        let t = this.contentBinding.getState();
        if (!t) throw Error("Message part is not available");
        if ("tool-call" !== t.type)
          throw Error("Tried to resume tool call on non-tool message part");
        if (!this.threadApi) throw Error("Thread API is not available");
        let r = t.toolCallId;
        this.threadApi.getState().resumeToolCall({ toolCallId: r, payload: e });
      }
      respondToToolApproval(e) {
        let t = this.contentBinding.getState();
        if (!t) throw Error("Message part is not available");
        if ("tool-call" !== t.type)
          throw Error("Tried to respond to tool approval on non-tool message part");
        if (!t.approval || void 0 !== t.approval.approved || void 0 !== t.approval.resolution)
          throw Error("Tool call has no pending approval");
        if (!this.threadApi) throw Error("Thread API is not available");
        this.threadApi.getState().respondToToolApproval(
          ((e, t) => {
            let r, s;
            if ("optionId" in t) {
              let i = e.options?.find((e) => e.id === t.optionId);
              if (!i) throw Error(`Tool approval has no option with id "${t.optionId}"`);
              if ("approved" in t) r = t.approved;
              else {
                if (!Object.hasOwn(T, i.kind))
                  throw Error(
                    `Tool approval option "${i.id}" has a custom kind "${i.kind}"; respond with an explicit approved value instead`,
                  );
                r = T[i.kind];
              }
              s = i.id;
            } else r = t.approved;
            return {
              approvalId: e.id,
              approved: r,
              ...(void 0 !== s && { optionId: s }),
              ...(null != t.reason && { reason: t.reason }),
            };
          })(t.approval, e),
        );
      }
      subscribe(e) {
        return this.contentBinding.subscribe(e);
      }
    };
  let R = Object.freeze({ type: "complete" }),
    k = (e, t) => {
      let r = e.content[t];
      if (!r) return s;
      let i = ((e, t, r) => {
        if ("assistant" !== e.role) return R;
        if ("tool-call" === r.type)
          if (!r.result) return e.status;
          else return R;
        let s = t === Math.max(0, e.content.length - 1);
        return "requires-action" === e.status.type ? R : s ? e.status : R;
      })(e, t, r);
      return Object.freeze({ ...r, [d]: r[d], status: i });
    };
  var D = class {
      _core;
      _threadBinding;
      get path() {
        return this._core.path;
      }
      constructor(e, t) {
        ((this._core = e),
          (this._threadBinding = t),
          (this.composer = new I(
            new l({
              path: {
                ...this.path,
                ref: `${this.path.ref}${this.path.ref}.composer`,
                composerSource: "edit",
              },
              getState: this._getEditComposerRuntimeCore,
              subscribe: (e) => this._threadBinding.subscribe(e),
            }),
            () => this._threadBinding.getState().beginEdit(this._core.getState().id),
          )),
          this.__internal_bindMethods());
      }
      __internal_bindMethods() {
        ((this.reload = this.reload.bind(this)),
          (this.delete = this.delete.bind(this)),
          (this.getState = this.getState.bind(this)),
          (this.subscribe = this.subscribe.bind(this)),
          (this.getMessagePartByIndex = this.getMessagePartByIndex.bind(this)),
          (this.getMessagePartByToolCallId = this.getMessagePartByToolCallId.bind(this)),
          (this.getAttachmentByIndex = this.getAttachmentByIndex.bind(this)),
          (this.unstable_getCopyText = this.unstable_getCopyText.bind(this)),
          (this.speak = this.speak.bind(this)),
          (this.stopSpeaking = this.stopSpeaking.bind(this)),
          (this.submitFeedback = this.submitFeedback.bind(this)),
          (this.switchToBranch = this.switchToBranch.bind(this)));
      }
      composer;
      _getEditComposerRuntimeCore = () =>
        this._threadBinding.getState().getEditComposer(this._core.getState().id);
      getState() {
        return this._core.getState();
      }
      delete() {
        let e = this._core.getState();
        return this._threadBinding.getState().deleteMessage(e.id);
      }
      reload(e = {}) {
        let t = this._getEditComposerRuntimeCore(),
          r = t ?? this._threadBinding.getState().composer,
          { runConfig: s = (t ?? r).runConfig } = e,
          i = this._core.getState();
        if ("assistant" !== i.role) throw Error("Can only reload assistant messages");
        this._threadBinding
          .getState()
          .startRun({ parentId: i.parentId, sourceId: i.id, runConfig: s });
      }
      speak() {
        let e = this._core.getState();
        return this._threadBinding.getState().speak(e.id);
      }
      stopSpeaking() {
        let e = this._core.getState();
        if (this._threadBinding.getState().speech?.messageId === e.id)
          this._threadBinding.getState().stopSpeaking();
        else throw Error("Message is not being spoken");
      }
      submitFeedback({ type: e }) {
        let t = this._core.getState();
        this._threadBinding.getState().submitFeedback({ messageId: t.id, type: e });
      }
      switchToBranch({ position: e, branchId: t }) {
        let r = this._core.getState();
        if (t && e) throw Error("May not specify both branchId and position");
        if (!t && !e) throw Error("Must specify either branchId or position");
        let s = this._threadBinding.getState().getBranches(r.id),
          i = t;
        if (
          ("previous" === e ? (i = s[r.branchNumber - 2]) : "next" === e && (i = s[r.branchNumber]),
          !i)
        )
          throw Error("Branch not found");
        this._threadBinding.getState().switchToBranch(i);
      }
      unstable_getCopyText() {
        return E(this.getState());
      }
      subscribe(e) {
        return this._core.subscribe(e);
      }
      getMessagePartByIndex(e) {
        if (e < 0) throw Error("Message part index must be >= 0");
        return new M(
          new o({
            path: {
              ...this.path,
              ref: `${this.path.ref}${this.path.ref}.content[${e}]`,
              messagePartSelector: { type: "index", index: e },
            },
            getState: () => k(this.getState(), e),
            subscribe: (e) => this._core.subscribe(e),
          }),
          this._core,
          this._threadBinding,
        );
      }
      getMessagePartByToolCallId(e) {
        return new M(
          new o({
            path: {
              ...this.path,
              ref: this.path.ref + `${this.path.ref}.content[toolCallId=${JSON.stringify(e)}]`,
              messagePartSelector: { type: "toolCallId", toolCallId: e },
            },
            getState: () => {
              let t = this._core.getState(),
                r = t.content.findIndex((t) => "tool-call" === t.type && t.toolCallId === e);
              return -1 === r ? s : k(t, r);
            },
            subscribe: (e) => this._core.subscribe(e),
          }),
          this._core,
          this._threadBinding,
        );
      }
      getAttachmentByIndex(e) {
        return new v(
          new o({
            path: {
              ...this.path,
              ref: `${this.path.ref}${this.path.ref}.attachments[${e}]`,
              attachmentSource: "message",
              attachmentSelector: { type: "index", index: e },
            },
            getState: () => {
              let t = this.getState().attachments?.[e];
              return t ? { ...t, source: "message" } : s;
            },
            subscribe: (e) => this._core.subscribe(e),
          }),
        );
      }
    },
    P = class {
      get path() {
        return this._threadBinding.path;
      }
      get __internal_threadBinding() {
        return this._threadBinding;
      }
      _threadBinding;
      constructor(e, t) {
        let r = new o({
          path: e.path,
          getState: () => {
            var r, s;
            let i;
            return (
              (r = e.getState()),
              (s = t.getState()),
              (i = r.messages.at(-1)),
              Object.freeze({
                threadId: s.id,
                metadata: s,
                capabilities: r.capabilities,
                isDisabled: r.isDisabled,
                isLoading: r.isLoading,
                isRunning: r.isRunning ?? (i?.role === "assistant" && "running" === i.status.type),
                messages: r.messages,
                state: r.state,
                suggestions: r.suggestions,
                extras: r.extras,
                speech: r.speech,
                voice: r.voice,
              })
            );
          },
          subscribe: (r) => {
            let s = e.subscribe(r),
              i = t.subscribe(r);
            return () => {
              (s(), i());
            };
          },
        });
        ((this._threadBinding = {
          path: e.path,
          getState: () => e.getState(),
          getStateState: () => r.getState(),
          outerSubscribe: (t) => e.outerSubscribe(t),
          subscribe: (t) => e.subscribe(t),
        }),
          (this.composer = new x(
            new l({
              path: { ...this.path, ref: `${this.path.ref}.composer`, composerSource: "thread" },
              getState: () => this._threadBinding.getState().composer,
              subscribe: (e) => this._threadBinding.subscribe(e),
            }),
          )),
          this.__internal_bindMethods());
      }
      __internal_bindMethods() {
        ((this.append = this.append.bind(this)),
          (this.deleteMessage = this.deleteMessage.bind(this)),
          (this.resumeRun = this.resumeRun.bind(this)),
          (this.importExternalState = this.importExternalState.bind(this)),
          (this.exportExternalState = this.exportExternalState.bind(this)),
          (this.startRun = this.startRun.bind(this)),
          (this.cancelRun = this.cancelRun.bind(this)),
          (this.stopSpeaking = this.stopSpeaking.bind(this)),
          (this.connectVoice = this.connectVoice.bind(this)),
          (this.disconnectVoice = this.disconnectVoice.bind(this)),
          (this.muteVoice = this.muteVoice.bind(this)),
          (this.unmuteVoice = this.unmuteVoice.bind(this)),
          (this.getVoiceVolume = this.getVoiceVolume.bind(this)),
          (this.subscribeVoiceVolume = this.subscribeVoiceVolume.bind(this)),
          (this.export = this.export.bind(this)),
          (this.import = this.import.bind(this)),
          (this.reset = this.reset.bind(this)),
          (this.getMessageByIndex = this.getMessageByIndex.bind(this)),
          (this.getMessageById = this.getMessageById.bind(this)),
          (this.subscribe = this.subscribe.bind(this)),
          (this.unstable_on = this.unstable_on.bind(this)),
          (this.getModelContext = this.getModelContext.bind(this)),
          (this.getState = this.getState.bind(this)));
      }
      composer;
      getState() {
        return this._threadBinding.getStateState();
      }
      append(e) {
        var t;
        this._threadBinding
          .getState()
          .append(
            ((t = this._threadBinding.getState().messages),
            "string" == typeof e
              ? {
                  createdAt: new Date(),
                  parentId: t.at(-1)?.id ?? null,
                  sourceId: null,
                  runConfig: {},
                  role: "user",
                  content: [{ type: "text", text: e }],
                  attachments: [],
                  metadata: { custom: {} },
                }
              : {
                  createdAt: e.createdAt ?? new Date(),
                  parentId: e.parentId ?? t.at(-1)?.id ?? null,
                  sourceId: e.sourceId ?? null,
                  role: e.role ?? "user",
                  content: e.content,
                  attachments: e.attachments ?? [],
                  metadata: e.metadata ?? { custom: {} },
                  runConfig: e.runConfig ?? {},
                  startRun: e.startRun,
                }),
          );
      }
      deleteMessage(e) {
        return this._threadBinding.getState().deleteMessage(e);
      }
      subscribe(e) {
        return this._threadBinding.subscribe(e);
      }
      getModelContext() {
        return this._threadBinding.getState().getModelContext();
      }
      startRun(e) {
        return this._threadBinding
          .getState()
          .startRun({
            parentId: e.parentId ?? null,
            sourceId: e.sourceId ?? null,
            runConfig: e.runConfig ?? {},
          });
      }
      resumeRun(e) {
        return this._threadBinding
          .getState()
          .resumeRun({
            parentId: e.parentId ?? null,
            sourceId: e.sourceId ?? null,
            runConfig: e.runConfig ?? {},
            ...(e.stream ? { stream: e.stream } : {}),
          });
      }
      exportExternalState() {
        return this._threadBinding.getState().exportExternalState();
      }
      importExternalState(e) {
        this._threadBinding.getState().importExternalState(e);
      }
      cancelRun() {
        this._threadBinding.getState().cancelRun();
      }
      stopSpeaking() {
        return this._threadBinding.getState().stopSpeaking();
      }
      connectVoice() {
        this._threadBinding.getState().connectVoice();
      }
      disconnectVoice() {
        this._threadBinding.getState().disconnectVoice();
      }
      getVoiceVolume() {
        return this._threadBinding.getState().getVoiceVolume();
      }
      subscribeVoiceVolume(e) {
        return this._threadBinding.getState().subscribeVoiceVolume(e);
      }
      muteVoice() {
        this._threadBinding.getState().muteVoice();
      }
      unmuteVoice() {
        this._threadBinding.getState().unmuteVoice();
      }
      export() {
        return this._threadBinding.getState().export();
      }
      import(e) {
        this._threadBinding.getState().import(e);
      }
      reset(e) {
        this._threadBinding.getState().reset(e);
      }
      getMessageByIndex(e) {
        if (e < 0) throw Error("Message index must be >= 0");
        return this._getMessageRuntime(
          {
            ...this.path,
            ref: `${this.path.ref}.messages[${e}]`,
            messageSelector: { type: "index", index: e },
          },
          () => {
            let t = this._threadBinding.getState().messages,
              r = t[e];
            if (r) return { message: r, parentId: t[e - 1]?.id ?? null, index: e };
          },
        );
      }
      getMessageById(e) {
        return this._getMessageRuntime(
          {
            ...this.path,
            ref: `${this.path.ref}.messages[messageId=${JSON.stringify(e)}]`,
            messageSelector: { type: "messageId", messageId: e },
          },
          () => this._threadBinding.getState().getMessageById(e),
        );
      }
      _getMessageRuntime(e, t) {
        return new D(
          new o({
            path: e,
            getState: () => {
              let { message: e, parentId: r, index: i } = t() ?? {},
                { messages: n, speech: o } = this._threadBinding.getState();
              if (!e || void 0 === r || void 0 === i) return s;
              let a = this._threadBinding.getState().getBranches(e.id);
              return {
                ...e,
                [d]: e[d],
                index: i,
                isLast: n.at(-1)?.id === e.id,
                parentId: r,
                branchNumber: a.indexOf(e.id) + 1,
                branchCount: a.length,
                speech: o?.messageId === e.id ? o : void 0,
              };
            },
            subscribe: (e) => this._threadBinding.subscribe(e),
          }),
          this._threadBinding,
        );
      }
      _eventSubscriptionSubjects = new Map();
      unstable_on(e, t) {
        let r = this._eventSubscriptionSubjects.get(e);
        return (
          r ||
            ((r = new c({ event: e, binding: this._threadBinding })),
            this._eventSubscriptionSubjects.set(e, r)),
          r.subscribe(t)
        );
      }
    };
  let O = Promise.resolve(),
    j = (e, t) => {
      if (void 0 === t) return s;
      let r = e.getItemById(t);
      return r
        ? {
            id: r.id,
            remoteId: r.remoteId,
            externalId: r.externalId,
            title: r.title,
            status: r.status,
            lastMessageAt: r.lastMessageAt,
            custom: r.custom,
            isMain: r.id === e.mainThreadId,
          }
        : s;
    };
  var B = class {
      _core;
      _runtimeFactory;
      _getState;
      constructor(e, t = P) {
        ((this._core = e), (this._runtimeFactory = t));
        let r = new a({
          path: {},
          getState: () => ({
            mainThreadId: e.mainThreadId,
            newThreadId: e.newThreadId,
            threadIds: e.threadIds,
            archivedThreadIds: e.archivedThreadIds,
            isLoading: e.isLoading,
            isLoadingMore: e.isLoadingMore ?? !1,
            hasMore: e.hasMore ?? !1,
            threadItems: e.threadItems,
          }),
          subscribe: (t) => e.subscribe(t),
        });
        ((this._getState = r.getState.bind(r)),
          (this._mainThreadListItemRuntime = new u(
            new o({
              path: { ref: "threadItems[main]", threadSelector: { type: "main" } },
              getState: () => j(this._core, this._core.mainThreadId),
              subscribe: (e) => this._core.subscribe(e),
            }),
            this._core,
          )),
          (this.main = new t(
            new l({
              path: { ref: "threads.main", threadSelector: { type: "main" } },
              getState: () => e.getMainThreadRuntimeCore(),
              subscribe: (t) => e.subscribe(t),
            }),
            this._mainThreadListItemRuntime,
          )),
          this.__internal_bindMethods());
      }
      __internal_bindMethods() {
        ((this.switchToThread = this.switchToThread.bind(this)),
          (this.switchToNewThread = this.switchToNewThread.bind(this)),
          (this.getLoadThreadsPromise = this.getLoadThreadsPromise.bind(this)),
          (this.reload = this.reload.bind(this)),
          (this.loadMore = this.loadMore.bind(this)),
          (this.getState = this.getState.bind(this)),
          (this.subscribe = this.subscribe.bind(this)),
          (this.getById = this.getById.bind(this)),
          (this.getItemById = this.getItemById.bind(this)),
          (this.getItemByIndex = this.getItemByIndex.bind(this)),
          (this.getArchivedItemByIndex = this.getArchivedItemByIndex.bind(this)));
      }
      switchToThread(e, t) {
        return this._core.switchToThread(e, t);
      }
      switchToNewThread() {
        return this._core.switchToNewThread();
      }
      getLoadThreadsPromise() {
        return this._core.getLoadThreadsPromise();
      }
      reload() {
        return this._core.reload?.() ?? O;
      }
      loadMore() {
        return this._core.loadMore?.() ?? O;
      }
      getState() {
        return this._getState();
      }
      subscribe(e) {
        return this._core.subscribe(e);
      }
      _mainThreadListItemRuntime;
      main;
      get mainItem() {
        return this._mainThreadListItemRuntime;
      }
      getById(e) {
        return new this._runtimeFactory(
          new l({
            path: {
              ref: `threads[threadId=${JSON.stringify(e)}]`,
              threadSelector: { type: "threadId", threadId: e },
            },
            getState: () => this._core.getThreadRuntimeCore(e),
            subscribe: (e) => this._core.subscribe(e),
          }),
          this.mainItem,
        );
      }
      getItemByIndex(e) {
        return new u(
          new o({
            path: { ref: `threadItems[${e}]`, threadSelector: { type: "index", index: e } },
            getState: () => j(this._core, this._core.threadIds[e]),
            subscribe: (e) => this._core.subscribe(e),
          }),
          this._core,
        );
      }
      getArchivedItemByIndex(e) {
        return new u(
          new o({
            path: {
              ref: `archivedThreadItems[${e}]`,
              threadSelector: { type: "archiveIndex", index: e },
            },
            getState: () => j(this._core, this._core.archivedThreadIds[e]),
            subscribe: (e) => this._core.subscribe(e),
          }),
          this._core,
        );
      }
      getItemById(e) {
        return new u(
          new o({
            path: {
              ref: `threadItems[threadId=${e}]`,
              threadSelector: { type: "threadId", threadId: e },
            },
            getState: () => j(this._core, e),
            subscribe: (e) => this._core.subscribe(e),
          }),
          this._core,
        );
      }
    },
    N = class {
      _core;
      threads;
      _thread;
      constructor(e) {
        ((this._core = e),
          (this.threads = new B(e.threads)),
          (this._thread = this.threads.main),
          this.__internal_bindMethods());
      }
      __internal_bindMethods() {
        this.registerModelContextProvider = this.registerModelContextProvider.bind(this);
      }
      get thread() {
        return this._thread;
      }
      registerModelContextProvider(e) {
        return this._core.registerModelContextProvider(e);
      }
    },
    q = r(82414),
    L = class {
      _contextProvider = new q.w();
      registerModelContextProvider(e) {
        return this._contextProvider.registerModelContextProvider(e);
      }
      getModelContextProvider() {
        return this._contextProvider;
      }
    };
  let V = Object.freeze([]),
    J = "DEFAULT_THREAD_ID",
    F = Object.freeze([J]),
    $ = Object.freeze({ id: J, remoteId: void 0, externalId: void 0, status: "regular" }),
    z = Promise.resolve(),
    U = Object.freeze({ [J]: $ });
  var K = class {
    threadFactory;
    _mainThreadId = J;
    _threads = F;
    _archivedThreads = V;
    _threadData = U;
    adapter = {};
    get isLoading() {
      return this.adapter.isLoading ?? !1;
    }
    get newThreadId() {}
    get threadIds() {
      return this._threads;
    }
    get archivedThreadIds() {
      return this._archivedThreads;
    }
    get threadItems() {
      return this._threadData;
    }
    getLoadThreadsPromise() {
      return z;
    }
    _mainThread;
    get mainThreadId() {
      return this._mainThreadId;
    }
    constructor(e = {}, t) {
      ((this.threadFactory = t), this.__internal_setAdapter(e, !0));
    }
    getMainThreadRuntimeCore() {
      return this._mainThread;
    }
    getThreadRuntimeCore() {
      throw Error("Method not implemented.");
    }
    getItemById(e) {
      return this._threadData[e];
    }
    __internal_setAdapter(e, t = !1) {
      let r = this.adapter;
      this.adapter = e;
      let s = e.threadId ?? J,
        i = e.threads ?? V,
        n = e.archivedThreads ?? V,
        o = r.threadId ?? J,
        a = r.threads ?? V,
        l = r.archivedThreads ?? V;
      (t || o !== s || a !== i || l !== n) &&
        ((a !== i || l !== n || o !== s) &&
          (this._threadData = {
            ...U,
            ...Object.fromEntries(
              e.threads?.map((e) => [
                e.id,
                { ...e, remoteId: e.remoteId, externalId: e.externalId, status: "regular" },
              ]) ?? [],
            ),
            ...Object.fromEntries(
              e.archivedThreads?.map((e) => [
                e.id,
                { ...e, remoteId: e.remoteId, externalId: e.externalId, status: "archived" },
              ]) ?? [],
            ),
          }),
        a !== i && (this._threads = this.adapter.threads?.map((e) => e.id) ?? V),
        l !== n && (this._archivedThreads = this.adapter.archivedThreads?.map((e) => e.id) ?? V),
        (t || o !== s) && ((this._mainThreadId = s), (this._mainThread = this.threadFactory())),
        this._threadData[this._mainThreadId] ||
          (this._threadData = {
            ...this._threadData,
            [this._mainThreadId]: {
              id: this._mainThreadId,
              remoteId: void 0,
              externalId: void 0,
              status: "regular",
            },
          }),
        this._notifySubscribers());
    }
    async switchToThread(e, t) {
      if (this._mainThreadId === e) return;
      let r = this.adapter.onSwitchToThread;
      if (!r) throw Error("External store adapter does not support switching to thread");
      await r(e);
    }
    async switchToNewThread() {
      let e = this.adapter.onSwitchToNewThread;
      if (!e) throw Error("External store adapter does not support switching to new thread");
      await e();
    }
    async rename(e, t) {
      let r = this.adapter.onRename;
      if (!r) throw Error("External store adapter does not support renaming");
      await r(e, t);
    }
    async updateCustom(e, t) {
      let r = this.adapter.onUpdateCustom;
      if (!r) throw Error("External store adapter does not support updating custom metadata");
      await r(e, t);
    }
    async detach() {}
    async archive(e) {
      let t = this.adapter.onArchive;
      if (!t) throw Error("External store adapter does not support archiving");
      await t(e);
    }
    async unarchive(e) {
      let t = this.adapter.onUnarchive;
      if (!t) throw Error("External store adapter does not support unarchiving");
      await t(e);
    }
    async delete(e) {
      let t = this.adapter.onDelete;
      if (!t) throw Error("External store adapter does not support deleting");
      await t(e);
    }
    initialize(e) {
      return Promise.resolve({ remoteId: e, externalId: void 0 });
    }
    generateTitle() {
      throw Error("Method not implemented.");
    }
    _subscriptions = new Set();
    subscribe(e) {
      return (this._subscriptions.add(e), () => this._subscriptions.delete(e));
    }
    _notifySubscribers() {
      for (let e of this._subscriptions) e();
    }
  };
  let Y = (
    (e, t = 21) =>
    (r = t) => {
      let s = "",
        i = 0 | r;
      for (; i-- > 0; ) s += e[(Math.random() * e.length) | 0];
      return s;
    }
  )("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", 7);
  var Z = r(60772);
  let H = Symbol("aui.parse-partial-json-object.meta"),
    Q = (e) => {
      if (0 === e.length) return { [H]: { state: "partial", partialPath: [] } };
      try {
        let t = Z.parse(e);
        if ("object" != typeof t || null === t) throw Error("argsText is expected to be an object");
        return ((t[H] = { state: "complete", partialPath: [] }), t);
      } catch {
        try {
          let [t, r] = (function (e) {
              let t,
                r = ["ROOT"],
                s = -1,
                i = null,
                n = [];
              function o() {
                void 0 !== t && (n.push(JSON.parse(`"${t}"`)), (t = void 0));
              }
              function a(e, t, n) {
                switch (e) {
                  case '"':
                    ((s = t), r.pop(), r.push(n), r.push("INSIDE_STRING"), o());
                    break;
                  case "f":
                  case "t":
                  case "n":
                    ((s = t), (i = t), r.pop(), r.push(n), r.push("INSIDE_LITERAL"));
                    break;
                  case "-":
                    (r.pop(), r.push(n), r.push("INSIDE_NUMBER"), o());
                    break;
                  case "0":
                  case "1":
                  case "2":
                  case "3":
                  case "4":
                  case "5":
                  case "6":
                  case "7":
                  case "8":
                  case "9":
                    ((s = t), r.pop(), r.push(n), r.push("INSIDE_NUMBER"), o());
                    break;
                  case "{":
                    ((s = t), r.pop(), r.push(n), r.push("INSIDE_OBJECT_START"), o());
                    break;
                  case "[":
                    ((s = t), r.pop(), r.push(n), r.push("INSIDE_ARRAY_START"), o());
                }
              }
              function l(e, i) {
                switch (e) {
                  case ",":
                    (r.pop(), r.push("INSIDE_OBJECT_AFTER_COMMA"));
                    break;
                  case "}":
                    ((s = i), r.pop(), (t = n.pop()));
                }
              }
              function c(e, i) {
                switch (e) {
                  case ",":
                    (r.pop(), r.push("INSIDE_ARRAY_AFTER_COMMA"), (t = (Number(t) + 1).toString()));
                    break;
                  case "]":
                    ((s = i), r.pop(), (t = n.pop()));
                }
              }
              for (let o = 0; o < e.length; o++) {
                let u = e[o];
                switch (r[r.length - 1]) {
                  case "ROOT":
                    a(u, o, "FINISH");
                    break;
                  case "INSIDE_OBJECT_START":
                    switch (u) {
                      case '"':
                        (r.pop(), r.push("INSIDE_OBJECT_KEY"), (t = ""));
                        break;
                      case "}":
                        ((s = o), r.pop(), (t = n.pop()));
                    }
                    break;
                  case "INSIDE_OBJECT_AFTER_COMMA":
                    '"' === u && (r.pop(), r.push("INSIDE_OBJECT_KEY"), (t = ""));
                    break;
                  case "INSIDE_OBJECT_KEY":
                    switch (u) {
                      case '"':
                        (r.pop(), r.push("INSIDE_OBJECT_AFTER_KEY"));
                        break;
                      case "\\":
                        (r.push("INSIDE_STRING_ESCAPE"), (t += u));
                        break;
                      default:
                        t += u;
                    }
                    break;
                  case "INSIDE_OBJECT_AFTER_KEY":
                    ":" === u && (r.pop(), r.push("INSIDE_OBJECT_BEFORE_VALUE"));
                    break;
                  case "INSIDE_OBJECT_BEFORE_VALUE":
                    a(u, o, "INSIDE_OBJECT_AFTER_VALUE");
                    break;
                  case "INSIDE_OBJECT_AFTER_VALUE":
                    l(u, o);
                    break;
                  case "INSIDE_STRING":
                    switch (u) {
                      case '"':
                        (r.pop(), (s = o), (t = n.pop()));
                        break;
                      case "\\":
                        r.push("INSIDE_STRING_ESCAPE");
                        break;
                      default:
                        s = o;
                    }
                    break;
                  case "INSIDE_ARRAY_START":
                    "]" === u
                      ? ((s = o), r.pop(), (t = n.pop()))
                      : ((s = o), (t = "0"), a(u, o, "INSIDE_ARRAY_AFTER_VALUE"));
                    break;
                  case "INSIDE_ARRAY_AFTER_VALUE":
                    switch (u) {
                      case ",":
                        (r.pop(),
                          r.push("INSIDE_ARRAY_AFTER_COMMA"),
                          (t = (Number(t) + 1).toString()));
                        break;
                      case "]":
                        ((s = o), r.pop(), (t = n.pop()));
                        break;
                      default:
                        s = o;
                    }
                    break;
                  case "INSIDE_ARRAY_AFTER_COMMA":
                    a(u, o, "INSIDE_ARRAY_AFTER_VALUE");
                    break;
                  case "INSIDE_STRING_ESCAPE":
                    (r.pop(),
                      "INSIDE_STRING" === r[r.length - 1]
                        ? (s = o)
                        : "INSIDE_OBJECT_KEY" === r[r.length - 1] && (t += u));
                    break;
                  case "INSIDE_NUMBER":
                    switch (u) {
                      case "0":
                      case "1":
                      case "2":
                      case "3":
                      case "4":
                      case "5":
                      case "6":
                      case "7":
                      case "8":
                      case "9":
                        s = o;
                        break;
                      case "e":
                      case "E":
                      case "-":
                      case ".":
                        break;
                      case ",":
                        (r.pop(),
                          (t = n.pop()),
                          "INSIDE_ARRAY_AFTER_VALUE" === r[r.length - 1] && c(u, o),
                          "INSIDE_OBJECT_AFTER_VALUE" === r[r.length - 1] && l(u, o));
                        break;
                      case "}":
                        (r.pop(),
                          (t = n.pop()),
                          "INSIDE_OBJECT_AFTER_VALUE" === r[r.length - 1] && l(u, o));
                        break;
                      case "]":
                        (r.pop(),
                          (t = n.pop()),
                          "INSIDE_ARRAY_AFTER_VALUE" === r[r.length - 1] && c(u, o));
                        break;
                      default:
                        (r.pop(), (t = n.pop()));
                    }
                    break;
                  case "INSIDE_LITERAL": {
                    let t = e.substring(i, o + 1);
                    "false".startsWith(t) || "true".startsWith(t) || "null".startsWith(t)
                      ? (s = o)
                      : (r.pop(),
                        "INSIDE_OBJECT_AFTER_VALUE" === r[r.length - 1]
                          ? l(u, o)
                          : "INSIDE_ARRAY_AFTER_VALUE" === r[r.length - 1] && c(u, o));
                  }
                }
              }
              let u = e.slice(0, s + 1);
              for (let t = r.length - 1; t >= 0; t--)
                switch (r[t]) {
                  case "INSIDE_STRING":
                    u += '"';
                    break;
                  case "INSIDE_OBJECT_KEY":
                  case "INSIDE_OBJECT_AFTER_KEY":
                  case "INSIDE_OBJECT_AFTER_COMMA":
                  case "INSIDE_OBJECT_START":
                  case "INSIDE_OBJECT_BEFORE_VALUE":
                  case "INSIDE_OBJECT_AFTER_VALUE":
                    u += "}";
                    break;
                  case "INSIDE_ARRAY_START":
                  case "INSIDE_ARRAY_AFTER_COMMA":
                  case "INSIDE_ARRAY_AFTER_VALUE":
                    u += "]";
                    break;
                  case "INSIDE_LITERAL": {
                    let t = e.substring(i, e.length);
                    "true".startsWith(t)
                      ? (u += "true".slice(t.length))
                      : "false".startsWith(t)
                        ? (u += "false".slice(t.length))
                        : "null".startsWith(t) && (u += "null".slice(t.length));
                  }
                }
              return [u, n];
            })(e),
            s = Z.parse(t);
          if ("object" != typeof s || null === s)
            throw Error("argsText is expected to be an object");
          return ((s[H] = { state: "partial", partialPath: r }), s);
        } catch {
          return;
        }
      }
    },
    W = (e, t, r) => {
      if ("object" != typeof e || null === e) return t.state;
      if ("complete" === t.state) return "complete";
      if (0 === r.length) return t.state;
      let [s, ...i] = r;
      if (!Object.hasOwn(e, s)) return "partial";
      let [n, ...o] = t.partialPath;
      return s !== n ? "complete" : W(e[s], { state: "partial", partialPath: o }, i);
    },
    G = (e, t) => {
      let r = e?.[H];
      if (!r) throw Error("unable to determine object state");
      return W(e, r, t.map(String));
    },
    X = (e, t) => {
      if (e.startsWith("data-")) return { type: "data", name: e.substring(5), data: t };
    },
    ee = (e, t, r) => {
      let { role: s, id: i, createdAt: n, attachments: o, status: a, metadata: l } = e,
        c = { id: i ?? t, createdAt: n ?? new Date() },
        u = "string" == typeof e.content ? [{ type: "text", text: e.content }] : e.content;
      if ("user" !== s && o?.length)
        throw Error("attachments are only supported for user messages");
      if ("assistant" !== s && a) throw Error("status is only supported for assistant messages");
      if ("assistant" !== s && l?.steps)
        throw Error("metadata.steps is only supported for assistant messages");
      switch (s) {
        case "assistant":
          return {
            ...c,
            role: s,
            content: u
              .map((e) => {
                let t = e.type;
                switch (t) {
                  case "text":
                  case "reasoning":
                    if (!e.text?.trim()) return null;
                    return e;
                  case "file":
                  case "source":
                  case "data":
                  case "generative-ui":
                    return e;
                  case "image":
                    return (({ image: e, ...t }) =>
                      "string" != typeof e
                        ? null
                        : e.match(/^data:image\/(png|jpeg|jpg|gif|webp|svg\+xml);base64,(.*)$/) ||
                            /^(https:\/\/|blob:)/.test(e)
                          ? { ...t, image: e }
                          : (console.warn("Invalid image data format detected"), null))(e);
                  case "tool-call": {
                    let { parentId: t, messages: r, ...s } = e,
                      i = {
                        ...s,
                        toolCallId: e.toolCallId ?? `tool-${Y()}`,
                        ...(void 0 !== t && { parentId: t }),
                        ...(void 0 !== r && { messages: r }),
                      };
                    if (e.args)
                      return { ...i, args: e.args, argsText: e.argsText ?? JSON.stringify(e.args) };
                    return { ...i, args: Q(e.argsText ?? "") ?? {}, argsText: e.argsText ?? "" };
                  }
                  default: {
                    let r = X(t, e.data);
                    if (r) return r;
                    throw Error(`Unsupported assistant message part type: ${t}`);
                  }
                }
              })
              .filter((e) => !!e),
            status: a ?? r,
            metadata: {
              unstable_state: l?.unstable_state ?? null,
              unstable_annotations: l?.unstable_annotations ?? [],
              unstable_data: l?.unstable_data ?? [],
              custom: l?.custom ?? {},
              steps: l?.steps ?? [],
              ...(l?.timing && { timing: l.timing }),
              ...(l?.submittedFeedback && { submittedFeedback: l.submittedFeedback }),
              ...(l?.isOptimistic && { isOptimistic: !0 }),
            },
          };
        case "user":
          return {
            ...c,
            role: s,
            content: u.map((e) => {
              let t = e.type;
              switch (t) {
                case "text":
                case "image":
                case "audio":
                case "file":
                case "data":
                  return e;
                default: {
                  let r = X(t, e.data);
                  if (r) return r;
                  throw Error(`Unsupported user message part type: ${t}`);
                }
              }
            }),
            attachments: (o ?? []).map((e) => ({
              ...e,
              content: e.content.map((e) => X(e.type, e.data) ?? e),
            })),
            metadata: { custom: l?.custom ?? {} },
          };
        case "system":
          if (1 !== u.length || "text" !== u[0].type)
            throw Error("System messages must have exactly one text message part.");
          return { ...c, role: s, content: u, metadata: { custom: l?.custom ?? {} } };
        default:
          throw Error(`Unknown message role: ${s}`);
      }
    },
    et = Symbol("autoStatus"),
    er = Object.freeze(Object.assign({ type: "running" }, { [et]: !0 })),
    es = Object.freeze(Object.assign({ type: "complete", reason: "unknown" }, { [et]: !0 })),
    ei = Object.freeze(
      Object.assign({ type: "requires-action", reason: "tool-calls" }, { [et]: !0 }),
    ),
    en = Object.freeze(
      Object.assign({ type: "requires-action", reason: "interrupt" }, { [et]: !0 }),
    ),
    eo = (e, t, r, s, i) =>
      e && i
        ? Object.assign({ type: "incomplete", reason: "error", error: i }, { [et]: !0 })
        : e && t
          ? er
          : r
            ? en
            : s
              ? ei
              : es,
    ea = (e) => {
      let t = e.map((e) => ee(e, Y(), eo(!1, !1, !1, !1, void 0)));
      return { messages: t.map((e, r) => ({ parentId: r > 0 ? t[r - 1].id : null, message: e })) };
    },
    el = (e) => (e.next ? el(e.next) : "current" in e ? e : null);
  var ec = class {
      func;
      _value = null;
      constructor(e) {
        this.func = e;
      }
      get value() {
        return (null === this._value && (this._value = this.func()), this._value);
      }
      dirty() {
        this._value = null;
      }
    },
    eu = class {
      messages = new Map();
      head = null;
      root = { children: [], next: null };
      updateLevels(e, t) {
        for (let r of ((e.level = t), e.children)) {
          let e = this.messages.get(r);
          e && this.updateLevels(e, t + 1);
        }
      }
      performOp(e, t, r) {
        let s = t.prev ?? this.root,
          i = e ?? this.root;
        if ("relink" !== r || s !== i) {
          if (
            "link" !== r &&
            ((s.children = s.children.filter((e) => e !== t.current.id)), s.next === t)
          ) {
            let e = s.children.at(-1),
              t = e ? this.messages.get(e) : null;
            if (void 0 === t)
              throw Error(
                "MessageRepository(performOp/cut): Fallback sibling message not found. This is likely an internal bug in assistant-ui.",
              );
            s.next = t;
          }
          if ("cut" !== r) {
            for (let r = e; r; r = r.prev)
              if (r.current.id === t.current.id)
                throw Error(
                  "MessageRepository(performOp/link): A message with the same id already exists in the parent tree. This error occurs if the same message id is found multiple times. This is likely an internal bug in assistant-ui.",
                );
            ((i.children = [...i.children, t.current.id]),
              (el(t) === this.head || null === i.next) && (i.next = t),
              (t.prev = e));
            let r = e ? e.level + 1 : 0;
            this.updateLevels(t, r);
          }
        }
      }
      _messages = new ec(() => {
        let e = Array((this.head?.level ?? -1) + 1);
        for (let t = this.head; t; t = t.prev) e[t.level] = t.current;
        return e;
      });
      get headId() {
        return this.head?.current.id ?? null;
      }
      get canonicalHeadId() {
        let e = this.head;
        for (; e?.current.metadata?.isOptimistic; ) e = e.prev;
        return e?.current.id ?? null;
      }
      getMessages(e) {
        if (void 0 === e || e === this.head?.current.id) return this._messages.value;
        let t = this.messages.get(e);
        if (!t)
          throw Error(
            "MessageRepository(getMessages): Head message not found. This is likely an internal bug in assistant-ui.",
          );
        let r = Array(t.level + 1);
        for (let e = t; e; e = e.prev) r[e.level] = e.current;
        return r;
      }
      addOrUpdateMessage(e, t) {
        let r = this.messages.get(t.id),
          s = e ? this.messages.get(e) : null;
        if (void 0 === s)
          throw Error(
            "MessageRepository(addOrUpdateMessage): Parent message not found. This is likely an internal bug in assistant-ui.",
          );
        if (r) {
          ((r.current = t), this.performOp(s, r, "relink"), this._messages.dirty());
          return;
        }
        let i = { prev: s, current: t, next: null, children: [], level: s ? s.level + 1 : 0 };
        (this.messages.set(t.id, i),
          this.performOp(s, i, "link"),
          this.head === s && (this.head = i),
          this._messages.dirty());
      }
      getMessage(e) {
        let t = this.messages.get(e);
        if (!t)
          throw Error(
            "MessageRepository(updateMessage): Message not found. This is likely an internal bug in assistant-ui.",
          );
        return { parentId: t.prev?.current.id ?? null, message: t.current, index: t.level };
      }
      deleteMessage(e, t) {
        let r = this.messages.get(e);
        if (!r)
          throw Error(
            "MessageRepository(deleteMessage): Message not found. This is likely an internal bug in assistant-ui.",
          );
        let s = void 0 === t ? r.prev : null === t ? null : this.messages.get(t);
        if (void 0 === s)
          throw Error(
            "MessageRepository(deleteMessage): Replacement not found. This is likely an internal bug in assistant-ui.",
          );
        for (let e of r.children) {
          let t = this.messages.get(e);
          if (!t)
            throw Error(
              "MessageRepository(deleteMessage): Child message not found. This is likely an internal bug in assistant-ui.",
            );
          this.performOp(s, t, "relink");
        }
        (this.performOp(null, r, "cut"),
          this.messages.delete(e),
          this.head === r && (this.head = el(s ?? this.root)),
          this._messages.dirty());
      }
      getBranches(e) {
        let t = this.messages.get(e);
        if (!t)
          throw Error(
            "MessageRepository(getBranches): Message not found. This is likely an internal bug in assistant-ui.",
          );
        let { children: r } = t.prev ?? this.root;
        return r;
      }
      evictOffBranchOptimisticMessages(e, t) {
        if (!e) return;
        let r = new Set();
        for (let e = t; e; e = e.prev) r.add(e.current.id);
        let s = [];
        for (let t = e; t && !r.has(t.current.id); t = t.prev)
          t.current.metadata?.isOptimistic && s.push(t.current.id);
        for (let e of s) this.messages.has(e) && this.deleteMessage(e);
      }
      switchToBranch(e) {
        let t = this.messages.get(e);
        if (!t)
          throw Error(
            "MessageRepository(switchToBranch): Branch not found. This is likely an internal bug in assistant-ui.",
          );
        let r = this.head;
        (((t.prev ?? this.root).next = t),
          (this.head = el(t)),
          this.evictOffBranchOptimisticMessages(r, this.head),
          this._messages.dirty());
      }
      resetHead(e) {
        if (null === e) return void this.clear();
        let t = this.messages.get(e);
        if (!t)
          throw Error(
            "MessageRepository(resetHead): Branch not found. This is likely an internal bug in assistant-ui.",
          );
        let r = this.head;
        if (t.children.length > 0) {
          let e = (t) => {
            for (let r of t.children) {
              let t = this.messages.get(r);
              t && (e(t), this.messages.delete(r));
            }
          };
          (e(t), (t.children = []), (t.next = null));
        }
        this.head = t;
        for (let e = t; e; e = e.prev) e.prev ? (e.prev.next = e) : (this.root.next = e);
        (this.evictOffBranchOptimisticMessages(r, this.head), this._messages.dirty());
      }
      clear() {
        (this.messages.clear(),
          (this.head = null),
          (this.root = { children: [], next: null }),
          this._messages.dirty());
      }
      export() {
        let e = [];
        for (let [, t] of this.messages) {
          if (t.current.metadata?.isOptimistic) continue;
          let r = t.prev;
          for (; r && r.current.metadata?.isOptimistic; ) r = r.prev;
          e.push({ message: t.current, parentId: r?.current.id ?? null });
        }
        return { headId: this.canonicalHeadId, messages: e };
      }
      import({ headId: e, messages: t }) {
        for (let { message: e, parentId: r } of t) this.addOrUpdateMessage(r, e);
        this.resetHead(e ?? t.at(-1)?.message.id ?? null);
      }
    };
  let ed = Object.freeze([]);
  function eh(e) {
    return null != e && "object" == typeof e && !Array.isArray(e);
  }
  function ep(e, t = 0) {
    return (
      !(t > 100) &&
      (null === e ||
        "string" == typeof e ||
        "boolean" == typeof e ||
        ("number" == typeof e
          ? !Number.isNaN(e) && Number.isFinite(e)
          : Array.isArray(e)
            ? e.every((e) => ep(e, t + 1))
            : !!eh(e) && Object.entries(e).every(([e, r]) => "string" == typeof e && ep(r, t + 1))))
    );
  }
  let eg = (e, t, r) => {
      if (e === t) return !0;
      if (r > 100 || null == e || null == t) return !1;
      if (Array.isArray(e))
        return !!Array.isArray(t) && e.length === t.length && e.every((e, s) => eg(e, t[s], r + 1));
      if (Array.isArray(t) || !eh(e) || !eh(t)) return !1;
      let s = Object.keys(e),
        i = Object.keys(t);
      return s.length === i.length && s.every((s) => Object.hasOwn(t, s) && eg(e[s], t[s], r + 1));
    },
    em = (e, t) => !!ep(e) && !!ep(t) && eg(e, t, 0),
    ef = (e) => {
      if (!eh(e)) return;
      let t = e.id;
      return "string" == typeof t || "number" == typeof t ? t : void 0;
    };
  function eb(e, t, r) {
    if (!eh(e) || !eh(t)) return t;
    let s = eh(r?.arrayBaseline) ? r.arrayBaseline : e,
      i = { ...e };
    for (let [e, n] of Object.entries(t)) {
      let t = s[e];
      Array.isArray(t) && eh(n)
        ? (i[e] = (function (e, t, r) {
            let s = Array.isArray(t.set) ? [...t.set] : [...e];
            if ((!0 === t.clear && (s = []), Array.isArray(t.remove) && t.remove.length > 0)) {
              let e = new Set(t.remove);
              s = s.filter((t) => {
                let r = ef(t);
                return void 0 !== r ? !e.has(r) : !e.has(t);
              });
            }
            let i = t.update;
            return (
              Array.isArray(i) &&
                i.length > 0 &&
                (s = s.map((e) => {
                  let t = ef(e);
                  if (void 0 === t || !eh(e)) return e;
                  let r = i.find((e) => eh(e) && e.id === t);
                  return r ? { ...e, ...r } : e;
                })),
              Array.isArray(t.add) &&
                t.add.length > 0 &&
                (s = [
                  ...s,
                  ...(r
                    ? t.add.map((e) => {
                        if (!eh(e) || void 0 !== e.id) return e;
                        let t = r();
                        return void 0 === t ? e : { ...e, id: t };
                      })
                    : t.add),
                ]),
              s
            );
          })(
            t,
            n,
            r?.idFactory && (void 0 === r.idKeyedFields || r.idKeyedFields.has(e))
              ? () => r.idFactory?.(e)
              : void 0,
          ))
        : (i[e] = n);
    }
    return i;
  }
  let e_ = (e) => {
      if (e && "object" == typeof e) return "tool-call" === e.type ? e : void 0;
    },
    ev = (e, t) => {
      if (!e.args || "object" != typeof e.args) return !1;
      let r = eh(e.result) ? e.result : void 0;
      if (r?.success === !1) return !1;
      if ("string" == typeof r?.id) return r.id === t;
      let s = e.args.id;
      return s === t || void 0 === s;
    },
    ey = (e) => {
      let t = eh(e) ? e.addedItemIds : void 0;
      if (!eh(t)) return;
      let r = new Map();
      for (let [e, s] of Object.entries(t)) {
        if (!Array.isArray(s)) continue;
        let t = s.filter((e) => "string" == typeof e);
        t.length > 0 && r.set(e, t);
      }
      if (0 !== r.size) return (e) => r.get(e)?.shift();
    },
    eS = new WeakMap();
  function ew(e, t) {
    if (!e) return;
    let { interactables: r, ...s } = e,
      i = { ...s };
    if (Array.isArray(r)) {
      let e = [];
      for (let s of r) {
        let r = (function (e, t, r) {
          let s = (function (e, t, r) {
              let s = eS.get(e);
              s || ((s = new Map()), eS.set(e, s));
              let i = s.get(r);
              i || ((i = new Map()), s.set(r, i));
              let n = i.get(t);
              if (n) return n;
              let o = `update_${r.replace(/[^a-zA-Z0-9_-]/g, "_")}`,
                a = [],
                l = () => a[a.length - 1];
              for (let s of e) {
                if ("user" === s.role) {
                  let e = (function (e) {
                    let t = e.metadata;
                    if (!t || "object" != typeof t) return;
                    let r = t.custom;
                    if (!r || "object" != typeof r) return;
                    let s = r.interactables;
                    return Array.isArray(s) ? s : void 0;
                  })(s)?.find((e) => e.id === t);
                  if (!e) continue;
                  if (e.partial) {
                    let t = l();
                    t && a.push({ state: eb(t.state, e.state), origin: "user-edit" });
                  } else a.push({ state: e.state, origin: "user-edit" });
                  continue;
                }
                if ("assistant" === s.role)
                  for (let e of s.content ?? []) {
                    let s = e_(e);
                    if (s) {
                      if (s.toolCallId === t && s.toolName === r)
                        s.args &&
                          "object" == typeof s.args &&
                          a.push({ state: s.args, origin: "create", toolCallId: t });
                      else if (s.toolName === o && ev(s, t)) {
                        let e = l();
                        if (e) {
                          let { id: t, ...r } = s.args,
                            i = ey(s.result);
                          a.push({
                            state: i ? eb(e.state, r, { idFactory: i }) : eb(e.state, r),
                            origin: "update",
                            toolCallId: s.toolCallId,
                          });
                        }
                      }
                    }
                  }
              }
              return (i.set(t, a), a);
            })(e, t, r),
            i = s[s.length - 1];
          return i ? { state: i.state } : void 0;
        })(t, s.id, s.name);
        if (!r) {
          e.push({ id: s.id, name: s.name, state: s.state });
          continue;
        }
        if (em(s.state, r.state)) continue;
        let i = (function (e, t) {
          if (!eh(e) || !eh(t)) return;
          for (let r of Object.keys(e)) if (!(r in t)) return;
          let r = {};
          for (let [s, i] of Object.entries(t)) (s in e && em(e[s], i)) || (r[s] = i);
          let s = Object.keys(r).length;
          if (0 !== s && s !== Object.keys(t).length) return r;
        })(r.state, s.state);
        e.push(
          i
            ? { id: s.id, name: s.name, state: i, partial: !0 }
            : { id: s.id, name: s.name, state: s.state },
        );
      }
      e.length && (i.interactables = e);
    }
    return Object.keys(i).length ? i : void 0;
  }
  function ex(e, t) {
    if ("*" === t) return !0;
    let r = t.split(",").map((e) => e.trim().toLowerCase()),
      s = `.${e.name.split(".").pop().toLowerCase()}`,
      i = e.type.split(";", 1)[0].trim().toLowerCase();
    for (let e of r) {
      if ((e.startsWith(".") && e === s) || (e.includes("/") && e === i)) return !0;
      if (e.endsWith("/*")) {
        let t = e.split("/")[0];
        if (i.startsWith(`${t}/`)) return !0;
      }
    }
    return !1;
  }
  var eI = class extends i {
      isEditing = !0;
      enrichWithComposerMetadata(e, t) {
        return t
          ? { ...e, metadata: { ...e.metadata, custom: { ...e.metadata?.custom, ...t } } }
          : e;
      }
      get attachmentAccept() {
        return this.getAttachmentAdapter()?.accept ?? "*";
      }
      _attachments = [];
      get attachments() {
        return this._attachments;
      }
      setAttachments(e) {
        ((this._attachments = e), this._notifySubscribers());
      }
      get isEmpty() {
        return !this.text.trim() && !this.attachments.length;
      }
      _text = "";
      get text() {
        return this._text;
      }
      _role = "user";
      get role() {
        return this._role;
      }
      _runConfig = {};
      get runConfig() {
        return this._runConfig;
      }
      _quote = void 0;
      get quote() {
        return this._quote;
      }
      setQuote(e) {
        this._quote !== e && ((this._quote = e), this._notifySubscribers());
      }
      setText(e) {
        if (this._text !== e) {
          if (((this._text = e), this._dictation)) {
            ((this._dictationBaseText = e), (this._currentInterimText = ""));
            let { status: t, inputDisabled: r } = this._dictation;
            this._dictation = r ? { status: t, inputDisabled: r } : { status: t };
          }
          this._notifySubscribers();
        }
      }
      setRole(e) {
        this._role !== e && ((this._role = e), this._notifySubscribers());
      }
      setRunConfig(e) {
        this._runConfig !== e && ((this._runConfig = e), this._notifySubscribers());
      }
      _emptyTextAndAttachments() {
        ((this._attachments = []), (this._text = ""), this._notifySubscribers());
      }
      async _onClearAttachments() {
        let e = this.getAttachmentAdapter();
        if (e) {
          let t = this._attachments.filter((e) => "complete" !== e.status.type);
          await Promise.all(t.map((t) => e.remove(t)));
        }
      }
      async reset() {
        if (
          0 === this._attachments.length &&
          "" === this._text &&
          "user" === this._role &&
          0 === Object.keys(this._runConfig).length &&
          void 0 === this._quote
        )
          return;
        ((this._role = "user"), (this._runConfig = {}), (this._quote = void 0));
        let e = this._onClearAttachments();
        (this._emptyTextAndAttachments(), await e);
      }
      async clearAttachments() {
        let e = this._onClearAttachments();
        (this.setAttachments([]), await e);
      }
      async send(e) {
        let t;
        if (!this.canSend) return;
        this._dictationSession && (this._dictationSession.cancel(), this._cleanupDictation());
        let r = this.getAttachmentAdapter(),
          s =
            this.attachments.length > 0
              ? Promise.all(
                  this.attachments.map(async (e) => {
                    if ("complete" === e.status.type) return e;
                    if (!r) throw Error("Attachments are not supported");
                    return await r.send(e);
                  }),
                )
              : [],
          i = this.attachments,
          n = this.text,
          o = this._quote;
        ((this._quote = void 0), this._emptyTextAndAttachments());
        try {
          t = await s;
        } catch (e) {
          throw (
            this.isEmpty &&
              void 0 === this._quote &&
              ((this._attachments = i),
              (this._text = n),
              (this._quote = o),
              this._notifySubscribers()),
            e
          );
        }
        let a = {
          createdAt: new Date(),
          role: this.role,
          content: n ? [{ type: "text", text: n }] : [],
          attachments: t,
          runConfig: this.runConfig,
          metadata: { custom: { ...(o ? { quote: o } : {}) } },
        };
        (this.handleSend(a, e), this._notifyEventSubscribers("send", {}));
      }
      cancel() {
        this.handleCancel();
      }
      get queue() {
        return ed;
      }
      steerQueueItem(e) {}
      removeQueueItem(e) {}
      async addAttachment(e) {
        let t;
        if (!(e instanceof File)) {
          let t = this.getAttachmentAdapter();
          if (t && !ex({ name: e.name, type: e.contentType ?? "" }, t.accept)) {
            let r = `File type ${e.contentType || "unknown"} is not accepted. Accepted types: ${t.accept}`,
              s = Error(r);
            throw (this._safeEmitAttachmentAddError("not-accepted", r, void 0, s), s);
          }
          let r = {
            id: e.id ?? Y(),
            type: e.type ?? "document",
            name: e.name,
            contentType: e.contentType,
            content: e.content,
            status: { type: "complete" },
          };
          ((this._attachments = [...this._attachments, r]),
            this._notifySubscribers(),
            this._notifyEventSubscribers("attachmentAdd", {}));
          return;
        }
        let r = (e) => {
            let t = this._attachments.findIndex((t) => t.id === e.id);
            (-1 !== t
              ? (this._attachments = [
                  ...this._attachments.slice(0, t),
                  e,
                  ...this._attachments.slice(t + 1),
                ])
              : (this._attachments = [...this._attachments, e]),
              this._notifySubscribers());
          },
          s = this.getAttachmentAdapter();
        if (!s) {
          let e = "Attachments are not supported",
            t = Error(e);
          throw (this._safeEmitAttachmentAddError("no-adapter", e, void 0, t), t);
        }
        if (!ex({ name: e.name, type: e.type }, s.accept)) {
          let t = `File type ${e.type || "unknown"} is not accepted. Accepted types: ${s.accept}`,
            r = Error(t);
          throw (this._safeEmitAttachmentAddError("not-accepted", t, void 0, r), r);
        }
        try {
          let i = s.add({ file: e });
          if (Symbol.asyncIterator in i) for await (let e of i) ((t = e), r(e));
          else ((t = await i), r(t));
        } catch (e) {
          throw (
            t &&
              r({
                ...t,
                status: {
                  type: "incomplete",
                  reason: "error",
                  message: e instanceof Error ? e.message : String(e),
                },
              }),
            this._safeEmitAttachmentAddError(
              "adapter-error",
              e instanceof Error ? e.message : String(e),
              t?.id,
              e instanceof Error ? e : void 0,
            ),
            e
          );
        }
        t?.status.type === "incomplete" && "error" === t.status.reason
          ? this._safeEmitAttachmentAddError(
              "adapter-error",
              t.status.message ?? "Attachment upload did not complete successfully.",
              t.id,
            )
          : this._notifyEventSubscribers("attachmentAdd", {});
      }
      _safeEmitAttachmentAddError(e, t, r, s) {
        try {
          this._notifyEventSubscribers("attachmentAddError", {
            reason: e,
            message: t,
            ...(void 0 !== r && { attachmentId: r }),
            ...(void 0 !== s && { error: s }),
          });
        } catch (e) {
          console.error("[assistant-ui] attachmentAddError subscriber threw:", e);
        }
      }
      async removeAttachment(e) {
        let t = this._attachments.findIndex((t) => t.id === e);
        if (-1 === t) throw Error("Attachment not found");
        let r = this._attachments[t];
        if ("complete" !== r.status.type) {
          let e = this.getAttachmentAdapter();
          if (!e) throw Error("Attachments are not supported");
          await e.remove(r);
        }
        ((this._attachments = this._attachments.filter((t) => t.id !== e)),
          this._notifySubscribers());
      }
      _dictation;
      _dictationSession;
      _dictationUnsubscribes = [];
      _dictationBaseText = "";
      _currentInterimText = "";
      _dictationSessionIdCounter = 0;
      _activeDictationSessionId;
      _isCleaningDictation = !1;
      get dictation() {
        return this._dictation;
      }
      _isActiveSession(e, t) {
        return this._activeDictationSessionId === e && this._dictationSession === t;
      }
      startDictation() {
        let e = this.getDictationAdapter();
        if (!e) throw Error("Dictation adapter not configured");
        if (this._dictationSession) {
          for (let e of this._dictationUnsubscribes) e();
          ((this._dictationUnsubscribes = []),
            this._dictationSession.stop().catch(() => {}),
            (this._dictationSession = void 0));
        }
        let t = e.disableInputDuringDictation ?? !1;
        ((this._dictationBaseText = this._text), (this._currentInterimText = ""));
        let r = e.listen();
        this._dictationSession = r;
        let s = ++this._dictationSessionIdCounter;
        ((this._activeDictationSessionId = s),
          (this._dictation = { status: r.status, inputDisabled: t }),
          this._notifySubscribers());
        let i = r.onSpeech((e) => {
          if (!this._isActiveSession(s, r)) return;
          let t = !1 !== e.isFinal,
            i =
              this._dictationBaseText && !this._dictationBaseText.endsWith(" ") && e.transcript
                ? " "
                : "";
          if (t) {
            if (
              ((this._dictationBaseText = this._dictationBaseText + i + e.transcript),
              (this._currentInterimText = ""),
              (this._text = this._dictationBaseText),
              this._dictation)
            ) {
              let { transcript: e, ...t } = this._dictation;
              this._dictation = t;
            }
            this._notifySubscribers();
          } else
            ((this._currentInterimText = i + e.transcript),
              (this._text = this._dictationBaseText + this._currentInterimText),
              this._dictation &&
                (this._dictation = { ...this._dictation, transcript: e.transcript }),
              this._notifySubscribers());
        });
        this._dictationUnsubscribes.push(i);
        let n = r.onSpeechStart(() => {
          this._isActiveSession(s, r) &&
            ((this._dictation = {
              status: { type: "running" },
              inputDisabled: t,
              ...(this._dictation?.transcript && { transcript: this._dictation.transcript }),
            }),
            this._notifySubscribers());
        });
        this._dictationUnsubscribes.push(n);
        let o = r.onSpeechEnd(() => {
          this._cleanupDictation({ sessionId: s });
        });
        this._dictationUnsubscribes.push(o);
        let a = setInterval(() => {
          this._isActiveSession(s, r) &&
            "ended" === r.status.type &&
            this._cleanupDictation({ sessionId: s });
        }, 100);
        this._dictationUnsubscribes.push(() => clearInterval(a));
      }
      stopDictation() {
        if (!this._dictationSession) return;
        let e = this._dictationSession,
          t = this._activeDictationSessionId;
        e.stop().finally(() => {
          this._cleanupDictation({ sessionId: t });
        });
      }
      _cleanupDictation(e) {
        if (
          (e?.sessionId === void 0 || e.sessionId === this._activeDictationSessionId) &&
          !this._isCleaningDictation
        ) {
          this._isCleaningDictation = !0;
          try {
            for (let e of this._dictationUnsubscribes) e();
            ((this._dictationUnsubscribes = []),
              (this._dictationSession = void 0),
              (this._activeDictationSessionId = void 0),
              (this._dictation = void 0),
              (this._dictationBaseText = ""),
              (this._currentInterimText = ""),
              this._notifySubscribers());
          } finally {
            this._isCleaningDictation = !1;
          }
        }
      }
      _eventSubscribers = new Map();
      _notifyEventSubscribers(e, t) {
        let r = this._eventSubscribers.get(e);
        if (r) for (let e of r) e(t);
      }
      unstable_on(e, t) {
        let r = this._eventSubscribers.get(e);
        return (
          r || ((r = new Set()), this._eventSubscribers.set(e, r)),
          r.add(t),
          () => {
            this._eventSubscribers.get(e)?.delete(t);
          }
        );
      }
    },
    eE = class extends eI {
      runtime;
      _canCancel = !1;
      get canCancel() {
        return this._canCancel;
      }
      get canSend() {
        return !this.isEmpty && !this.runtime.isSendDisabled;
      }
      get queue() {
        return this.runtime.getQueueItems?.() ?? ed;
      }
      steerQueueItem(e) {
        this.runtime.steerQueueItem?.(e);
      }
      removeQueueItem(e) {
        this.runtime.removeQueueItem?.(e);
      }
      getAttachmentAdapter() {
        return this.runtime.adapters?.attachments;
      }
      getDictationAdapter() {
        return this.runtime.adapters?.dictation;
      }
      constructor(e) {
        (super(), (this.runtime = e), this.connect());
      }
      connect() {
        let e = this.runtime.isSendDisabled,
          t = this.queue;
        return this.runtime.subscribe(() => {
          let r = !1;
          (this.canCancel !== this.runtime.capabilities.cancel &&
            ((this._canCancel = this.runtime.capabilities.cancel), (r = !0)),
            e !== this.runtime.isSendDisabled && ((e = this.runtime.isSendDisabled), (r = !0)),
            t !== this.queue && ((t = this.queue), (r = !0)),
            r && this._notifySubscribers());
        });
      }
      async handleSend(e, t) {
        let r = ew(this.runtime.getModelContext().unstable_composerMetadata, this.runtime.messages),
          s = this.enrichWithComposerMetadata(e, r);
        this.runtime.append({
          ...s,
          parentId: this.runtime.messages.at(-1)?.id ?? null,
          sourceId: null,
          startRun: t?.startRun,
          steer: t?.steer,
        });
      }
      async handleCancel() {
        this.runtime.cancelRun();
      }
    },
    eT = class extends eI {
      runtime;
      endEditCallback;
      get canCancel() {
        return !0;
      }
      get canSend() {
        return !this.isEmpty;
      }
      getAttachmentAdapter() {
        return this.runtime.adapters?.attachments;
      }
      getDictationAdapter() {
        return this.runtime.adapters?.dictation;
      }
      _previousText;
      _previousAttachments;
      _nonTextPassthrough;
      _parentId;
      _sourceId;
      constructor(e, t, { parentId: r, message: s }) {
        (super(),
          (this.runtime = e),
          (this.endEditCallback = t),
          (this._parentId = r),
          (this._sourceId = s.id),
          (this._previousText = E(s)),
          this.setText(this._previousText),
          this.setRole(s.role),
          "user" === s.role
            ? ((this._previousAttachments = [
                ...(s.attachments ?? []),
                ...(function (e) {
                  let t = [];
                  for (let r of e)
                    "text" !== r.type &&
                      t.push(
                        (function (e) {
                          let t = Y();
                          return "image" === e.type
                            ? {
                                id: t,
                                type: "image",
                                name: e.filename ?? "image",
                                content: [e],
                                status: { type: "complete" },
                              }
                            : "file" === e.type
                              ? {
                                  id: t,
                                  type: "document",
                                  name: e.filename ?? "document",
                                  contentType: e.mimeType,
                                  content: [e],
                                  status: { type: "complete" },
                                }
                              : "audio" === e.type
                                ? {
                                    id: t,
                                    type: "audio",
                                    name: `audio.${e.audio.format}`,
                                    contentType: `audio/${e.audio.format}`,
                                    content: [e],
                                    status: { type: "complete" },
                                  }
                                : {
                                    id: t,
                                    type: "data",
                                    name: e.name,
                                    content: [e],
                                    status: { type: "complete" },
                                  };
                        })(r),
                      );
                  return t;
                })(s.content),
              ]),
              (this._nonTextPassthrough = []))
            : ((this._previousAttachments = s.attachments ?? []),
              (this._nonTextPassthrough = s.content.filter((e) => "text" !== e.type))),
          this.setAttachments(this._previousAttachments),
          this.setRunConfig({ ...e.composer.runConfig }));
      }
      get parentId() {
        return this._parentId;
      }
      get sourceId() {
        return this._sourceId;
      }
      async handleSend(e, t) {
        var r, s;
        let i = E(e),
          n =
            ((r = e.attachments ?? []),
            (s = this._previousAttachments),
            !(r.length === s.length && r.every((e, t) => e.id === s[t].id)));
        if (i !== this._previousText || n || t?.startRun) {
          let r =
              this._nonTextPassthrough.length > 0
                ? [...e.content, ...this._nonTextPassthrough]
                : e.content,
            s = this.runtime.messages,
            i = null === this._parentId ? -1 : s.findIndex((e) => e.id === this._parentId),
            n = ew(this.runtime.getModelContext().unstable_composerMetadata, s.slice(0, i + 1)),
            o = this.enrichWithComposerMetadata(e, n);
          this.runtime.append({
            ...o,
            content: r,
            parentId: this._parentId,
            sourceId: this._sourceId,
            startRun: t?.startRun,
          });
        }
        this.handleCancel();
      }
      handleCancel() {
        (this.endEditCallback(), this._notifySubscribers());
      }
    },
    eC = class {
      _contextProvider;
      _subscriptions = new Set();
      _isInitialized = !1;
      repository = new eu();
      _voiceMessages = [];
      _voiceGeneration = 0;
      _cachedMergedMessages = null;
      _cachedVoiceGeneration = -1;
      _cachedMergedBase = null;
      _markVoiceMessagesDirty() {
        (this._voiceGeneration++, (this._cachedMergedMessages = null));
      }
      _getBaseMessages() {
        return this.repository.getMessages();
      }
      get messages() {
        if (0 === this._voiceMessages.length) return this._getBaseMessages();
        let e = this._getBaseMessages();
        return (
          (this._cachedVoiceGeneration !== this._voiceGeneration || this._cachedMergedBase !== e) &&
            ((this._cachedMergedMessages = [...e, ...this._voiceMessages]),
            (this._cachedVoiceGeneration = this._voiceGeneration),
            (this._cachedMergedBase = e)),
          this._cachedMergedMessages
        );
      }
      get state() {
        let e;
        for (let t of this.messages) "assistant" === t.role && (e = t);
        return e?.metadata.unstable_state ?? null;
      }
      composer = new eE(this);
      constructor(e) {
        this._contextProvider = e;
      }
      getModelContext() {
        return this._contextProvider.getModelContext();
      }
      _editComposers = new Map();
      getEditComposer(e) {
        return this._editComposers.get(e);
      }
      beginEdit(e) {
        if (this._editComposers.has(e)) throw Error("Edit already in progress");
        (this._editComposers.set(
          e,
          new eT(this, () => this._editComposers.delete(e), this.repository.getMessage(e)),
        ),
          this._notifySubscribers());
      }
      getMessageById(e) {
        try {
          return this.repository.getMessage(e);
        } catch {
          let t = this.repository.getMessages(),
            r = this._voiceMessages.findIndex((t) => t.id === e);
          if (-1 !== r)
            return {
              parentId: r > 0 ? this._voiceMessages[r - 1].id : (t.at(-1)?.id ?? null),
              message: this._voiceMessages[r],
              index: t.length + r,
            };
          return;
        }
      }
      getBranches(e) {
        return this._voiceMessages.some((t) => t.id === e) ? [] : this.repository.getBranches(e);
      }
      switchToBranch(e) {
        (this.repository.switchToBranch(e), this._notifySubscribers());
      }
      _notifySubscribers() {
        for (let e of this._subscriptions) e();
      }
      _notifyEventSubscribers(e, t) {
        let r = this._eventSubscribers.get(e);
        if (r) for (let e of r) e(t);
      }
      subscribe(e) {
        return (this._subscriptions.add(e), () => this._subscriptions.delete(e));
      }
      submitFeedback({ messageId: e, type: t }) {
        let r = this.adapters?.feedback;
        if (!r) throw Error("Feedback adapter not configured");
        let { message: s, parentId: i } = this.repository.getMessage(e);
        if ((r.submit({ message: s, type: t }), "assistant" === s.role)) {
          let e = { ...s, metadata: { ...s.metadata, submittedFeedback: { type: t } } };
          this.repository.addOrUpdateMessage(i, e);
        }
        this._notifySubscribers();
      }
      _stopSpeaking;
      speech;
      speak(e) {
        let t = this.adapters?.speech;
        if (!t) throw Error("Speech adapter not configured");
        let { message: r } = this.repository.getMessage(e);
        this._stopSpeaking?.();
        let s = t.speak(E(r)),
          i = s.subscribe(() => {
            ("ended" === s.status.type
              ? ((this._stopSpeaking = void 0), (this.speech = void 0))
              : (this.speech = { messageId: e, status: s.status }),
              this._notifySubscribers());
          });
        ((this.speech = { messageId: e, status: s.status }),
          this._notifySubscribers(),
          (this._stopSpeaking = () => {
            (s.cancel(), i(), (this.speech = void 0), (this._stopSpeaking = void 0));
          }));
      }
      stopSpeaking() {
        if (!this._stopSpeaking) throw Error("No message is being spoken");
        (this._stopSpeaking(), this._notifySubscribers());
      }
      _voiceSession;
      _voiceUnsubs = [];
      voice;
      _voiceVolume = 0;
      _voiceVolumeSubscribers = new Set();
      getVoiceVolume = () => this._voiceVolume;
      subscribeVoiceVolume = (e) => (
        this._voiceVolumeSubscribers.add(e),
        () => this._voiceVolumeSubscribers.delete(e)
      );
      connectVoice() {
        let e = this.adapters?.voice;
        if (!e) throw Error("Voice adapter not configured");
        this.disconnectVoice();
        let t = e.connect({});
        this._voiceSession = t;
        let r = [],
          s = "listening";
        ((this.voice = { status: t.status, isMuted: t.isMuted, mode: s }),
          (this._voiceVolume = 0),
          this._notifySubscribers(),
          r.push(
            t.onStatusChange((e) => {
              ("ended" === e.type
                ? (this._finishVoiceAssistantMessage(),
                  (this._voiceSession = void 0),
                  (this.voice = void 0))
                : (this.voice = { status: e, isMuted: t.isMuted, mode: s }),
                this._notifySubscribers());
            }),
          ),
          r.push(
            t.onModeChange((e) => {
              ((s = e),
                this.voice &&
                  ((this.voice = { ...this.voice, mode: e }), this._notifySubscribers()));
            }),
          ),
          r.push(
            t.onVolumeChange((e) => {
              for (let t of ((this._voiceVolume = e), this._voiceVolumeSubscribers)) t();
            }),
          ),
          r.push(
            t.onTranscript((e) => {
              this._handleVoiceTranscript(e);
            }),
          ),
          (this._voiceUnsubs = r));
      }
      _currentAssistantMsg = null;
      _handleVoiceTranscript(e) {
        if ((this.ensureInitialized(), "user" === e.role))
          (this._finishVoiceAssistantMessage(),
            (this._currentAssistantMsg = null),
            e.isFinal &&
              (this._voiceMessages.push({
                id: Y(),
                role: "user",
                content: [{ type: "text", text: e.text }],
                metadata: { custom: {} },
                createdAt: new Date(),
                status: { type: "complete", reason: "unknown" },
                attachments: [],
              }),
              this._markVoiceMessagesDirty(),
              this._notifySubscribers()));
        else {
          if (this._currentAssistantMsg) {
            let t = this._voiceMessages.indexOf(this._currentAssistantMsg);
            if (-1 === t) return;
            let r = {
              ...this._currentAssistantMsg,
              content: [{ type: "text", text: e.text }],
              ...(e.isFinal ? { status: { type: "complete", reason: "stop" } } : {}),
            };
            ((this._voiceMessages[t] = r), (this._currentAssistantMsg = r));
          } else
            ((this._currentAssistantMsg = {
              id: Y(),
              role: "assistant",
              content: [{ type: "text", text: e.text }],
              metadata: {
                unstable_state: this.state,
                unstable_annotations: [],
                unstable_data: [],
                steps: [],
                custom: {},
              },
              status: { type: "running" },
              createdAt: new Date(),
            }),
              this._voiceMessages.push(this._currentAssistantMsg));
          (e.isFinal && (this._currentAssistantMsg = null),
            this._markVoiceMessagesDirty(),
            this._notifySubscribers());
        }
      }
      _finishVoiceAssistantMessage() {
        let e = this._voiceMessages.at(-1);
        if (e?.role === "assistant" && "running" === e.status.type) {
          let t = this._voiceMessages.length - 1;
          ((this._voiceMessages[t] = { ...e, status: { type: "complete", reason: "stop" } }),
            this._markVoiceMessagesDirty(),
            this._notifySubscribers());
        }
      }
      disconnectVoice() {
        for (let e of (this._finishVoiceAssistantMessage(),
        (this._currentAssistantMsg = null),
        this._voiceUnsubs))
          e();
        for (let e of ((this._voiceUnsubs = []),
        this._voiceSession?.disconnect(),
        (this._voiceSession = void 0),
        (this.voice = void 0),
        (this._voiceVolume = 0),
        this._voiceVolumeSubscribers))
          e();
        ((this._voiceMessages = []), this._markVoiceMessagesDirty(), this._notifySubscribers());
      }
      muteVoice() {
        if (!this._voiceSession) throw Error("No active voice session");
        (this._voiceSession.mute(),
          (this.voice = { ...this.voice, isMuted: !0 }),
          this._notifySubscribers());
      }
      unmuteVoice() {
        if (!this._voiceSession) throw Error("No active voice session");
        (this._voiceSession.unmute(),
          (this.voice = { ...this.voice, isMuted: !1 }),
          this._notifySubscribers());
      }
      ensureInitialized() {
        this._isInitialized ||
          ((this._isInitialized = !0), this._notifyEventSubscribers("initialize", {}));
      }
      export() {
        return this.repository.export();
      }
      import(e) {
        (this.ensureInitialized(),
          this.repository.clear(),
          this.repository.import(e),
          this._notifySubscribers());
      }
      reset(e) {
        this.import(ea(e ?? []));
      }
      _eventSubscribers = new Map();
      unstable_on(e, t) {
        if ("modelContextUpdate" === e)
          return this._contextProvider.subscribe?.(() => t({})) ?? (() => {});
        let r = this._eventSubscribers.get(e);
        return (
          r || ((r = new Set()), this._eventSubscribers.set(e, r)),
          r.add(t),
          "initialize" === e &&
            this._isInitialized &&
            queueMicrotask(() => {
              r.has(t) && t({});
            }),
          () => {
            this._eventSubscribers.get(e)?.delete(t);
          }
        );
      }
    },
    eA = class {
      cache = new WeakMap();
      convertMessages(e, t) {
        return e.map((e, r) => {
          let s = t(this.cache.get(e), e, r);
          return (this.cache.set(e, s), s);
        });
      }
    };
  let eM = () => {
    let e,
      t,
      r = new Promise((r, s) => {
        ((e = r), (t = s));
      });
    if (!e || !t) throw Error("Failed to create promise");
    return { promise: r, resolve: e, reject: t };
  };
  var eR = class {
    _controller;
    _isClosed = !1;
    constructor(e) {
      this._controller = e;
    }
    append(e) {
      return (this._controller.enqueue({ type: "text-delta", path: [], textDelta: e }), this);
    }
    close() {
      this._isClosed ||
        ((this._isClosed = !0),
        this._controller.enqueue({ type: "part-finish", path: [] }),
        this._controller.close());
    }
  };
  let ek = (e) =>
      new ReadableStream({
        start: (t) => e.start?.(new eR(t)),
        pull: (t) => e.pull?.(new eR(t)),
        cancel: (t) => e.cancel?.(t),
      }),
    eD = () => {
      let e;
      return [
        ek({
          start(t) {
            e = t;
          },
        }),
        e,
      ];
    };
  var eP = class {
      _controller;
      _isClosed = !1;
      _mergeTask;
      constructor(e) {
        this._controller = e;
        let t = ek({
            start: (e) => {
              this._argsTextController = e;
            },
          }),
          r = !1;
        this._mergeTask = t.pipeTo(
          new WritableStream({
            write: (e) => {
              switch (e.type) {
                case "text-delta":
                  ((r = !0), this._controller.enqueue(e));
                  break;
                case "part-finish":
                  (r || this._controller.enqueue({ type: "text-delta", textDelta: "{}", path: [] }),
                    this._controller.enqueue({ type: "tool-call-args-text-finish", path: [] }));
                  break;
                default:
                  throw Error(`Unexpected chunk type: ${e.type}`);
              }
            },
          }),
        );
      }
      get argsText() {
        return this._argsTextController;
      }
      _argsTextController;
      async setResponse(e) {
        (this._argsTextController.close(),
          await Promise.resolve(),
          this._controller.enqueue({
            type: "result",
            path: [],
            ...(void 0 !== e.artifact ? { artifact: e.artifact } : {}),
            result: e.result,
            isError: e.isError ?? !1,
            ...(void 0 !== e.modelContent ? { modelContent: e.modelContent } : {}),
            ...(void 0 !== e.messages ? { messages: e.messages } : {}),
          }));
      }
      async close() {
        this._isClosed ||
          ((this._isClosed = !0),
          this._argsTextController.close(),
          await this._mergeTask,
          this._controller.enqueue({ type: "part-finish", path: [] }),
          this._controller.close());
      }
    },
    eO = class {
      value = -1;
      up() {
        return ++this.value;
      }
    },
    ej = class extends TransformStream {
      constructor(e) {
        super({
          transform(t, r) {
            r.enqueue({ ...t, path: [e, ...t.path] });
          },
        });
      }
    };
  TransformStream;
  var eB = class extends TransformStream {
    constructor(e) {
      let t = new eO(),
        r = new Map();
      super({
        transform(s, i) {
          "part-start" === s.type && 0 === s.path.length && r.set(t.up(), e.up());
          let [n, ...o] = s.path;
          if (void 0 === n) return void i.enqueue(s);
          let a = r.get(n);
          if (void 0 === a) throw Error("Path not found");
          i.enqueue({ ...s, path: [a, ...o] });
        },
      });
    }
  };
  let eN = (
    (e, t = 21) =>
    (r = t) => {
      let s = "",
        i = 0 | r;
      for (; i-- > 0; ) s += e[(Math.random() * e.length) | 0];
      return s;
    }
  )("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", 7);
  var eq = class e {
      _state;
      _parentId;
      constructor(e) {
        let t, r, s, i, n;
        this._state = e || {
          merger:
            ((s = []),
            (i = !1),
            (n = (e) => {
              e.promise ||
                (e.promise = e.reader
                  .read()
                  .then(({ done: n, value: o }) => {
                    ((e.promise = void 0),
                      n
                        ? (s.splice(s.indexOf(e), 1), i && 0 === s.length && t.close())
                        : t.enqueue(o),
                      r?.resolve(),
                      (r = void 0));
                  })
                  .catch((e) => {
                    (console.error(e),
                      s.forEach((e) => {
                        e.reader.cancel();
                      }),
                      (s.length = 0),
                      t.error(e),
                      r?.reject(e),
                      (r = void 0));
                  }));
            }),
            {
              readable: new ReadableStream({
                start(e) {
                  t = e;
                },
                pull: () => (
                  (r = eM()),
                  s.forEach((e) => {
                    n(e);
                  }),
                  r.promise
                ),
                cancel() {
                  (s.forEach((e) => {
                    e.reader.cancel();
                  }),
                    (s.length = 0));
                },
              }),
              isSealed: () => i,
              seal() {
                ((i = !0), 0 === s.length && t.close());
              },
              addStream(e) {
                if (i) throw Error("Cannot add streams after the run callback has settled.");
                let t = { reader: e.getReader() };
                (s.push(t), n(t));
              },
              enqueue(e) {
                this.addStream(
                  new ReadableStream({
                    start(t) {
                      (t.enqueue(e), t.close());
                    },
                  }),
                );
              },
            }),
          contentCounter: new eO(),
        };
      }
      get __internal_isClosed() {
        return this._state.merger.isSealed();
      }
      __internal_getReadable() {
        return this._state.merger.readable;
      }
      __internal_subscribeToClose(e) {
        this._state.closeSubscriber = e;
      }
      _addPart(e, t) {
        (this._state.append &&
          (this._state.append.controller.close(), (this._state.append = void 0)),
          this.enqueue({ type: "part-start", part: e, path: [] }),
          this._state.merger.addStream(t.pipeThrough(new ej(this._state.contentCounter.value))));
      }
      merge(e) {
        this._state.merger.addStream(e.pipeThrough(new eB(this._state.contentCounter)));
      }
      appendText(e) {
        ((this._state.append?.kind !== "text" || this._state.append.parentId !== this._parentId) &&
          (this._state.append = {
            kind: "text",
            parentId: this._parentId,
            controller: this.addTextPart(),
          }),
          this._state.append.controller.append(e));
      }
      appendReasoning(e) {
        ((this._state.append?.kind !== "reasoning" ||
          this._state.append.parentId !== this._parentId) &&
          (this._state.append = {
            kind: "reasoning",
            parentId: this._parentId,
            controller: this.addReasoningPart(),
          }),
          this._state.append.controller.append(e));
      }
      addTextPart() {
        let [e, t] = eD();
        return (this._addPart(this._withParentIdOption({ type: "text" }), e), t);
      }
      addReasoningPart() {
        let [e, t] = eD();
        return (this._addPart(this._withParentIdOption({ type: "reasoning" }), e), t);
      }
      addToolCallPart(e) {
        let t,
          r,
          s = "string" == typeof e ? { toolName: e } : e,
          i = s.toolName,
          n = s.toolCallId ?? eN(),
          [o, a] = [
            ((r = {
              start(e) {
                t = e;
              },
            }),
            new ReadableStream({
              start: (e) => r.start?.(new eP(e)),
              pull: (e) => r.pull?.(new eP(e)),
              cancel: (e) => r.cancel?.(e),
            })),
            t,
          ];
        return (
          this._addPart(
            {
              type: "tool-call",
              toolName: i,
              toolCallId: n,
              ...(this._parentId && { parentId: this._parentId }),
            },
            o,
          ),
          void 0 !== s.argsText && (a.argsText.append(s.argsText), a.argsText.close()),
          void 0 !== s.args && (a.argsText.append(JSON.stringify(s.args)), a.argsText.close()),
          void 0 !== s.response && a.setResponse(s.response),
          a
        );
      }
      _finishedPartStream() {
        return new ReadableStream({
          start(e) {
            (e.enqueue({ type: "part-finish", path: [] }), e.close());
          },
        });
      }
      _withParentIdOption(e) {
        return this._parentId ? { ...e, parentId: this._parentId } : e;
      }
      appendSource(e) {
        this._addPart(this._withParentIdOption(e), this._finishedPartStream());
      }
      appendFile(e) {
        this._addPart(this._withParentIdOption(e), this._finishedPartStream());
      }
      appendData(e) {
        this._addPart(this._withParentIdOption(e), this._finishedPartStream());
      }
      enqueue(e) {
        (this._state.merger.enqueue(e),
          "part-start" === e.type && 0 === e.path.length && this._state.contentCounter.up());
      }
      withParentId(t) {
        let r = new e(this._state);
        return ((r._parentId = t), r);
      }
      close() {
        (this._state.append?.controller?.close(),
          this._state.merger.seal(),
          this._state.closeSubscriber?.());
      }
    },
    eL = class extends TransformStream {
      constructor(e) {
        (super(),
          Object.defineProperty(this, "readable", { value: e(super.readable), writable: !1 }));
      }
    },
    eV = class extends TransformStream {
      constructor() {
        let e = [];
        super({
          transform(t, r) {
            if ("part-start" === t.type)
              return 0 !== t.path.length
                ? void r.error(Error("Nested parts are not supported"))
                : (e.push(t.part), void r.enqueue(t));
            if (
              "text-delta" === t.type ||
              "result" === t.type ||
              "part-finish" === t.type ||
              "tool-call-args-text-finish" === t.type
            ) {
              if (1 !== t.path.length)
                return void r.error(Error(`${t.type} chunks must have a path of length 1`));
              let s = t.path[0];
              if (s < 0 || s >= e.length) return void r.error(Error(`Invalid path index: ${s}`));
              let i = e[s];
              return void r.enqueue({ ...t, meta: i });
            }
            r.enqueue(t);
          },
        });
      }
    };
  async function* eJ() {
    let e = this.getReader();
    try {
      for (;;) {
        let { done: t, value: r } = await e.read();
        if (t) break;
        yield r;
      }
    } finally {
      e.releaseLock();
    }
  }
  function eF(e) {
    return ((e[Symbol.asyncIterator] ??= eJ), e);
  }
  function e$(e, t) {
    let r = e;
    for (let e of t) {
      if (null == r) return;
      r = r[e];
    }
    return r;
  }
  var ez = class {
      resolve;
      reject;
      disposed = !1;
      fieldPath;
      constructor(e, t, r) {
        ((this.resolve = e), (this.reject = t), (this.fieldPath = r));
      }
      update(e) {
        if (!this.disposed)
          try {
            if ("complete" === G(e, this.fieldPath)) {
              let t = e$(e, this.fieldPath);
              void 0 !== t && (this.resolve(t), this.dispose());
            }
          } catch (e) {
            (this.reject(e), this.dispose());
          }
      }
      end(e) {
        if (!this.disposed)
          try {
            let t = e$(e, this.fieldPath);
            this.resolve(t);
          } catch (e) {
            this.reject(e);
          } finally {
            this.dispose();
          }
      }
      dispose() {
        this.disposed = !0;
      }
    },
    eU = class {
      controller;
      disposed = !1;
      fieldPath;
      constructor(e, t) {
        ((this.controller = e), (this.fieldPath = t));
      }
      update(e) {
        if (!this.disposed)
          try {
            let t = e$(e, this.fieldPath);
            (void 0 !== t && this.controller.enqueue(t),
              "complete" === G(e, this.fieldPath) && (this.controller.close(), this.dispose()));
          } catch (e) {
            (this.controller.error(e), this.dispose());
          }
      }
      end() {
        this.disposed || (this.controller.close(), this.dispose());
      }
      dispose() {
        this.disposed = !0;
      }
    },
    eK = class {
      controller;
      disposed = !1;
      fieldPath;
      lastValue = void 0;
      constructor(e, t) {
        ((this.controller = e), (this.fieldPath = t));
      }
      update(e) {
        if (!this.disposed)
          try {
            let t = e$(e, this.fieldPath);
            if (void 0 !== t && "string" == typeof t) {
              let e = t.substring(this.lastValue?.length || 0);
              ((this.lastValue = t), this.controller.enqueue(e));
            }
            "complete" === G(e, this.fieldPath) && (this.controller.close(), this.dispose());
          } catch (e) {
            (this.controller.error(e), this.dispose());
          }
      }
      end() {
        this.disposed || (this.controller.close(), this.dispose());
      }
      dispose() {
        this.disposed = !0;
      }
    },
    eY = class {
      controller;
      disposed = !1;
      fieldPath;
      processedIndexes = new Set();
      constructor(e, t) {
        ((this.controller = e), (this.fieldPath = t));
      }
      update(e) {
        if (!this.disposed)
          try {
            let t = e$(e, this.fieldPath);
            if (!Array.isArray(t)) return;
            for (let r = 0; r < t.length; r++)
              this.processedIndexes.has(r) ||
                "complete" !== G(e, [...this.fieldPath, r]) ||
                (this.controller.enqueue(t[r]), this.processedIndexes.add(r));
            "complete" === G(e, this.fieldPath) && (this.controller.close(), this.dispose());
          } catch (e) {
            (this.controller.error(e), this.dispose());
          }
      }
      end() {
        this.disposed || (this.controller.close(), this.dispose());
      }
      dispose() {
        this.disposed = !0;
      }
    },
    eZ = class {
      argTextDeltas;
      handles = new Set();
      args = Q("");
      finished = !1;
      constructor(e) {
        ((this.argTextDeltas = e), this.processStream());
      }
      async processStream() {
        try {
          let e = "",
            t = this.argTextDeltas.getReader();
          for (;;) {
            let { value: r, done: s } = await t.read();
            if (s) break;
            e += r;
            let i = Q(e);
            if (void 0 !== i) for (let e of ((this.args = i), this.handles)) e.update(i);
          }
        } catch (e) {
          console.error("Error processing argument stream:", e);
        } finally {
          for (let e of ((this.finished = !0), this.handles)) e.end(this.args);
          this.handles.clear();
        }
      }
      get(...e) {
        return new Promise((t, r) => {
          let s = new ez(t, r, e);
          if (this.args && "complete" === G(this.args, e)) {
            let r = e$(this.args, e);
            if (void 0 !== r) return void t(r);
          }
          this.finished ? s.end(this.args) : (this.handles.add(s), s.update(this.args));
        });
      }
      streamValues(...e) {
        let t;
        return eF(
          new ReadableStream({
            start: (r) => {
              ((t = new eU(r, e)),
                this.finished || this.handles.add(t),
                t.update(this.args),
                this.finished && t.end());
            },
            cancel: () => {
              t && (t.dispose(), this.handles.delete(t));
            },
          }),
        );
      }
      streamText(...e) {
        let t;
        return eF(
          new ReadableStream({
            start: (r) => {
              ((t = new eK(r, e)),
                this.finished || this.handles.add(t),
                t.update(this.args),
                this.finished && t.end());
            },
            cancel: () => {
              t && (t.dispose(), this.handles.delete(t));
            },
          }),
        );
      }
      forEach(...e) {
        let t;
        return eF(
          new ReadableStream({
            start: (r) => {
              ((t = new eY(r, e)),
                this.finished || this.handles.add(t),
                t.update(this.args),
                this.finished && t.end());
            },
            cancel: () => {
              t && (t.dispose(), this.handles.delete(t));
            },
          }),
        );
      }
    },
    eH = class {
      promise;
      constructor(e) {
        this.promise = e;
      }
      get() {
        return this.promise;
      }
    },
    eQ = class {
      args;
      response;
      writable;
      resolve;
      argsText = "";
      constructor() {
        let e = new TransformStream();
        ((this.writable = e.writable), (this.args = new eZ(e.readable)));
        let { promise: t, resolve: r } = eM();
        ((this.resolve = r), (this.response = new eH(t)));
      }
      async appendArgsTextDelta(e) {
        let t = this.writable.getWriter();
        try {
          await t.write(e);
        } catch (e) {
          console.warn(e);
        } finally {
          t.releaseLock();
        }
        this.argsText += e;
      }
      async finishArgsText() {
        let e = this.writable.getWriter();
        try {
          await e.close();
        } catch (e) {
          console.warn(e);
        } finally {
          e.releaseLock();
        }
      }
      setResponse(e) {
        this.resolve(e);
      }
      result = { get: async () => (await this.response.get()).result };
    },
    eW = class extends eL {
      constructor(e) {
        let t = new Map(),
          r = new Map();
        super((s) => {
          let i = new TransformStream({
            async transform(s, i) {
              switch (
                (("part-finish" !== s.type || "tool-call" !== s.meta.type) && i.enqueue(s), s.type)
              ) {
                case "part-start":
                  if ("tool-call" === s.part.type) {
                    let t = new eQ();
                    (r.set(s.part.toolCallId, t),
                      e.streamCall({
                        reader: t,
                        toolCallId: s.part.toolCallId,
                        toolName: s.part.toolName,
                      }));
                  }
                  break;
                case "text-delta":
                  if ("tool-call" === s.meta.type) {
                    let e = s.meta.toolCallId,
                      t = r.get(e);
                    if (!t) throw Error("No controller found for tool call");
                    await t.appendArgsTextDelta(s.textDelta);
                  }
                  break;
                case "result": {
                  if ("tool-call" !== s.meta.type) break;
                  let { toolCallId: e } = s.meta,
                    t = r.get(e);
                  if (!t) throw Error("No controller found for tool call");
                  t.setResponse(
                    new A({
                      result: s.result,
                      artifact: s.artifact,
                      isError: s.isError,
                      modelContent: s.modelContent,
                    }),
                  );
                  break;
                }
                case "tool-call-args-text-finish": {
                  if ("tool-call" !== s.meta.type) break;
                  let { toolCallId: n, toolName: o } = s.meta,
                    a = r.get(n);
                  if (!a) throw Error("No controller found for tool call");
                  await a.finishArgsText();
                  let l = !1,
                    c = (function (e, t, r) {
                      try {
                        let s = e();
                        if ("object" == typeof s && null !== s && "then" in s) return s.then(t, r);
                        t(s);
                      } catch (e) {
                        r(e);
                      }
                    })(
                      () => {
                        let t;
                        try {
                          t = Z.parse(a.argsText);
                        } catch (e) {
                          throw Error(
                            `Function parameter parsing failed. ${JSON.stringify(e.message)}`,
                          );
                        }
                        let r = e.execute({ toolCallId: n, toolName: o, args: t });
                        return (void 0 !== r && ((l = !0), e.onExecutionStart?.(n, o)), r);
                      },
                      (t) => {
                        if ((l && e.onExecutionEnd?.(n, o), void 0 === t)) return;
                        let r = new A({
                          artifact: t.artifact,
                          result: t.result,
                          isError: t.isError,
                          messages: t.messages,
                          modelContent: t.modelContent,
                        });
                        (a.setResponse(r), i.enqueue({ type: "result", path: s.path, ...r }));
                      },
                      (t) => {
                        l && e.onExecutionEnd?.(n, o);
                        let r = new A({ result: String(t), isError: !0 });
                        (a.setResponse(r), i.enqueue({ type: "result", path: s.path, ...r }));
                      },
                    );
                  c && t.set(n, c);
                  break;
                }
                case "part-finish": {
                  if ("tool-call" !== s.meta.type) break;
                  let { toolCallId: e } = s.meta,
                    n = t.get(e);
                  n
                    ? n.then(() => {
                        (t.delete(e), r.delete(e), i.enqueue(s));
                      })
                    : i.enqueue(s);
                }
              }
            },
            async flush() {
              await Promise.all(t.values());
            },
          });
          return s.pipeThrough(new eV()).pipeThrough(i);
        });
      }
    };
  let eG = (e) => {
      try {
        return (JSON.parse(e), !0);
      } catch {
        return !1;
      }
    },
    eX = (e) => {
      try {
        return JSON.parse(e);
      } catch {
        return;
      }
    },
    e0 = (e, t) => {
      let r = eX(e),
        s = eX(t);
      return void 0 !== r && void 0 !== s && em(r, s);
    };
  var e1 = class {
    _getTools;
    _callbacks;
    _entries = new Map();
    _skipExecuteStreamIds = new Set();
    _humanInput = new Map();
    _executing = new Set();
    _settledResolvers = [];
    _statuses = new Map();
    _ac = new AbortController();
    _pendingRestore = !0;
    _lastSnapshot = null;
    _isRunning = !1;
    _controller;
    _pipelineDead = !1;
    _pipelineRestartUsed = !1;
    constructor(e, t) {
      ((this._getTools = e), (this._callbacks = t), this._initPipeline());
    }
    _initPipeline() {
      var e, t, r, s;
      let i,
        n,
        [o, a] = (function () {
          var e;
          let t,
            r,
            { resolve: s, promise: i } = eM();
          return [
            ((e = (e) => ((t = e).__internal_subscribeToClose(s), i)),
            (r = new eq()),
            (async () => {
              try {
                await e(r);
              } catch (e) {
                throw (
                  r.__internal_isClosed || r.enqueue({ type: "error", path: [], error: String(e) }),
                  e
                );
              } finally {
                r.__internal_isClosed || r.close();
              }
            })(),
            r.__internal_getReadable()),
            t,
          ];
        })();
      this._controller = a;
      let l =
        ((e = () => this._getWrappedTools()),
        (t = () => this._ac.signal),
        (r = (e, t) => this._onHumanInput(e, t)),
        (s = {
          onExecutionStart: (e) => this._onExecutionStart(e),
          onExecutionEnd: (e) => this._onExecutionEnd(e),
        }),
        (i = "function" == typeof e ? e : () => e),
        (n = "function" == typeof t ? t : () => t),
        new eW({
          execute: (e) =>
            (function (e, t, r, s) {
              let i = e?.[r.toolName];
              if (i?.execute)
                return (async (e) => {
                  let n;
                  if (t.aborted)
                    return new A({ result: "Tool execution was cancelled.", isError: !0 });
                  let o = e;
                  if (
                    "object" == typeof (n = i.parameters) &&
                    null !== n &&
                    "~standard" in n &&
                    1 === n["~standard"].version
                  ) {
                    let e = i.parameters["~standard"].validate(r.args);
                    (e instanceof Promise && (e = await e),
                      e.issues &&
                        (o =
                          i.experimental_onSchemaValidationError ??
                          (() => {
                            throw Error(
                              `Function parameter validation failed. ${JSON.stringify(e.issues)}`,
                            );
                          })));
                  }
                  let a = new Promise((e) => {
                    let r = () => {
                      queueMicrotask(() => {
                        queueMicrotask(() => {
                          e(new A({ result: "Tool execution was cancelled.", isError: !0 }));
                        });
                      });
                    };
                    t.aborted ? r() : t.addEventListener("abort", r, { once: !0 });
                  });
                  return Promise.race([
                    (async () => {
                      let e = await o(r.args, {
                          toolCallId: r.toolCallId,
                          abortSignal: t,
                          human: (e) => s(r.toolCallId, e),
                        }),
                        n = A.toResponse(e);
                      if (i.toModelOutput && !n.isError && void 0 === n.modelContent)
                        try {
                          let e = await i.toModelOutput({
                            toolCallId: r.toolCallId,
                            input: r.args,
                            output: n.result,
                          });
                          return new A({
                            result: n.result,
                            artifact: n.artifact,
                            isError: n.isError,
                            messages: n.messages,
                            modelContent: e,
                          });
                        } catch (e) {
                          console.warn(
                            `[assistant-stream] tool "${r.toolName}" toModelOutput threw; falling back to default projection.`,
                            e,
                          );
                        }
                      return n;
                    })(),
                    a,
                  ]);
                })(i.execute);
            })(i(), n(), e, r),
          streamCall: ({ reader: e, ...t }) => {
            var s, o;
            return (
              (s = i()),
              (o = n()),
              void s?.[t.toolName]?.streamCall?.(e, {
                toolCallId: t.toolCallId,
                abortSignal: o,
                human: (e) => r(t.toolCallId, e),
              })
            );
          },
          onExecutionStart: s?.onExecutionStart,
          onExecutionEnd: s?.onExecutionEnd,
        }));
      o.pipeThrough(l)
        .pipeThrough(new eV())
        .pipeTo(
          new WritableStream({
            write: (e) => {
              try {
                if ("result" !== e.type) return;
                this._handleResultChunk(e);
              } catch (e) {
                console.error("[ToolInvocationTracker] result chunk handling failed", e);
              }
            },
          }),
        )
        .catch((e) => {
          (console.error(
            "[ToolInvocationTracker] stream pipeline failed; will attempt single restart on next setState",
            e,
          ),
            (this._pipelineDead = !0));
        });
    }
    setState(e) {
      try {
        if (this._pipelineDead) {
          if (this._pipelineRestartUsed) return;
          ((this._pipelineRestartUsed = !0),
            (this._pipelineDead = !1),
            this._demoteEntriesToRestored(),
            this._executing.clear(),
            (this._ac = new AbortController()),
            this._initPipeline());
        }
        if (
          this._lastSnapshot &&
          this._lastSnapshot.messages === e.messages &&
          this._lastSnapshot.isRunning === e.isRunning &&
          this._lastSnapshot.isLoading === e.isLoading
        )
          return;
        !0 === e.isLoading && (this._pendingRestore = !0);
        let t = this._isRunning;
        this._isRunning = e.isRunning;
        try {
          this._processMessages(e.messages);
        } catch (e) {
          throw ((this._isRunning = t), e);
        }
        ((this._lastSnapshot = e), (this._pendingRestore = !1));
      } catch (e) {
        console.error("[ToolInvocationTracker] setState failed; snapshot dropped", e);
      }
    }
    reset() {
      try {
        ((this._pendingRestore = !0),
          this._entries.clear(),
          (this._lastSnapshot = null),
          this.abort().finally(() => {
            this._executing.clear();
          }));
      } catch (e) {
        console.error("[ToolInvocationTracker] reset failed", e);
      }
    }
    abort() {
      try {
        if (
          (this._humanInput.forEach(({ reject: e }) => {
            try {
              e(Error("Tool execution aborted"));
            } catch {}
          }),
          this._humanInput.clear(),
          this._ac.abort(),
          (this._ac = new AbortController()),
          0 === this._executing.size)
        )
          return Promise.resolve();
        return new Promise((e) => {
          this._settledResolvers.push(e);
        });
      } catch (e) {
        return (console.error("[ToolInvocationTracker] abort failed", e), Promise.resolve());
      }
    }
    resume(e, t) {
      try {
        let r = this._humanInput.get(e);
        if (!r) return !1;
        return (
          this._humanInput.delete(e),
          this._setStatus(e, { type: "executing" }),
          r.resolve(t),
          !0
        );
      } catch (e) {
        return (console.error("[ToolInvocationTracker] resume failed", e), !1);
      }
    }
    getStatuses() {
      return this._statuses;
    }
    _getWrappedTools() {
      let e = this._getTools();
      if (e)
        return Object.fromEntries(
          Object.entries(e).map(([e, t]) => {
            let r = t.execute;
            return void 0 === r
              ? [e, t]
              : [
                  e,
                  {
                    ...t,
                    execute: (...[e, t]) =>
                      this._skipExecuteStreamIds.has(t.toolCallId)
                        ? new Promise(() => {})
                        : r(e, t),
                  },
                ];
          }),
        );
    }
    _onHumanInput(e, t) {
      return new Promise((r, s) => {
        let i = this._humanInput.get(e);
        if (i)
          try {
            i.reject(Error("Human input request was superseded by a new request"));
          } catch {}
        (this._humanInput.set(e, { resolve: r, reject: s }),
          this._setStatus(e, { type: "interrupt", payload: { type: "human", payload: t } }));
      });
    }
    _onExecutionStart(e) {
      this._skipExecuteStreamIds.has(e) ||
        (this._executing.add(e), this._setStatus(e, { type: "executing" }));
    }
    _onExecutionEnd(e) {
      this._executing.delete(e) &&
        (this._deleteStatus(e),
        0 === this._executing.size &&
          this._settledResolvers.splice(0).forEach((e) => {
            try {
              e();
            } catch {}
          }));
    }
    _handleResultChunk(e) {
      let t = e.meta.toolCallId,
        r = this._entries.get(t);
      (!r && this._skipExecuteStreamIds.has(t)) ||
        r?.hasResult ||
        this._invokeOnResult({
          type: "add-tool-result",
          toolCallId: t,
          toolName: e.meta.toolName,
          result: e.result,
          isError: e.isError,
          ...(void 0 !== e.artifact && { artifact: e.artifact }),
          ...(void 0 !== e.modelContent && { modelContent: e.modelContent }),
        });
    }
    _invokeOnResult(e) {
      try {
        this._callbacks.onResult(e);
      } catch (e) {
        console.error("[ToolInvocationTracker] onResult callback threw; result dropped", e);
      }
    }
    _invokeOnStatusesChange() {
      try {
        this._callbacks.onStatusesChange(this._statuses);
      } catch (e) {
        console.error(
          "[ToolInvocationTracker] onStatusesChange callback threw; status change not propagated",
          e,
        );
      }
    }
    _setStatus(e, t) {
      let r = new Map(this._statuses);
      (r.set(e, t), (this._statuses = r), this._invokeOnStatusesChange());
    }
    _deleteStatus(e) {
      if (!this._statuses.has(e)) return;
      let t = new Map(this._statuses);
      (t.delete(e), (this._statuses = t), this._invokeOnStatusesChange());
    }
    _hasExecutableTool(e) {
      let t = this._getTools()?.[e];
      return t?.execute !== void 0 || t?.streamCall !== void 0;
    }
    _shouldCloseArgsStream({ toolName: e, argsText: t, hasResult: r }) {
      return !!r || (this._hasExecutableTool(e) ? eG(t) : !this._isRunning && eG(t));
    }
    _startActiveEntry(e, t, r) {
      let s = this._controller.addToolCallPart({ toolName: t, toolCallId: e });
      r && this._skipExecuteStreamIds.add(e);
      let i = { toolName: t, controller: s, argsText: "", hasResult: !1, argsComplete: !1 };
      return (this._entries.set(e, i), i);
    }
    _demoteEntriesToRestored() {
      for (let [e, t] of this._entries)
        t.controller &&
          this._entries.set(e, {
            toolName: t.toolName,
            argsText: t.argsText,
            hasResult: t.hasResult,
          });
    }
    _processArgsText(e, t) {
      if (!e.controller) return;
      let r = void 0 !== t.result;
      if (t.argsText !== e.argsText) {
        let s = !0;
        if (e.argsComplete) (e0(e.argsText, t.argsText) && (e.argsText = t.argsText), (s = !1));
        else if (!t.argsText.startsWith(e.argsText))
          if (eG(e.argsText) && eG(t.argsText) && e0(e.argsText, t.argsText)) {
            let i = this._shouldCloseArgsStream({
              toolName: t.toolName,
              argsText: t.argsText,
              hasResult: r,
            });
            (i && e.controller.argsText.close(),
              (e.argsText = t.argsText),
              (e.argsComplete = i),
              (s = !1));
          } else s = !1;
        if (s && e.controller) {
          let s = t.argsText.slice(e.argsText.length);
          e.controller.argsText.append(s);
          let i = this._shouldCloseArgsStream({
            toolName: t.toolName,
            argsText: t.argsText,
            hasResult: r,
          });
          (i && e.controller.argsText.close(), (e.argsText = t.argsText), (e.argsComplete = i));
        }
      }
      !e.argsComplete &&
        e.controller &&
        this._shouldCloseArgsStream({ toolName: t.toolName, argsText: t.argsText, hasResult: r }) &&
        (e.controller.argsText.close(), (e.argsText = t.argsText), (e.argsComplete = !0));
    }
    _processMessages(e) {
      let t = this._pendingRestore;
      for (let r of e)
        if (r && Array.isArray(r.content))
          for (let e of r.content) {
            if (!e || "tool-call" !== e.type) continue;
            let r = this._entries.get(e.toolCallId);
            if (t) {
              (r?.controller ||
                this._entries.set(e.toolCallId, {
                  toolName: e.toolName,
                  argsText: e.argsText,
                  hasResult: void 0 !== e.result,
                }),
                e.messages && this._processMessages(e.messages));
              continue;
            }
            let s = r;
            if (s && !s.controller) {
              if (e.argsText === s.argsText && (void 0 !== e.result) === s.hasResult) {
                e.messages && this._processMessages(e.messages);
                continue;
              }
              (this._entries.delete(e.toolCallId), (s = void 0));
            }
            if (
              (s || (s = this._startActiveEntry(e.toolCallId, e.toolName, void 0 !== e.result)),
              this._processArgsText(s, e),
              void 0 !== e.result && !s.hasResult)
            ) {
              let { controller: t } = s;
              if (!t) continue;
              ((s.hasResult = !0),
                (s.argsComplete = !0),
                t.setResponse(
                  new A({
                    result: e.result,
                    artifact: e.artifact,
                    isError: e.isError,
                    ...(void 0 !== e.modelContent ? { modelContent: e.modelContent } : {}),
                  }),
                ),
                t.close());
            }
            e.messages && this._processMessages(e.messages);
          }
    }
  };
  let e2 = Object.freeze([]),
    e3 = (e, t) => {
      let r = Object.keys(e);
      if (r.length !== Object.keys(t).length) return !1;
      for (let s of r) if (e[s] !== t[s]) return !1;
      return !0;
    };
  var e4 = class extends eC {
    _capabilities = {
      switchToBranch: !1,
      switchBranchDuringRun: !1,
      edit: !1,
      delete: !1,
      reload: !1,
      cancel: !1,
      unstable_copy: !1,
      speech: !1,
      dictation: !1,
      voice: !1,
      attachments: !1,
      feedback: !1,
      queue: !1,
    };
    get capabilities() {
      return this._capabilities;
    }
    _messages;
    isDisabled;
    isSendDisabled;
    get isLoading() {
      return this._store.isLoading ?? !1;
    }
    get isRunning() {
      return this._store.isRunning;
    }
    _getBaseMessages() {
      return this._messages;
    }
    get state() {
      return this._store.state ?? super.state;
    }
    get adapters() {
      return this._store.adapters;
    }
    suggestions = [];
    extras = void 0;
    _converter = new eA();
    _store;
    _toolInvocations = null;
    beginEdit(e) {
      if (!this._store.onEdit) throw Error("Runtime does not support editing.");
      super.beginEdit(e);
    }
    constructor(e, t) {
      (super(e), this.__internal_setAdapter(t));
    }
    __internal_setAdapter(e) {
      let t, r;
      if (this._store === e) return;
      let s = e.isRunning ?? !1;
      ((this.isDisabled = e.isDisabled ?? !1), (this.isSendDisabled = e.isSendDisabled ?? !1));
      let i = this._store;
      ((this._store = e), this.extras !== e.extras && (this.extras = e.extras));
      let n = e.suggestions ?? e2;
      e3(this.suggestions, n) || (this.suggestions = n);
      let o = {
        switchToBranch: void 0 !== this._store.setMessages,
        switchBranchDuringRun: !1,
        edit: void 0 !== this._store.onEdit,
        delete: void 0 !== this._store.onDelete || void 0 !== this._store.setMessages,
        reload: void 0 !== this._store.onReload,
        cancel: void 0 !== this._store.onCancel,
        speech: this._store.adapters?.speech !== void 0,
        dictation: this._store.adapters?.dictation !== void 0,
        voice: this._store.adapters?.voice !== void 0,
        unstable_copy: this._store.unstable_capabilities?.copy !== !1,
        attachments: !!this._store.adapters?.attachments,
        feedback: !!this._store.adapters?.feedback,
        queue: void 0 !== this._store.queue,
      };
      if ((e3(this._capabilities, o) || (this._capabilities = o), e.messageRepository)) {
        if (i && i.isRunning === e.isRunning && i.messageRepository === e.messageRepository)
          return void this._notifySubscribers();
        let r = e.messageRepository.messages,
          s = e.messageRepository.headId ?? r.at(-1)?.message.id ?? null;
        if (i && i.messageRepository === e.messageRepository)
          (this.repository.resetHead(s), (t = this.repository.getMessages()));
        else {
          let e = new Set(r.map(({ message: e }) => e.id));
          for (let { message: e, parentId: t } of r) this.repository.addOrUpdateMessage(t, e);
          for (let { message: t } of this.repository.export().messages)
            e.has(t.id) || this.repository.deleteMessage(t.id);
          (this.repository.resetHead(s), (t = this.repository.getMessages()));
        }
      } else if (e.messages) {
        if (i) {
          if (i.convertMessage !== e.convertMessage) this._converter = new eA();
          else if (i.isRunning === e.isRunning && i.messages === e.messages)
            return void this._notifySubscribers();
        }
        t = e.convertMessage
          ? this._converter.convertMessages(e.messages, (t, r, i) => {
              if (!e.convertMessage) return r;
              let n = eo(i === (e.messages?.length ?? 0) - 1, s, !1, !1, void 0);
              if (t && ("assistant" !== t.role || !0 !== t.status[et] || t.status === n)) return t;
              let o = ee(e.convertMessage(r, i), i.toString(), n);
              return (d in o || (o[d] = r), o);
            })
          : e.messages;
        for (let e = 0; e < t.length; e++) {
          let r = t[e],
            s = t[e - 1];
          this.repository.addOrUpdateMessage(s?.id ?? null, r);
        }
      } else
        throw Error("ExternalStoreAdapter must provide either 'messages' or 'messageRepository'");
      (t.length > 0 && this.ensureInitialized(),
        (i?.isRunning ?? !1) !== (e.isRunning ?? !1) &&
          (e.isRunning
            ? this._notifyEventSubscribers("runStart", {})
            : this._notifyEventSubscribers("runEnd", {})));
      let a = null;
      ((r = t),
        s &&
          r[r.length - 1]?.role !== "assistant" &&
          ((a = Y()),
          this.repository.addOrUpdateMessage(
            t.at(-1)?.id ?? null,
            ee({ role: "assistant", content: [], metadata: { isOptimistic: !0 } }, a, {
              type: "running",
            }),
          )),
        this.repository.resetHead(a ?? t.at(-1)?.id ?? null),
        (this._messages = this.repository.getMessages()),
        this._driveToolInvocations(),
        this._notifySubscribers());
    }
    _driveToolInvocations() {
      if (!this._store.unstable_enableToolInvocations) {
        this._toolInvocations &&
          (this._toolInvocations.reset(),
          (this._toolInvocations = null),
          this._store.setToolStatuses?.({}));
        return;
      }
      (this._toolInvocations ||
        (this._toolInvocations = new e1(() => this.getModelContext().tools, {
          onResult: (e) => {
            try {
              let t = this._findMessageIdForToolCall(e.toolCallId);
              if (void 0 === t) return;
              this._store.onAddToolResult?.({
                messageId: t,
                toolCallId: e.toolCallId,
                toolName: e.toolName,
                result: e.result,
                isError: e.isError,
                ...(void 0 !== e.artifact && { artifact: e.artifact }),
                ...(void 0 !== e.modelContent && { modelContent: e.modelContent }),
              });
            } catch (e) {
              console.error("[ExternalStoreThreadRuntimeCore] onAddToolResult dispatch failed", e);
            }
          },
          onStatusesChange: (e) => {
            this._store.setToolStatuses?.(Object.fromEntries(e));
          },
        })),
        this._toolInvocations.setState({
          messages: this._messages,
          isRunning: this._store.isRunning ?? !1,
          ...(void 0 !== this._store.isLoading && { isLoading: this._store.isLoading }),
        }));
    }
    _toolCallToMessageId = new Map();
    _messagesForToolCallIndex = null;
    _findMessageIdForToolCall(e) {
      if (this._messagesForToolCallIndex !== this._messages) {
        this._toolCallToMessageId.clear();
        let e = (t) => {
          for (let r of t)
            if (Array.isArray(r.content))
              for (let t of r.content)
                t &&
                  "tool-call" === t.type &&
                  (this._toolCallToMessageId.set(t.toolCallId, r.id), t.messages && e(t.messages));
        };
        (e(this._messages), (this._messagesForToolCallIndex = this._messages));
      }
      return this._toolCallToMessageId.get(e);
    }
    switchToBranch(e) {
      if (!this._store.setMessages) throw Error("Runtime does not support switching branches.");
      if (this._store.isRunning) return;
      let t = this._store.unstable_onBranchChange,
        r = t ? this.repository.canonicalHeadId : null;
      (this.repository.switchToBranch(e),
        this.updateMessages(this.repository.getMessages()),
        t && this._notifyBranchChange(r, t));
    }
    _notifyBranchChange(e, t) {
      let r = this.repository.canonicalHeadId;
      r !== e &&
        t({ headId: r, visibleMessageIds: this.repository.getMessages().map((e) => e.id) });
    }
    async append(e) {
      let t = e.parentId !== (this.messages.at(-1)?.id ?? null);
      if (!t && this._store.queue)
        return void this._store.queue.enqueue(e, { steer: e.steer ?? !1 });
      if (((e.startRun ?? "user" === e.role) && (await this._toolInvocations?.abort()), t)) {
        if (!this._store.onEdit) throw Error("Runtime does not support editing messages.");
        (this._store.queue?.clear("edit"), await this._store.onEdit(e));
      } else await this._store.onNew(e);
    }
    async deleteMessage(e) {
      if (this._store.onDelete) return void (await this._store.onDelete(e));
      if (!this._store.setMessages) throw Error("Runtime does not support deleting messages.");
      this._store.isRunning && (await this._toolInvocations?.abort());
      let t = this.repository.getMessages();
      if (-1 === t.findIndex((t) => t.id === e)) throw Error("Message not found.");
      this.updateMessages(t.filter((t) => t.id !== e));
    }
    getQueueItems() {
      return this._store?.queue?.items ?? ed;
    }
    steerQueueItem(e) {
      this._store?.queue?.steer(e);
    }
    removeQueueItem(e) {
      this._store?.queue?.remove(e);
    }
    async startRun(e) {
      if (!this._store.onReload) throw Error("Runtime does not support reloading messages.");
      (this._store.queue?.clear("reload"),
        await this._toolInvocations?.abort(),
        await this._store.onReload(e.parentId, e));
    }
    async resumeRun(e) {
      if (!this._store.onResume) throw Error("Runtime does not support resuming runs.");
      await this._store.onResume(e);
    }
    exportExternalState() {
      if (!this._store.onExportExternalState)
        throw Error("Runtime does not support exporting external states.");
      return this._store.onExportExternalState();
    }
    importExternalState(e) {
      if (!this._store.onLoadExternalState)
        throw Error("Runtime does not support importing external states.");
      (this._toolInvocations && (this._toolInvocations.reset(), this._store.setToolStatuses?.({})),
        this._store.onLoadExternalState(e));
    }
    cancelRun() {
      if (!this._store.onCancel) throw Error("Runtime does not support cancelling runs.");
      (this._store.queue?.clear("cancel-run"),
        this._toolInvocations?.abort(),
        this._store.onCancel());
      let e = this.repository.getMessages().at(-1);
      e && e.metadata.isOptimistic && 0 === e.content.length && this.repository.deleteMessage(e.id);
      let t = this.repository.getMessages(),
        r = t[t.length - 1];
      (r?.role === "user" && r.id === t.at(-1)?.id
        ? (this.repository.deleteMessage(r.id),
          this.composer.text.trim() || this.composer.setText(E(r)),
          (t = this.repository.getMessages()))
        : this._notifySubscribers(),
        setTimeout(() => {
          this.updateMessages(t);
        }, 0));
    }
    addToolResult(e) {
      if (!this._store.onAddToolResult) throw Error("Runtime does not support tool results.");
      this._store.onAddToolResult?.(e);
    }
    resumeToolCall(e) {
      if (!this._toolInvocations?.resume(e.toolCallId, e.payload)) {
        if (this._store.onResumeToolCall) return void this._store.onResumeToolCall(e);
        throw Error(`Tool call ${e.toolCallId} is not waiting for resume.`);
      }
    }
    respondToToolApproval(e) {
      if (!this._store.onRespondToToolApproval)
        throw Error("Runtime does not support tool approvals.");
      this._store.onRespondToToolApproval(e);
    }
    reset(e) {
      let t = new eu();
      (t.import(ea(e ?? [])), this.updateMessages(t.getMessages()));
    }
    import(e) {
      (super.import(e),
        this._store.onImport && this._store.onImport(this.repository.getMessages()));
    }
    updateMessages = (e) => {
      void 0 !== this._store.convertMessage
        ? this._store.setMessages?.(e.flatMap(g))
        : this._store.setMessages?.(e);
    };
  };
  let e5 = (e) => e.adapters?.threadList ?? {};
  var e6 = class extends L {
      threads;
      constructor(e) {
        (super(), (this.threads = new K(e5(e), () => new e4(this._contextProvider, e))));
      }
      setAdapter(e) {
        (this.threads.__internal_setAdapter(e5(e)),
          this.threads.getMainThreadRuntimeCore().__internal_setAdapter(e));
      }
    },
    e7 = r(1772);
  r(95155);
  let e9 = (0, e7.q6)(null);
  var e8 = r(7016);
  let te = (e) => {
    let t,
      r,
      s,
      i,
      n,
      o = (0, e8.c)(11);
    o[0] !== e ? ((t = () => new e6(e)), (o[0] = e), (o[1] = t)) : (t = o[1]);
    let [a] = (0, e7.J0)(t);
    (o[2] !== a || o[3] !== e
      ? ((r = () => {
          a.setAdapter(e);
        }),
        (o[2] = a),
        (o[3] = e),
        (o[4] = r))
      : (r = o[4]),
      (0, e7.vJ)(r));
    let { modelContext: l } = (0, e7.NT)(e9) ?? {};
    return (
      o[5] !== l || o[6] !== a
        ? ((s = () => {
            if (l) return a.registerModelContextProvider(l);
          }),
          (i = [l, a]),
          (o[5] = l),
          (o[6] = a),
          (o[7] = s),
          (o[8] = i))
        : ((s = o[7]), (i = o[8])),
      (0, e7.vJ)(s, i),
      o[9] !== a ? ((n = new N(a)), (o[9] = a), (o[10] = n)) : (n = o[10]),
      n
    );
  };
};
export default factory;
