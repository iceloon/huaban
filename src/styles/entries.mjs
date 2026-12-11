// The legacy client requests these exact filenames, including the lazy canvas-flow chunk.
// Source order is cascade order. A layer group is wrapped *once*, not once per file.
export const stylesheets = {
  fonts: {
    file: "1600a1b0de6aed04.css",
    sources: ["fonts/geist.css"],
  },
  tldraw: {
    file: "4b43f9e844382512.css",
    sources: [
      "vendor/tldraw/canvas.css",
      "vendor/tldraw/ui.css",
      "vendor/tldraw/overlays.css",
    ],
  },
  canvasFlow: {
    file: "7b967373120e3d93.css",
    sources: ["canvas/flow.css"],
  },
  nativeCanvas: {
    file: "ae70c02076473372.css",
    sources: [
      "native/property-input.css",
      "native/director-timeline.css",
      "native/image-generation-loading.css",
      "native/flow.css",
      "native/crop-overlay.css",
      "native/workspace.css",
    ],
  },
  director: {
    file: "b5856750fbf14cd0.css",
    sources: [
      "director/editor.css",
      "director/timeline-and-tracks.css",
      "director/assets-and-values.css",
      "director/pose-library.css",
      "director/motion-picker.css",
      "director/workbench.css",
    ],
  },
  workspace: {
    file: "c82de58f7b821a4f.css",
    sources: [
      "global/theme-and-reset.css",
      {
        layer: "components",
        sources: [
          "canvas/shell-and-layers.css",
          "canvas/drawing-surface.css",
          "canvas/slicing.css",
          "agent/configuration-and-chat.css",
          "agent/prompt-review.css",
          "agent/history-and-resources.css",
          "generation/prompt-and-library.css",
          "generation/settings-and-frames.css",
          "canvas/selection-and-adjustments.css",
        ],
      },
      "global/utilities.css",
      "global/animation-properties.css",
      "workspace/generation-and-motion.css",
      "workspace/first-run.css",
      "workspace/shell-and-home.css",
      "workspace/asset-library.css",
      "workspace/projects.css",
      "workspace/settings.css",
      "global/tailwind-properties.css",
    ],
  },
  videoTools: {
    file: "d1026f9c2a6ec031.css",
    sources: [
      "video/panorama-viewer.css",
      "video/transfer-dialog.css",
      "video/segment-reshoot.css",
      "video/director-motion-card.css",
    ],
  },
  reactFlow: {
    file: "e07f2bf4fa519943.css",
    sources: ["vendor/react-flow.css"],
  },
  library: {
    file: "f7b289a24c4688d8.css",
    sources: ["library/progressive-image.css", "library/style-library.css"],
  },
};
