// Webpack 32822
const factory = (e, t, a) => {
  a.d(t, { gA: () => E, bd: () => z, f1: () => b, qs: () => T });
  var i = a(38731),
    n = a(56002);
  let r = i.Yj().trim().min(1).max(240),
    s = i.vk((e) => (null == e ? void 0 : e), r.optional()),
    o = (e) =>
      i.vk(
        (e) => (null == e ? void 0 : "string" == typeof e ? [e] : e),
        i.YO(r).max(e).default([]),
      ),
    l = (e) => i.vk((e) => (null == e ? void 0 : e), e),
    c = i.Ik({
      pageKind: s,
      layoutRegions: l(
        i
          .YO(i.Ik({ name: r, position: r, role: r, proportion: s }))
          .max(16)
          .default([]),
      ),
      grid: i
        .Ik({
          columns: i.ai().int().min(1).max(24).nullable().optional(),
          outerMargin: s,
          gutter: s,
          alignment: s,
        })
        .nullable()
        .optional(),
      spacingRhythm: o(12),
      density: i.k5(["sparse", "balanced", "dense"]).nullable().optional(),
      typography: l(
        i
          .YO(i.Ik({ role: r, scale: r, weight: s, colorRole: s }))
          .max(12)
          .default([]),
      ),
      colorRoles: l(
        i
          .YO(i.Ik({ role: r, value: r, usage: r }))
          .max(12)
          .default([]),
      ),
      componentGeometry: o(16),
      iconStyle: s,
      imageTreatment: s,
      visualHierarchy: o(12),
      exclusions: o(16),
    }),
    d = i.k5(["pdf", "docx", "md"]),
    m = i.Ik({
      id: i.Yj().regex(/^prd-doc-[0-9a-f-]{36}$/),
      fileName: i.Yj().trim().min(1).max(255),
      format: d,
      size: i.ai().int().positive().max(0x1400000),
      characterCount: i.ai().int().positive().max(12e4),
    });
  m.extend({
    extractedText: i.Yj().trim().min(1).max(12e4),
    warnings: i.YO(i.Yj()),
    createdAt: n.w$(),
  });
  var p = a(16932);
  let u = i
      .Yj()
      .min(1)
      .max(128)
      .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/),
    h = i
      .Ik({
        annotationId: i.Yj().trim().min(1),
        instruction: i.Yj().trim().min(1),
        region: i
          .Ik({
            x: i.ai().finite(),
            y: i.ai().finite(),
            w: i.ai().finite().nonnegative(),
            h: i.ai().finite().nonnegative(),
          })
          .strict(),
      })
      .strict();
  (i.Ik({ snapshotId: u }).strict(),
    i
      .Ik({
        taskId: u,
        contextSnapshotId: u.optional(),
        skillSnapshotId: u.optional(),
        userInstruction: i.Yj().trim().min(1),
      })
      .strict(),
    i
      .Ik({
        promptOutputId: u,
        contextSnapshotId: u.optional(),
        prompt: i.Yj().trim().min(1),
        negativePrompt: i.Yj().trim().min(1).optional(),
        width: i.ai().int().positive(),
        height: i.ai().int().positive(),
        count: i.eu(1),
        referencePolicy: i
          .k5(["all", "source-only", "source-and-sticker-style", "none"])
          .optional(),
      })
      .strict(),
    i
      .Ik({
        promptOutputId: u,
        contextSnapshotId: u,
        prompt: i.Yj().trim().min(1),
        negativePrompt: i.Yj().trim().min(1).optional(),
        width: i.ai().int().positive(),
        height: i.ai().int().positive(),
        regionalEdits: i.YO(h).min(1),
      })
      .strict(),
    i
      .Ik({
        promptOutputId: u,
        prompt: i.Yj().trim().min(1),
        videoPromptDocument: p.MJ.optional(),
        negativePrompt: i.Yj().trim().min(1).optional(),
        contextSnapshotId: u.optional(),
        sourceStepId: u.optional(),
        durationSeconds: i.ai().int().min(1).max(15),
        resolution: i.Yj().trim().min(1),
        aspectRatio: i
          .k5(["adaptive", "16:9", "4:3", "1:1", "3:4", "9:16", "21:9"])
          .default("adaptive"),
      })
      .strict(),
    i.Ik({ promptOutputId: u, contextSnapshotId: u, prompt: i.Yj().trim().min(1) }).strict(),
    i.Ik({ providerJobId: i.Yj().trim().min(1) }).strict(),
    i.Ik({ providerJobId: i.Yj().trim().min(1) }).strict(),
    i
      .Ik({
        generationStepIds: i.YO(u).min(1).max(12),
        placement: i.eu("right-of-source"),
        retainOriginal: i.eu(!0),
      })
      .strict(),
    i
      .Ik({
        createStepId: u,
        generationStepIds: i.YO(u).min(1).max(12),
        contextSnapshotId: u.optional(),
      })
      .strict(),
    i.Ik({ createStepId: u, outputIndex: i.ai().int().nonnegative().max(11) }).strict());
  let g = i
      .Yj()
      .min(1)
      .max(128)
      .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/),
    f = i.k5([
      "read_canvas_context",
      "compile_generation_prompt",
      "generate_image",
      "edit_image",
      "generate_video",
      "generate_3d_model",
      "get_generation_job",
      "cancel_generation_job",
      "create_canvas_nodes",
      "connect_canvas_nodes",
      "mark_recommended_node",
    ]),
    x = i
      .Ik({
        id: g,
        title: i.Yj().trim().min(1),
        tool: f,
        dependsOn: i.YO(g),
        status: i.k5(["pending", "running", "completed", "failed", "cancelled"]).default("pending"),
        attempts: i.ai().int().nonnegative().default(0),
        input: i.g1(i.Yj(), i.L5()),
        outputRefs: i.YO(i.Yj().trim().min(1)).default([]),
      })
      .strict(),
    v = i
      .Ik({
        version: i.eu(1),
        taskId: g,
        summary: i.Yj().trim().min(1),
        steps: i.YO(x).min(1),
        maxParallelism: i.ai().int().min(1).max(4),
        maxGeneratedNodes: i.ai().int().min(1).max(12),
      })
      .strict();
  var y = a(82817);
  let b = i
      .Yj()
      .min(1)
      .max(128)
      .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/),
    j = i.k5([
      "queued",
      "understanding",
      "reading-skill",
      "reading-canvas",
      "compiling-prompt",
      "awaiting-confirmation",
      "planning",
      "executing",
      "writing-canvas",
      "completed",
      "partially-completed",
      "failed",
      "cancelled",
    ]),
    w = i.k5(["auto", "confirm"]),
    k = i.k5(["adaptive", "16:9", "4:3", "1:1", "3:4", "9:16", "21:9"]),
    I = i.Ik({ id: b, status: j, message: i.Yj().min(1), createdAt: n.w$(), stepId: b.optional() }),
    N = i.Ik({
      id: b,
      mediaType: i.k5(["image", "video", "model3d"]),
      operation: i.k5(["create", "edit", "animate", "reconstruct"]).optional(),
      prompt: i.Yj().trim().min(1),
      videoPromptDocument: p.MJ.optional(),
      negativePrompt: i.Yj().trim().min(1).optional(),
      variantKey: b.optional(),
      variantDifference: i.Yj().trim().min(1).optional(),
      sourceContextSnapshotId: b.optional(),
      preserveConstraints: i.YO(i.Yj().trim().min(1)).optional(),
      regionalEdits: i
        .YO(
          i.Ik({
            annotationId: i.Yj().trim().min(1),
            instruction: i.Yj().trim().min(1),
            region: i.Ik({
              x: i.ai().finite(),
              y: i.ai().finite(),
              w: i.ai().finite().nonnegative(),
              h: i.ai().finite().nonnegative(),
            }),
          }),
        )
        .optional(),
      width: i.ai().int().positive().optional(),
      height: i.ai().int().positive().optional(),
      durationSeconds: i.ai().int().min(1).max(15).optional(),
      resolution: i.Yj().trim().min(1).optional(),
      aspectRatio: k.optional(),
    }),
    S = i.Ik({
      originalGoal: i.Yj().trim().min(1).optional(),
      summary: i.Yj().trim().min(1),
      sharedConstraints: i.YO(i.Yj().trim().min(1)).default([]),
      negativeConstraints: i.YO(i.Yj().trim().min(1)).optional(),
      skillSnapshotId: b.optional(),
      outputs: i.YO(N).min(1),
    }),
    C = i.k5(["pending", "running", "completed", "failed", "cancelled"]),
    M = i.Ik({
      id: b,
      title: i.Yj().trim().min(1),
      tool: i.k5(["compile-prompt", "generate-image", "generate-video", "write-canvas"]),
      dependsOn: i.YO(b).default([]),
      status: C.default("pending"),
      input: i.g1(i.Yj(), i.L5()).optional(),
      output: i.g1(i.Yj(), i.L5()).optional(),
    }),
    _ = i.Ik({ summary: i.Yj().trim().min(1), steps: i.YO(M).min(1) }),
    Y = i.Ik({
      code: i.Yj().trim().min(1),
      message: i.Yj().trim().min(1),
      retryable: i.zM(),
      stepId: b.optional(),
      details: i.g1(i.Yj(), i.L5()).optional(),
    }),
    P = i.Ik({
      id: b,
      label: i.Yj().trim().min(1).max(80),
      value: i.Yj().trim().min(1).max(1e3).optional(),
      description: i.Yj().trim().min(1).max(240).optional(),
      action: i.k5(["submit", "open-settings"]).default("submit"),
    }),
    $ = i.Ik({ id: b, label: i.Yj().trim().min(1).max(80), options: i.YO(P).min(1).max(12) }),
    A = i.Ik({
      message: i.Yj().trim().min(1).max(2e3),
      summary: i.Yj().trim().min(1).max(1e3),
      normalizedInstruction: i.Yj().trim().min(1).max(4e3),
      resolvedInstruction: i.Yj().trim().min(1).max(2e4).optional(),
      intent: i.k5(["image", "video", "conversation", "unsupported"]),
      source: i.k5(["text-model", "local-rules"]),
      referenceProfile: c.optional(),
      choiceGroups: i.YO($).min(1).max(4).optional(),
      choiceSubmitLabel: i.Yj().trim().min(1).max(40).optional(),
      target: i
        .Ik({
          mediaType: i.k5(["image", "video"]).optional(),
          count: i.ai().int().min(1).max(12).optional(),
          width: i.ai().int().positive().max(8192).optional(),
          height: i.ai().int().positive().max(8192).optional(),
          durationSeconds: i.ai().int().min(1).max(15).optional(),
          resolution: i.Yj().trim().min(1).max(40).optional(),
          aspectRatio: k.optional(),
          cameraMotions: i
            .YO(
              i.Ik({
                label: i.Yj().trim().min(1).max(80),
                instruction: i.Yj().trim().min(1).max(600),
              }),
            )
            .max(12)
            .optional(),
        })
        .optional(),
    }),
    E = i.Ik({
      kind: i.eu("image"),
      id: b,
      versionId: i.Yj().trim().min(1),
      parentVersionId: i.Yj().trim().min(1).optional(),
      src: i.Yj().trim().min(1),
      prompt: i.Yj().trim().min(1),
      width: i.ai().int().positive(),
      height: i.ai().int().positive(),
      pixelWidth: i.ai().int().positive().optional(),
      pixelHeight: i.ai().int().positive().optional(),
      createdAt: n.w$(),
    }),
    T = i.Ik({
      kind: i.eu("video"),
      id: b,
      src: i.Yj().trim().min(1),
      taskId: i.Yj().trim().min(1).optional(),
      status: i.Yj().trim().min(1).optional(),
      durationSeconds: i.ai().int().positive().optional(),
      resolution: i.Yj().trim().min(1).optional(),
      aspectRatio: k.optional(),
      videoPromptDocument: p.MJ.optional(),
    }),
    z = i.Ik({
      kind: i.eu("model3d"),
      id: b,
      sourceContextSnapshotId: b,
      spec: y.KX,
      createdAt: n.w$(),
    }),
    O = i.gM("kind", [E, T, z]);
  i.Ik({
    id: b,
    revision: i.ai().int().nonnegative(),
    source: i.eu("asui-canvas-agent"),
    status: j,
    executionMode: w.optional(),
    userInstruction: i.Yj().trim().min(1),
    prdDocument: m.optional(),
    requestedOutputCount: i.ai().int().min(1).max(12).optional(),
    requestedQualityPreset: i.k5(["auto", "standard", "hd", "ultra"]).optional(),
    requestedBackground: i.k5(["auto", "transparent"]).optional(),
    requestedWidth: i.ai().int().min(64).max(8192).optional(),
    requestedHeight: i.ai().int().min(64).max(8192).optional(),
    requestedDurationSeconds: i.ai().int().min(4).max(15).optional(),
    requestedResolution: i.k5(["480p", "720p", "1080p", "4K"]).optional(),
    requestedAspectRatio: k.optional(),
    selectedCanvasId: i.Yj().trim().min(1).optional(),
    skillId: b.optional(),
    contextSnapshotId: b.optional(),
    continuationOfTaskId: b.optional(),
    retryOfTaskId: b.optional(),
    interpretation: A.optional(),
    compiledPrompt: S.optional(),
    plan: _.optional(),
    executionPlan: v.optional(),
    artifacts: i.g1(i.Yj(), i.YO(O)).optional(),
    activeStepId: b.optional(),
    providerJobIds: i.g1(i.Yj(), i.Yj()).optional(),
    resultNodeIds: i.YO(i.Yj().trim().min(1)),
    error: Y.optional(),
    promptConfirmedAt: n.w$().optional(),
    createdAt: n.w$(),
    updatedAt: n.w$(),
    completedAt: n.w$().optional(),
    history: i.YO(I),
  });
};
export default factory;
