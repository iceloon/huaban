// Webpack 5583
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { Ab: () => O });
  var r = n(95155),
    i = n(12115);
  let o = {
      sm: { borderRadius: 32, borderWidth: 1, width: 70, height: 36 },
      md: { borderRadius: 16, borderWidth: 1 },
      line: { borderRadius: 16, borderWidth: 1 },
      "pulse-outside": { borderRadius: 16, borderWidth: 1 },
      "pulse-inner": { borderRadius: 16, borderWidth: 1 },
    },
    s = {
      sm: {
        dark: {
          strokeOpacity: 0.46,
          innerOpacity: 0.24,
          bloomOpacity: 0.38,
          innerShadow: "rgba(255, 255, 255, 0.3)",
          saturation: 1.2,
        },
        light: {
          strokeOpacity: 0.12,
          innerOpacity: 0.3,
          bloomOpacity: 0.16,
          innerShadow: "rgba(0, 0, 0, 0.14)",
          saturation: 1.8,
        },
      },
      md: {
        dark: {
          strokeOpacity: 0.26,
          innerOpacity: 0.42,
          bloomOpacity: 0.24,
          innerShadow: "rgba(255, 255, 255, 0.27)",
          saturation: 1.2,
        },
        light: {
          strokeOpacity: 0.12,
          innerOpacity: 0.26,
          bloomOpacity: 0.34,
          innerShadow: "rgba(0, 0, 0, 0.14)",
          saturation: 1.5,
        },
      },
      line: {
        dark: {
          strokeOpacity: 1.14,
          innerOpacity: 0.7,
          bloomOpacity: 0.8,
          innerShadow: "rgba(255, 255, 255, 0.1)",
          saturation: 1.2,
        },
        light: {
          strokeOpacity: 0.16,
          innerOpacity: 0.32,
          bloomOpacity: 0.3,
          innerShadow: "rgba(0, 0, 0, 0.14)",
          saturation: 1.95,
        },
      },
      "pulse-outside": {
        dark: {
          strokeOpacity: 0.94,
          innerOpacity: 0.34,
          bloomOpacity: 0.3,
          innerShadow: "transparent",
          saturation: 1.2,
          brightness: 1.9,
          hairlineOpacity: 0,
        },
        light: {
          strokeOpacity: 1.96,
          innerOpacity: 1.04,
          bloomOpacity: 0.42,
          innerShadow: "transparent",
          saturation: 0.6,
          brightness: 1.7,
          hairlineOpacity: 0,
        },
      },
      "pulse-inner": {
        dark: {
          strokeOpacity: 1.54,
          innerOpacity: 0.44,
          bloomOpacity: 0.66,
          innerShadow: "transparent",
          saturation: 1.2,
          brightness: 0.75,
        },
        light: {
          strokeOpacity: 0.32,
          innerOpacity: 0.4,
          bloomOpacity: 0.8,
          innerShadow: "transparent",
          saturation: 0.75,
          brightness: 1.3,
        },
      },
    },
    a =
      (s.md.dark,
      s.md.light,
      {
        colorful: {
          border: [
            { color: "rgb(255, 50, 100)", pos: "33% -7.4%", size: "70px 40px" },
            { color: "rgb(40, 140, 255)", pos: "12% -5%", size: "60px 35px" },
            { color: "rgb(50, 200, 80)", pos: "2.1% 68.3%", size: "40px 70px" },
            { color: "rgb(30, 185, 170)", pos: "2.1% 68.3%", size: "20px 35px" },
            { color: "rgb(100, 70, 255)", pos: "74.4% 100%", size: "180px 32px" },
            { color: "rgb(40, 140, 255)", pos: "55% 100%", size: "85px 26px" },
            { color: "rgb(255, 120, 40)", pos: "93.9% 0%", size: "74px 32px" },
            { color: "rgb(240, 50, 180)", pos: "100% 27.1%", size: "26px 42px" },
            { color: "rgb(180, 40, 240)", pos: "100% 27.1%", size: "52px 48px" },
          ],
          spike: { primary: "rgb(255, 60, 80)", secondary: "rgba(40, 190, 180, 0.98)" },
          spikeLt: { primary: "rgb(200, 30, 60)", secondary: "rgb(20, 150, 140)" },
        },
        mono: {
          border: [
            { color: "rgb(180, 180, 180)", pos: "33% -7.4%", size: "70px 40px" },
            { color: "rgb(140, 140, 140)", pos: "12% -5%", size: "60px 35px" },
            { color: "rgb(160, 160, 160)", pos: "2.1% 68.3%", size: "40px 70px" },
            { color: "rgb(130, 130, 130)", pos: "2.1% 68.3%", size: "20px 35px" },
            { color: "rgb(170, 170, 170)", pos: "74.4% 100%", size: "180px 32px" },
            { color: "rgb(150, 150, 150)", pos: "55% 100%", size: "85px 26px" },
            { color: "rgb(190, 190, 190)", pos: "93.9% 0%", size: "74px 32px" },
            { color: "rgb(145, 145, 145)", pos: "100% 27.1%", size: "26px 42px" },
            { color: "rgb(165, 165, 165)", pos: "100% 27.1%", size: "52px 48px" },
          ],
          spike: { primary: "rgb(200, 200, 200)", secondary: "rgb(170, 170, 170)" },
          spikeLt: { primary: "rgb(80, 80, 80)", secondary: "rgb(120, 120, 120)" },
        },
        ocean: {
          border: [
            { color: "rgb(100, 80, 220)", pos: "33% -7.4%", size: "70px 40px" },
            { color: "rgb(60, 120, 255)", pos: "12% -5%", size: "60px 35px" },
            { color: "rgb(80, 100, 200)", pos: "2.1% 68.3%", size: "40px 70px" },
            { color: "rgb(50, 140, 220)", pos: "2.1% 68.3%", size: "20px 35px" },
            { color: "rgb(120, 80, 255)", pos: "74.4% 100%", size: "180px 32px" },
            { color: "rgb(70, 130, 255)", pos: "55% 100%", size: "85px 26px" },
            { color: "rgb(140, 100, 240)", pos: "93.9% 0%", size: "74px 32px" },
            { color: "rgb(90, 110, 230)", pos: "100% 27.1%", size: "26px 42px" },
            { color: "rgb(130, 70, 255)", pos: "100% 27.1%", size: "52px 48px" },
          ],
          spike: { primary: "rgb(100, 120, 255)", secondary: "rgba(130, 100, 220, 0.98)" },
          spikeLt: { primary: "rgb(60, 60, 180)", secondary: "rgb(80, 100, 200)" },
        },
        sunset: {
          border: [
            { color: "rgb(255, 80, 50)", pos: "33% -7.4%", size: "70px 40px" },
            { color: "rgb(255, 160, 40)", pos: "12% -5%", size: "60px 35px" },
            { color: "rgb(255, 120, 60)", pos: "2.1% 68.3%", size: "40px 70px" },
            { color: "rgb(255, 200, 50)", pos: "2.1% 68.3%", size: "20px 35px" },
            { color: "rgb(255, 100, 80)", pos: "74.4% 100%", size: "180px 32px" },
            { color: "rgb(255, 180, 60)", pos: "55% 100%", size: "85px 26px" },
            { color: "rgb(255, 60, 60)", pos: "93.9% 0%", size: "74px 32px" },
            { color: "rgb(255, 140, 50)", pos: "100% 27.1%", size: "26px 42px" },
            { color: "rgb(255, 90, 70)", pos: "100% 27.1%", size: "52px 48px" },
          ],
          spike: { primary: "rgb(255, 140, 80)", secondary: "rgba(255, 100, 60, 0.98)" },
          spikeLt: { primary: "rgb(200, 80, 40)", secondary: "rgb(220, 120, 30)" },
        },
      }),
    l = {
      colorful: {
        border: [
          { color: "rgb(50, 200, 80)", pos: "2% 68%", size: "9px 18px" },
          { color: "rgb(30, 185, 170)", pos: "2% 68%", size: "4px 8px" },
          { color: "rgb(255, 120, 40)", pos: "72% -3%", size: "59px 9px" },
          { color: "rgb(100, 70, 255)", pos: "74% 100%", size: "42px 7px" },
          { color: "rgb(240, 50, 180)", pos: "100% 27%", size: "10px 17px" },
          { color: "rgb(180, 40, 240)", pos: "100% 27%", size: "10px 18px" },
          { color: "rgb(40, 140, 255)", pos: "100% 27%", size: "5px 10px" },
          { color: "rgb(255, 50, 100)", pos: "100% 27%", size: "11px 12px" },
        ],
        inner: [
          { color: "rgba(50, 200, 80, 0.5)", pos: "2% 68%", size: "9px 18px" },
          { color: "rgba(30, 185, 170, 0.45)", pos: "2% 68%", size: "4px 8px" },
          { color: "rgba(255, 120, 40, 0.35)", pos: "72% -3%", size: "59px 9px" },
          { color: "rgba(100, 70, 255, 0.35)", pos: "74% 100%", size: "42px 7px" },
          { color: "rgba(240, 50, 180, 0.3)", pos: "100% 27%", size: "10px 17px" },
          { color: "rgba(180, 40, 240, 0.4)", pos: "100% 27%", size: "10px 18px" },
          { color: "rgba(40, 140, 255, 0.3)", pos: "100% 27%", size: "5px 10px" },
          { color: "rgba(255, 50, 100, 0.3)", pos: "100% 27%", size: "11px 12px" },
        ],
      },
      mono: {
        border: [
          { color: "rgb(160, 160, 160)", pos: "2% 68%", size: "9px 18px" },
          { color: "rgb(140, 140, 140)", pos: "2% 68%", size: "4px 8px" },
          { color: "rgb(180, 180, 180)", pos: "72% -3%", size: "59px 9px" },
          { color: "rgb(150, 150, 150)", pos: "74% 100%", size: "42px 7px" },
          { color: "rgb(170, 170, 170)", pos: "100% 27%", size: "10px 17px" },
          { color: "rgb(155, 155, 155)", pos: "100% 27%", size: "10px 18px" },
          { color: "rgb(145, 145, 145)", pos: "100% 27%", size: "5px 10px" },
          { color: "rgb(165, 165, 165)", pos: "100% 27%", size: "11px 12px" },
        ],
        inner: [
          { color: "rgba(160, 160, 160, 0.25)", pos: "2% 68%", size: "9px 18px" },
          { color: "rgba(140, 140, 140, 0.22)", pos: "2% 68%", size: "4px 8px" },
          { color: "rgba(180, 180, 180, 0.17)", pos: "72% -3%", size: "59px 9px" },
          { color: "rgba(150, 150, 150, 0.17)", pos: "74% 100%", size: "42px 7px" },
          { color: "rgba(170, 170, 170, 0.15)", pos: "100% 27%", size: "10px 17px" },
          { color: "rgba(155, 155, 155, 0.20)", pos: "100% 27%", size: "10px 18px" },
          { color: "rgba(145, 145, 145, 0.15)", pos: "100% 27%", size: "5px 10px" },
          { color: "rgba(165, 165, 165, 0.15)", pos: "100% 27%", size: "11px 12px" },
        ],
      },
      ocean: {
        border: [
          { color: "rgb(60, 140, 200)", pos: "2% 68%", size: "9px 18px" },
          { color: "rgb(50, 120, 180)", pos: "2% 68%", size: "4px 8px" },
          { color: "rgb(100, 80, 220)", pos: "72% -3%", size: "59px 9px" },
          { color: "rgb(80, 100, 255)", pos: "74% 100%", size: "42px 7px" },
          { color: "rgb(120, 70, 240)", pos: "100% 27%", size: "10px 17px" },
          { color: "rgb(90, 80, 220)", pos: "100% 27%", size: "10px 18px" },
          { color: "rgb(70, 110, 255)", pos: "100% 27%", size: "5px 10px" },
          { color: "rgb(110, 90, 230)", pos: "100% 27%", size: "11px 12px" },
        ],
        inner: [
          { color: "rgba(60, 140, 200, 0.5)", pos: "2% 68%", size: "9px 18px" },
          { color: "rgba(50, 120, 180, 0.45)", pos: "2% 68%", size: "4px 8px" },
          { color: "rgba(100, 80, 220, 0.35)", pos: "72% -3%", size: "59px 9px" },
          { color: "rgba(80, 100, 255, 0.35)", pos: "74% 100%", size: "42px 7px" },
          { color: "rgba(120, 70, 240, 0.3)", pos: "100% 27%", size: "10px 17px" },
          { color: "rgba(90, 80, 220, 0.4)", pos: "100% 27%", size: "10px 18px" },
          { color: "rgba(70, 110, 255, 0.3)", pos: "100% 27%", size: "5px 10px" },
          { color: "rgba(110, 90, 230, 0.3)", pos: "100% 27%", size: "11px 12px" },
        ],
      },
      sunset: {
        border: [
          { color: "rgb(255, 180, 50)", pos: "2% 68%", size: "9px 18px" },
          { color: "rgb(255, 150, 40)", pos: "2% 68%", size: "4px 8px" },
          { color: "rgb(255, 80, 60)", pos: "72% -3%", size: "59px 9px" },
          { color: "rgb(255, 100, 80)", pos: "74% 100%", size: "42px 7px" },
          { color: "rgb(255, 60, 80)", pos: "100% 27%", size: "10px 17px" },
          { color: "rgb(255, 120, 60)", pos: "100% 27%", size: "10px 18px" },
          { color: "rgb(255, 200, 50)", pos: "100% 27%", size: "5px 10px" },
          { color: "rgb(255, 90, 70)", pos: "100% 27%", size: "11px 12px" },
        ],
        inner: [
          { color: "rgba(255, 180, 50, 0.5)", pos: "2% 68%", size: "9px 18px" },
          { color: "rgba(255, 150, 40, 0.45)", pos: "2% 68%", size: "4px 8px" },
          { color: "rgba(255, 80, 60, 0.35)", pos: "72% -3%", size: "59px 9px" },
          { color: "rgba(255, 100, 80, 0.35)", pos: "74% 100%", size: "42px 7px" },
          { color: "rgba(255, 60, 80, 0.3)", pos: "100% 27%", size: "10px 17px" },
          { color: "rgba(255, 120, 60, 0.4)", pos: "100% 27%", size: "10px 18px" },
          { color: "rgba(255, 200, 50, 0.3)", pos: "100% 27%", size: "5px 10px" },
          { color: "rgba(255, 90, 70, 0.3)", pos: "100% 27%", size: "11px 12px" },
        ],
      },
    },
    d = {
      colorful: {
        dark: [
          { color: "rgb(255, 50, 100)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
          { color: "rgb(40, 180, 220)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
          { color: "rgb(50, 200, 80)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
          { color: "rgb(180, 40, 240)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
          { color: "rgb(255, 160, 30)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
          { color: "rgb(100, 70, 255)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
          { color: "rgb(40, 140, 255)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
          { color: "rgb(240, 50, 180)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
          { color: "rgb(30, 185, 170)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 },
        ],
        light: [
          { color: "rgb(255, 50, 100)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
          { color: "rgb(40, 140, 255)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
          { color: "rgb(50, 200, 80)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
          { color: "rgb(180, 40, 240)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
          { color: "rgb(30, 185, 170)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
          { color: "rgb(100, 70, 255)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
          { color: "rgb(40, 140, 255)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
          { color: "rgb(255, 120, 40)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
          { color: "rgb(240, 50, 180)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 },
        ],
      },
      mono: {
        dark: [
          { color: "rgb(200, 200, 200)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
          { color: "rgb(170, 170, 170)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
          { color: "rgb(155, 155, 155)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
          { color: "rgb(185, 185, 185)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
          { color: "rgb(165, 165, 165)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
          { color: "rgb(180, 180, 180)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
          { color: "rgb(160, 160, 160)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
          { color: "rgb(175, 175, 175)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
          { color: "rgb(190, 190, 190)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 },
        ],
        light: [
          { color: "rgb(100, 100, 100)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
          { color: "rgb(80, 80, 80)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
          { color: "rgb(90, 90, 90)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
          { color: "rgb(70, 70, 70)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
          { color: "rgb(85, 85, 85)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
          { color: "rgb(95, 95, 95)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
          { color: "rgb(75, 75, 75)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
          { color: "rgb(105, 105, 105)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
          { color: "rgb(65, 65, 65)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 },
        ],
      },
      ocean: {
        dark: [
          { color: "rgb(100, 80, 220)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
          { color: "rgb(60, 120, 255)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
          { color: "rgb(80, 100, 200)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
          { color: "rgb(130, 70, 255)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
          { color: "rgb(70, 130, 255)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
          { color: "rgb(120, 80, 255)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
          { color: "rgb(90, 110, 230)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
          { color: "rgb(110, 90, 240)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
          { color: "rgb(140, 100, 255)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 },
        ],
        light: [
          { color: "rgb(80, 60, 200)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
          { color: "rgb(50, 100, 220)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
          { color: "rgb(70, 90, 190)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
          { color: "rgb(110, 60, 220)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
          { color: "rgb(60, 110, 230)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
          { color: "rgb(100, 70, 240)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
          { color: "rgb(80, 100, 210)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
          { color: "rgb(90, 80, 225)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
          { color: "rgb(120, 90, 245)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 },
        ],
      },
      sunset: {
        dark: [
          { color: "rgb(255, 100, 60)", sizeW: 36, sizeH: 36, offsetX: 0, offsetY: 2 },
          { color: "rgb(255, 180, 50)", sizeW: 30, sizeH: 32, offsetX: 39, offsetY: 0 },
          { color: "rgb(255, 140, 70)", sizeW: 33, sizeH: 28, offsetX: -36, offsetY: 2 },
          { color: "rgb(255, 80, 80)", sizeW: 29, sizeH: 34, offsetX: -54, offsetY: 0 },
          { color: "rgb(255, 200, 60)", sizeW: 27, sizeH: 30, offsetX: 51, offsetY: -1 },
          { color: "rgb(255, 120, 50)", sizeW: 36, sizeH: 24, offsetX: 21, offsetY: 1 },
          { color: "rgb(255, 160, 80)", sizeW: 30, sizeH: 22, offsetX: -21, offsetY: 0 },
          { color: "rgb(255, 90, 60)", sizeW: 25, sizeH: 28, offsetX: 66, offsetY: 1 },
          { color: "rgb(255, 70, 70)", sizeW: 23, sizeH: 30, offsetX: -66, offsetY: -1 },
        ],
        light: [
          { color: "rgb(220, 80, 40)", sizeW: 45, sizeH: 36, offsetX: 0, offsetY: 2 },
          { color: "rgb(230, 150, 30)", sizeW: 35, sizeH: 32, offsetX: 65, offsetY: 0 },
          { color: "rgb(210, 110, 50)", sizeW: 40, sizeH: 28, offsetX: -60, offsetY: 2 },
          { color: "rgb(200, 60, 60)", sizeW: 35, sizeH: 34, offsetX: -90, offsetY: 0 },
          { color: "rgb(220, 170, 40)", sizeW: 38, sizeH: 30, offsetX: 85, offsetY: -1 },
          { color: "rgb(210, 100, 30)", sizeW: 50, sizeH: 24, offsetX: 35, offsetY: 1 },
          { color: "rgb(230, 130, 60)", sizeW: 40, sizeH: 22, offsetX: -35, offsetY: 0 },
          { color: "rgb(190, 70, 50)", sizeW: 35, sizeH: 28, offsetX: 110, offsetY: 1 },
          { color: "rgb(180, 50, 50)", sizeW: 30, sizeH: 30, offsetX: -110, offsetY: -1 },
        ],
      },
    },
    c = {
      colorful: [
        { color: "rgba(255, 50, 100, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
        { color: "rgba(40, 180, 220, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
        { color: "rgba(50, 200, 80, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
        { color: "rgba(180, 40, 240, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
        { color: "rgba(255, 160, 30, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
        { color: "rgba(100, 70, 255, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
        { color: "rgba(40, 140, 255, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
        { color: "rgba(240, 50, 180, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
        { color: "rgba(30, 185, 170, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 },
      ],
      mono: [
        { color: "rgba(200, 200, 200, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
        { color: "rgba(170, 170, 170, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
        { color: "rgba(155, 155, 155, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
        { color: "rgba(185, 185, 185, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
        { color: "rgba(165, 165, 165, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
        { color: "rgba(180, 180, 180, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
        { color: "rgba(160, 160, 160, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
        { color: "rgba(175, 175, 175, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
        { color: "rgba(190, 190, 190, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 },
      ],
      ocean: [
        { color: "rgba(100, 80, 220, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
        { color: "rgba(60, 120, 255, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
        { color: "rgba(80, 100, 200, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
        { color: "rgba(130, 70, 255, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
        { color: "rgba(70, 130, 255, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
        { color: "rgba(120, 80, 255, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
        { color: "rgba(90, 110, 230, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
        { color: "rgba(110, 90, 240, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
        { color: "rgba(140, 100, 255, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 },
      ],
      sunset: [
        { color: "rgba(255, 100, 60, 0.48)", sizeW: 33, sizeH: 30, offsetX: 0, offsetY: 0 },
        { color: "rgba(255, 180, 50, 0.42)", sizeW: 24, sizeH: 26, offsetX: 39, offsetY: -3 },
        { color: "rgba(255, 140, 70, 0.48)", sizeW: 27, sizeH: 24, offsetX: -36, offsetY: 0 },
        { color: "rgba(255, 80, 80, 0.42)", sizeW: 23, sizeH: 28, offsetX: -54, offsetY: -2 },
        { color: "rgba(255, 200, 60, 0.50)", sizeW: 24, sizeH: 24, offsetX: 51, offsetY: -1 },
        { color: "rgba(255, 120, 50, 0.45)", sizeW: 30, sizeH: 20, offsetX: 21, offsetY: 0 },
        { color: "rgba(255, 160, 80, 0.40)", sizeW: 25, sizeH: 18, offsetX: -21, offsetY: -2 },
        { color: "rgba(255, 90, 60, 0.45)", sizeW: 21, sizeH: 24, offsetX: 66, offsetY: 0 },
        { color: "rgba(255, 70, 70, 0.52)", sizeW: 18, sizeH: 26, offsetX: -66, offsetY: -1 },
      ],
    },
    u = {
      colorful: {
        dark: {
          spikes: [
            { color1: "rgb(100, 70, 255)", color2: "rgba(100, 70, 255, 1)" },
            { color1: "rgba(255, 170, 40, 0.59)", color2: "rgba(255, 170, 40, 0.29)" },
            { color1: "rgb(50, 200, 100)", color2: "rgba(50, 200, 100, 1)" },
            { color1: "rgba(200, 50, 240, 0.91)", color2: "rgba(200, 50, 240, 0.45)" },
            { color1: "rgb(40, 140, 255)", color2: "rgba(40, 140, 255, 1)" },
          ],
        },
        light: {
          spikes: [
            { color1: "rgb(80, 50, 200)", color2: "rgba(80, 50, 200, 0.8)" },
            { color1: "rgba(210, 130, 0, 0.7)", color2: "rgba(210, 130, 0, 0.46)" },
            { color1: "rgb(30, 160, 70)", color2: "rgba(30, 160, 70, 0.82)" },
            { color1: "rgb(160, 30, 190)", color2: "rgba(160, 30, 190, 0.7)" },
            { color1: "rgb(30, 100, 200)", color2: "rgba(30, 100, 200, 0.78)" },
          ],
        },
      },
      mono: {
        dark: {
          spikes: [
            { color1: "rgb(200, 200, 200)", color2: "rgba(200, 200, 200, 1)" },
            { color1: "rgba(180, 180, 180, 0.59)", color2: "rgba(180, 180, 180, 0.29)" },
            { color1: "rgb(190, 190, 190)", color2: "rgba(190, 190, 190, 1)" },
            { color1: "rgba(170, 170, 170, 0.91)", color2: "rgba(170, 170, 170, 0.45)" },
            { color1: "rgb(185, 185, 185)", color2: "rgba(185, 185, 185, 1)" },
          ],
        },
        light: {
          spikes: [
            { color1: "rgb(80, 80, 80)", color2: "rgba(80, 80, 80, 0.8)" },
            { color1: "rgba(100, 100, 100, 0.7)", color2: "rgba(100, 100, 100, 0.46)" },
            { color1: "rgb(70, 70, 70)", color2: "rgba(70, 70, 70, 0.82)" },
            { color1: "rgb(90, 90, 90)", color2: "rgba(90, 90, 90, 0.7)" },
            { color1: "rgb(85, 85, 85)", color2: "rgba(85, 85, 85, 0.78)" },
          ],
        },
      },
      ocean: {
        dark: {
          spikes: [
            { color1: "rgb(100, 80, 255)", color2: "rgb(100, 80, 255)" },
            { color1: "rgba(80, 130, 220, 0.59)", color2: "rgba(80, 130, 220, 0.29)" },
            { color1: "rgb(60, 100, 255)", color2: "rgb(60, 100, 255)" },
            { color1: "rgba(90, 120, 200, 0.91)", color2: "rgba(90, 120, 200, 0.45)" },
            { color1: "rgb(120, 90, 255)", color2: "rgb(120, 90, 255)" },
          ],
        },
        light: {
          spikes: [
            { color1: "rgb(50, 40, 180)", color2: "rgba(50, 40, 180, 0.8)" },
            { color1: "rgba(40, 80, 200, 0.7)", color2: "rgba(40, 80, 200, 0.46)" },
            { color1: "rgb(30, 50, 190)", color2: "rgba(30, 50, 190, 0.82)" },
            { color1: "rgb(60, 90, 180)", color2: "rgba(60, 90, 180, 0.7)" },
            { color1: "rgb(70, 60, 200)", color2: "rgba(70, 60, 200, 0.78)" },
          ],
        },
      },
      sunset: {
        dark: {
          spikes: [
            { color1: "rgb(255, 100, 80)", color2: "rgb(255, 100, 80)" },
            { color1: "rgba(255, 150, 80, 0.59)", color2: "rgba(255, 150, 80, 0.29)" },
            { color1: "rgb(255, 80, 60)", color2: "rgb(255, 80, 60)" },
            { color1: "rgba(255, 120, 50, 0.91)", color2: "rgba(255, 120, 50, 0.45)" },
            { color1: "rgb(255, 140, 70)", color2: "rgb(255, 140, 70)" },
          ],
        },
        light: {
          spikes: [
            { color1: "rgb(200, 60, 30)", color2: "rgba(200, 60, 30, 0.8)" },
            { color1: "rgba(220, 100, 20, 0.7)", color2: "rgba(220, 100, 20, 0.46)" },
            { color1: "rgb(180, 40, 20)", color2: "rgba(180, 40, 20, 0.82)" },
            { color1: "rgb(210, 80, 10)", color2: "rgba(210, 80, 10, 0.7)" },
            { color1: "rgb(190, 70, 30)", color2: "rgba(190, 70, 30, 0.78)" },
          ],
        },
      },
    };
  function h(e, t) {
    let n = e.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*[\d.]+\s*\)$/);
    if (n) return `rgba(${n[1]}, ${n[2]}, ${n[3]}, ${t})`;
    let r = e.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);
    return r ? `rgba(${r[1]}, ${r[2]}, ${r[3]}, ${t})` : e;
  }
  function p(e, t) {
    let n = e.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);
    if (n) return `rgba(${n[1]}, ${n[2]}, ${n[3]}, ${(parseFloat(n[4]) * t).toFixed(2)})`;
    let r = e.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);
    return r ? `rgba(${r[1]}, ${r[2]}, ${r[3]}, ${t.toFixed(2)})` : e;
  }
  let f = [
      { region: 1, quad: "tl" },
      { region: 2, quad: "tl" },
      { region: 3, quad: "bl" },
      { region: 1, quad: "bl" },
      { region: 2, quad: "br" },
      { region: 3, quad: "br" },
      { region: 1, quad: "tr" },
      { region: 2, quad: "tr" },
      { region: 3, quad: "tr" },
    ],
    g = [
      [65, 35],
      [55, 30],
      [35, 65],
      [15, 30],
      [173, 28],
      [80, 22],
      [69, 28],
      [22, 38],
      [47, 44],
    ],
    m = [
      { ci: 0, region: 1, quad: "tl", w: 84, h: 48 },
      { ci: 1, region: 2, quad: "tl", w: 72, h: 42 },
      { ci: 2, region: 3, quad: "bl", w: 48, h: 84 },
      { ci: 4, region: 2, quad: "br", w: 216, h: 38 },
      { ci: 5, region: 3, quad: "br", w: 102, h: 31 },
      { ci: 6, region: 1, quad: "tr", w: 89, h: 38 },
      { ci: 8, region: 3, quad: "tr", w: 62, h: 58 },
    ],
    y = [
      { ci: 0, region: 1, quad: "tl", w: 80, h: 19, x: "27%", y: "0%" },
      { ci: 6, region: 2, quad: "tr", w: 74, h: 11, x: "73%", y: "-1%" },
      { ci: 7, region: 3, quad: "tr", w: 15, h: 44, x: "100%", y: "33%" },
      { ci: 8, region: 1, quad: "br", w: 19, h: 38, x: "101%", y: "72%" },
      { ci: 4, region: 2, quad: "br", w: 84, h: 13, x: "67%", y: "100%" },
      { ci: 1, region: 3, quad: "bl", w: 60, h: 21, x: "24%", y: "101%" },
      { ci: 2, region: 1, quad: "bl", w: 17, h: 40, x: "0%", y: "60%" },
      { ci: 3, region: 2, quad: "tl", w: 13, h: 32, x: "-1%", y: "28%" },
    ],
    b = [
      { ci: 0, region: 1, quad: "tl", w: 110, h: 30, x: "27%", y: "3%" },
      { ci: 6, region: 2, quad: "tr", w: 100, h: 20, x: "73%", y: "1%" },
      { ci: 7, region: 3, quad: "tr", w: 26, h: 62, x: "100%", y: "33%" },
      { ci: 8, region: 1, quad: "br", w: 30, h: 56, x: "101%", y: "72%" },
      { ci: 4, region: 2, quad: "br", w: 120, h: 22, x: "67%", y: "99%" },
      { ci: 1, region: 3, quad: "bl", w: 88, h: 32, x: "24%", y: "99%" },
      { ci: 2, region: 1, quad: "bl", w: 28, h: 58, x: "0%", y: "60%" },
    ];
  function x(e, t, n, r, i, o, s, a) {
    let l;
    return `radial-gradient(ellipse calc(${t}px * var(--bw${r}-${a}) * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${n}px * var(--bh${r}-${a}) * var(--bgh-${a}) * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at calc(${o} + var(--bx${r}-${a})) calc(${s} + var(--by${r}-${a})), ${((l = e.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/)), `rgba(${l ? `${l[1]}, ${l[2]}, ${l[3]}` : "255, 255, 255"}, var(--bop-${i}-${a}))`)}, transparent)`;
  }
  function v(e, t, n) {
    let r = a[t].border;
    return e.map((e) => {
      let t = r[e.ci],
        [i, o] = t.pos.split(" ");
      return x(t.color, e.w, e.h, e.region, e.quad, e.x ?? i, e.y ?? o, n);
    }).join(`,
    `);
  }
  function w(e, t, n) {
    let r = a[t].border,
      i = +n.toFixed(3);
    return e.map((e) => {
      let t = r[e.ci],
        [n, o] = t.pos.split(" "),
        s = e.x ?? n,
        a = e.y ?? o,
        l = t.color.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/),
        d = l ? `${l[1]}, ${l[2]}, ${l[3]}` : "255, 255, 255";
      return `radial-gradient(ellipse calc(${e.w}px * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${e.h}px * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at ${s} ${a}, rgba(${d}, ${i}), transparent)`;
    }).join(`,
    `);
  }
  function S(e) {
    return `
[data-beam="${e}"][data-paused],
[data-beam="${e}"][data-paused]::after,
[data-beam="${e}"][data-paused]::before,
[data-beam="${e}"][data-paused] [data-beam-bloom] {
  animation-play-state: paused !important;
}`;
  }
  function k(e) {
    let t = [
        "bw1",
        "bh1",
        "bw2",
        "bh2",
        "bw3",
        "bh3",
        "bgh",
        "bop-tl",
        "bop-tr",
        "bop-bl",
        "bop-br",
      ].map(
        (t) => `@property --${t}-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}`,
      ).join(`

`),
      n = ["bx1", "by1", "bx2", "by2", "bx3", "by3"].map(
        (t) => `@property --${t}-${e} {
  syntax: "<length>";
  initial-value: 0px;
  inherits: true;
}`,
      ).join(`

`);
    return `${t}

${n}

@property --beam-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-hue-${e} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}`;
  }
  function C(e, t, n) {
    let r = "dark" === t,
      i = n / 2.3;
    return "pulse-inner" === e
      ? {
          sp: 0.28,
          dr: r ? 33 : 40,
          op: r ? 0.48 : 0.45,
          gh: r ? 0.34 : 0.22,
          bs: (r ? 1.9 : 2.6) * i,
          ss: (r ? 2.6 : 4.6) * i,
          ghs: (r ? 2.4 : 5.5) * i,
          huePeriod: 16,
        }
      : {
          sp: r ? 0.28 : 0.36,
          dr: r ? 14 : 19,
          op: 0.46 * !!r,
          gh: r ? 0.16 : 0.58,
          bs: (r ? 2.3 : 3.7) * i,
          ss: (r ? 6.4 : 4.6) * i,
          ghs: (r ? 2.4 : 3.8) * i,
          huePeriod: 14,
        };
  }
  function T(e, t, n) {
    return `  animation: ${t}-${e} ${n}s ease forwards;`;
  }
  let P = new Set(),
    E = null,
    _ = 0,
    I = 1e3 / 30 - 2,
    M = 2 * Math.PI;
  function A(e) {
    return (1 - Math.cos(M * e)) / 2;
  }
  function j(e) {
    if (((E = requestAnimationFrame(j)), e - _ < I)) return;
    _ = e;
    let t = e / 1e3;
    P.forEach(({ el: e, config: n }) => {
      for (let r of n.oscillators) {
        let n = (t - r.delay) / r.period,
          i = r.a + (r.b - r.a) * A(n);
        e.style.setProperty(r.prop, "px" === r.unit ? `${i.toFixed(2)}px` : i.toFixed(4));
      }
      if (n.hue) {
        let { prop: r, range: i, period: o, continuous: s } = n.hue,
          a = s ? ((t / o) % 1) * i : -i + 2 * i * A(t / o);
        e.style.setProperty(r, `${a.toFixed(2)}deg`);
      }
    });
  }
  let O = (0, i.forwardRef)(function (
    {
      children: e,
      size: t = "md",
      colorVariant: n = "colorful",
      theme: I = "dark",
      staticColors: M = !1,
      duration: A,
      active: O = !0,
      borderRadius: z,
      brightness: L,
      saturation: D,
      hueRange: $ = 30,
      strength: F = 1,
      className: R,
      style: N,
      onActivate: B,
      onDeactivate: H,
      onAnimationEnd: U,
      ...W
    },
    Y,
  ) {
    let K = (0, i.useId)().replace(/:/g, "-"),
      V = (function () {
        let [e, t] = (0, i.useState)(() =>
          typeof window > "u" || window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light",
        );
        return (
          (0, i.useEffect)(() => {
            if (typeof window > "u") return;
            let e = window.matchMedia("(prefers-color-scheme: dark)"),
              n = (e) => {
                t(e.matches ? "dark" : "light");
              };
            return (e.addEventListener("change", n), () => e.removeEventListener("change", n));
          }, []),
          e
        );
      })(),
      X = (0, i.useRef)(null),
      [q, G] = (0, i.useState)(O),
      [J, Z] = (0, i.useState)(!1),
      [Q, ee] = (0, i.useState)(!0),
      [et, en] = (0, i.useState)(null),
      [er, ei] = (0, i.useState)({ x: 1, y: 1 });
    ((0, i.useEffect)(() => {
      if (null != z) return;
      let e = X.current;
      if (!e) return;
      let t = () => {
        let t = e.firstElementChild;
        if (!t) return;
        let n = parseFloat(getComputedStyle(t).borderTopLeftRadius);
        !isNaN(n) && n > 0 && en(n);
      };
      t();
      let n = new MutationObserver(t);
      return (n.observe(e, { childList: !0, subtree: !1 }), () => n.disconnect());
    }, [z, e]),
      (0, i.useEffect)(() => {
        !O || q || J ? O || !q || J || Z(!0) : G(!0);
      }, [O, q, J]),
      (0, i.useEffect)(() => {
        let e = X.current;
        if (!e || typeof IntersectionObserver > "u") return;
        let t = new IntersectionObserver(
          (e) => {
            for (let t of e) ee(t.isIntersecting);
          },
          { rootMargin: "256px" },
        );
        return (t.observe(e), () => t.disconnect());
      }, []),
      (0, i.useEffect)(() => {
        if ("pulse-outside" !== t) return void ei({ x: 1, y: 1 });
        let e = X.current;
        if (!e) return;
        let n = (e) => Math.max(0.35, Math.min(4, e)),
          r = () => {
            let t = e.firstElementChild;
            if (!t) return;
            let r = t.getBoundingClientRect();
            if (!r.width || !r.height) return;
            let i = +n(r.width / 350).toFixed(3),
              o = +n(r.height / 140).toFixed(3);
            ei((e) => (e.x === i && e.y === o ? e : { x: i, y: o }));
          };
        if ((r(), typeof ResizeObserver > "u")) return;
        let i = e.firstElementChild;
        if (!i) return;
        let o = new ResizeObserver(r);
        return (o.observe(i), () => o.disconnect());
      }, [t, e]));
    let eo = (0, i.useCallback)(
        (e) => {
          let t = e.animationName;
          (t.includes("fade-out")
            ? (G(!1), Z(!1), null == H || H())
            : t.includes("fade-in") && (null == B || B()),
            null == U || U(e));
        },
        [B, H, U],
      ),
      es = "auto" === I ? V : I,
      ea = s[t][es],
      el = o[t],
      ed = "pulse-inner" === t || "pulse-outside" === t,
      ec = z ?? et ?? el.borderRadius,
      eu = A ?? ("line" === t ? 3.1 : ed ? 2.3 : 1.96),
      eh = D ?? ea.saturation,
      ep = L ?? ea.brightness ?? 1.3,
      ef = "line" === t ? Math.min($, 13) : $,
      eg = "mono" === n || M,
      em = (0, i.useMemo)(
        () =>
          (function (e) {
            let { size: t } = e;
            return "line" === t
              ? (function (e) {
                  let {
                      id: t,
                      borderRadius: n,
                      borderWidth: r,
                      duration: i,
                      strokeOpacity: o,
                      innerOpacity: s,
                      bloomOpacity: l,
                      innerShadow: f,
                      colorVariant: g,
                      staticColors: m,
                      brightness: y,
                      saturation: b,
                      hueRange: x,
                      theme: v,
                    } = e,
                    w = Math.max(0, n - r),
                    k = "dark" === v,
                    C = m ? "" : `animation: beam-hue-shift-${t} 12s ease-in-out infinite;`,
                    T = m ? "" : `animation: beam-hue-shift-bloom-${t} 8s ease-in-out infinite;`,
                    P = m
                      ? ""
                      : `
@keyframes beam-hue-shift-${t} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x}deg)) brightness(${y.toFixed(2)}) saturate(${b.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${x}deg)) brightness(${y.toFixed(2)}) saturate(${b.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x}deg)) brightness(${y.toFixed(2)}) saturate(${b.toFixed(2)}); }
}

@keyframes beam-hue-shift-bloom-${t} {
  0% { filter: blur(8px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x + 10}deg)) brightness(${y.toFixed(2)}) saturate(${b.toFixed(2)}); }
  50% { filter: blur(8px) hue-rotate(calc(var(--beam-hue-base, 0deg) + ${x + 10}deg)) brightness(${y.toFixed(2)}) saturate(${b.toFixed(2)}); }
  100% { filter: blur(8px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x + 10}deg)) brightness(${y.toFixed(2)}) saturate(${b.toFixed(2)}); }
}`,
                    E = k
                      ? `radial-gradient(
        ellipse calc(24px * var(--beam-w-${t})) calc(28px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%) calc(100% + 2px),
        rgba(255, 255, 255, 0.38) 0%,
        rgba(255, 255, 255, 0.12) 30%,
        transparent 65%
      )`
                      : `radial-gradient(
        ellipse calc(35px * var(--beam-w-${t})) calc(28px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%) calc(100% + 2px),
        rgba(0, 0, 0, 0.6) 0%,
        rgba(0, 0, 0, 0.25) 35%,
        transparent 70%
      )`,
                    _ = d[g][k ? "dark" : "light"].map((e) => {
                      let n =
                          0 === e.offsetX
                            ? ""
                            : e.offsetX > 0
                              ? ` + ${e.offsetX}px`
                              : ` - ${Math.abs(e.offsetX)}px`,
                        r =
                          0 === e.offsetY
                            ? ""
                            : e.offsetY > 0
                              ? ` + ${e.offsetY}px`
                              : ` - ${Math.abs(e.offsetY)}px`;
                      return `radial-gradient(ellipse calc(${e.sizeW}px * var(--beam-w-${t})) calc(${e.sizeH}px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%${n}) calc(100%${r}), ${e.color}, transparent)`;
                    }).join(`,
       `),
                    I = c[g].map((e) => {
                      let n =
                          0 === e.offsetX
                            ? ""
                            : e.offsetX > 0
                              ? ` + ${e.offsetX}px`
                              : ` - ${Math.abs(e.offsetX)}px`,
                        r = 0 === e.offsetY ? "" : ` - ${Math.abs(e.offsetY)}px`;
                      return `radial-gradient(ellipse calc(${e.sizeW}px * var(--beam-w-${t})) calc(${e.sizeH}px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%${n}) calc(100%${r}), ${e.color}, transparent)`;
                    }).join(`,
    `),
                    M = (function (e, t, n) {
                      let r,
                        i = ((r = a[e]), t ? r.spike : r.spikeLt),
                        o = u[e][t ? "dark" : "light"],
                        s = "mono" === e,
                        l = s ? 0.14 : 1,
                        d = s ? p(i.primary, 0.14) : i.primary,
                        c = s ? p(i.primary, 0.09) : i.primary,
                        f = s ? p(i.secondary, 0.12) : i.secondary,
                        g = s ? h(i.secondary, 0.06) : h(i.secondary, 0.49),
                        m = o.spikes.map((e) =>
                          s ? { color1: p(e.color1, l), color2: p(e.color2, 0.7 * l) } : e,
                        ),
                        y = s ? "12px" : "0.8px",
                        b = s ? "14px" : "2px",
                        x = s ? "12px" : "1.2px",
                        v = s ? "42px" : "92px",
                        w = s ? "38px" : "72px",
                        S = s ? "40px" : "85px",
                        k = s ? "32px" : "60px";
                      if (t)
                        return `radial-gradient(ellipse calc(${y} * var(--beam-spike-${n})) calc(${v} * var(--beam-h-${n})) at 8% calc(100% - 2px), ${d}, ${c} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${n})) calc(35px * var(--beam-h-${n})) at 22% calc(100% - 4px), ${f}, ${g} 50%, transparent 95%),
       radial-gradient(ellipse calc(${b} * (2 - var(--beam-spike-${n}))) calc(${w} * var(--beam-h-${n})) at 36% calc(100% - 3px), ${m[0].color1}, ${m[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${n})) calc(28px * var(--beam-h-${n})) at 50% calc(100% - 2px), ${m[1].color1}, ${m[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${x} * (2 - var(--beam-spike2-${n}))) calc(${S} * var(--beam-h-${n})) at 64% calc(100% - 4px), ${m[2].color1}, ${m[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${n})) calc(45px * var(--beam-h-${n})) at 78% calc(100% - 2px), ${m[3].color1}, ${m[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${s ? "10px" : "0.6px"} * (2 - var(--beam-spike-${n}))) calc(${k} * var(--beam-h-${n})) at 92% calc(100% - 3px), ${m[4].color1}, ${m[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(21px * var(--beam-spike-${n})) calc(15px * var(--beam-spike2-${n})) at calc(var(--beam-x-${n}) * 100%) calc(100% + 1px), ${s ? "rgba(255, 255, 255, 0.5)" : "rgba(255, 255, 255, 1)"} 0%, ${s ? "rgba(255, 255, 255, 0.45)" : "rgba(255, 255, 255, 0.9)"} 20%, ${s ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.5)"} 50%, transparent 100%),
       radial-gradient(ellipse calc(42px * var(--beam-w-${n})) calc(40px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) 100%, ${s ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0.3)"} 0%, ${s ? "rgba(255, 255, 255, 0.06)" : "rgba(255, 255, 255, 0.12)"} 25%, ${s ? "rgba(255, 255, 255, 0.015)" : "rgba(255, 255, 255, 0.03)"} 55%, transparent 80%)`;
                      {
                        let e = s ? p(i.primary, 0.11) : h(i.primary, 0.85),
                          t = s ? p(i.secondary, 0.09) : h(i.secondary, 0.7);
                        return `radial-gradient(ellipse calc(${y} * var(--beam-spike-${n})) calc(${v} * var(--beam-h-${n})) at 8% calc(100% - 2px), ${d}, ${e} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${n})) calc(35px * var(--beam-h-${n})) at 22% calc(100% - 4px), ${f}, ${t} 50%, transparent 95%),
       radial-gradient(ellipse calc(${b} * (2 - var(--beam-spike-${n}))) calc(${w} * var(--beam-h-${n})) at 36% calc(100% - 3px), ${m[0].color1}, ${m[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${n})) calc(28px * var(--beam-h-${n})) at 50% calc(100% - 2px), ${m[1].color1}, ${m[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${x} * (2 - var(--beam-spike2-${n}))) calc(${S} * var(--beam-h-${n})) at 64% calc(100% - 4px), ${m[2].color1}, ${m[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${n})) calc(45px * var(--beam-h-${n})) at 78% calc(100% - 2px), ${m[3].color1}, ${m[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${s ? "12px" : "1px"} * (2 - var(--beam-spike-${n}))) calc(${k} * var(--beam-h-${n})) at 92% calc(100% - 3px), ${m[4].color1}, ${m[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(50px * var(--beam-w-${n})) calc(32px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) calc(100%), rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.18) 30%, rgba(0, 0, 0, 0.03) 60%, transparent 85%)`;
                      }
                    })(g, k, t),
                    A = "mono" === g ? "filter: blur(6px);" : "";
                  return `
@property --beam-x-${t} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-w-${t} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-h-${t} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike-${t} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike2-${t} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-edge-${t} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-opacity-${t} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${t}"] {
  position: relative;
  border-radius: ${n}px;
  overflow: hidden;
}

[data-beam="${t}"][data-active] {
  animation:
    beam-travel-${t} ${i}s linear infinite,
    beam-edge-fade-${t} ${i}s linear infinite,
    beam-breathe-${t} ${(1.3 * i).toFixed(1)}s ease-in-out infinite,
    beam-spike-${t} ${(1.33 * i).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${t} ${(1.7 * i).toFixed(1)}s ease-in-out infinite,
    beam-fade-in-${t} 0.6s ease forwards;
}

[data-beam="${t}"][data-fading] {
  animation:
    beam-travel-${t} ${i}s linear infinite,
    beam-edge-fade-${t} ${i}s linear infinite,
    beam-breathe-${t} ${(1.3 * i).toFixed(1)}s ease-in-out infinite,
    beam-spike-${t} ${(1.33 * i).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${t} ${(1.7 * i).toFixed(1)}s ease-in-out infinite,
    beam-fade-out-${t} 0.5s ease forwards;
}

[data-beam="${t}"][data-active]::after,
[data-beam="${t}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${w}px;
  padding: ${r}px;
  clip-path: inset(0 round ${n}px);
  background: ${E}, ${_};
  -webkit-mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${t})) calc(60px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${t})) calc(60px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${t}) * var(--beam-edge-${t}) * ${o.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${C}
}

[data-beam="${t}"][data-active]::before,
[data-beam="${t}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${n}px;
  background: ${I};
  box-shadow: inset 0 0 9px 1px ${f};
  -webkit-mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${t})) calc(60px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${t})) calc(60px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${t}) * var(--beam-edge-${t}) * ${s.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${n}px);
  ${C}
}

[data-beam="${t}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${w}px;
  clip-path: inset(0 round ${n}px);
  padding: 0;
  -webkit-mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${t})) calc(110px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  -webkit-mask-composite: source-over;
  mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${t})) calc(110px * var(--beam-h-${t})) at calc(var(--beam-x-${t}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  mask-composite: add;
  background: ${M};
  ${A}
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${t}"][data-active] [data-beam-bloom],
[data-beam="${t}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${t}) * var(--beam-edge-${t}) * ${l.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${T}
}

@keyframes beam-travel-${t} {
  0%   { --beam-x-${t}: 0.06;  --beam-w-${t}: 0.5; }
  10%  { --beam-x-${t}: 0.15;  --beam-w-${t}: 0.8; }
  20%  { --beam-x-${t}: 0.25;  --beam-w-${t}: 1.1; }
  30%  { --beam-x-${t}: 0.35;  --beam-w-${t}: 1.3; }
  40%  { --beam-x-${t}: 0.44;  --beam-w-${t}: 1.45; }
  50%  { --beam-x-${t}: 0.5;   --beam-w-${t}: 1.5; }
  60%  { --beam-x-${t}: 0.56;  --beam-w-${t}: 1.45; }
  70%  { --beam-x-${t}: 0.65;  --beam-w-${t}: 1.3; }
  80%  { --beam-x-${t}: 0.75;  --beam-w-${t}: 1.1; }
  90%  { --beam-x-${t}: 0.85;  --beam-w-${t}: 0.8; }
  100% { --beam-x-${t}: 0.94;  --beam-w-${t}: 0.5; }
}

@keyframes beam-edge-fade-${t} {
  0%    { --beam-edge-${t}: 0; }
  12.5% { --beam-edge-${t}: 0; }
  32.5% { --beam-edge-${t}: 1; }
  67.5% { --beam-edge-${t}: 1; }
  87.5% { --beam-edge-${t}: 0; }
  100%  { --beam-edge-${t}: 0; }
}

@keyframes beam-breathe-${t} {
  0%, 100% { --beam-h-${t}: 0.8; }
  25%      { --beam-h-${t}: 1.25; }
  55%      { --beam-h-${t}: 0.85; }
  80%      { --beam-h-${t}: 1.3; }
}

@keyframes beam-spike-${t} {
  0%   { --beam-spike-${t}: 0.8; }
  25%  { --beam-spike-${t}: 1.3; }
  50%  { --beam-spike-${t}: 0.9; }
  75%  { --beam-spike-${t}: 1.4; }
  100% { --beam-spike-${t}: 0.8; }
}

@keyframes beam-spike2-${t} {
  0%   { --beam-spike2-${t}: 1.2; }
  25%  { --beam-spike2-${t}: 0.7; }
  50%  { --beam-spike2-${t}: 1.4; }
  75%  { --beam-spike2-${t}: 0.8; }
  100% { --beam-spike2-${t}: 1.2; }
}

@keyframes beam-fade-in-${t} {
  to { --beam-opacity-${t}: 1; }
}

@keyframes beam-fade-out-${t} {
  from { --beam-opacity-${t}: 1; }
  to { --beam-opacity-${t}: 0; }
}
${P}
${S(t)}
`;
                })(e)
              : "sm" === t
                ? (function (e) {
                    let {
                        id: t,
                        borderRadius: n,
                        borderWidth: r,
                        duration: i,
                        strokeOpacity: o,
                        innerOpacity: s,
                        bloomOpacity: a,
                        innerShadow: d,
                        colorVariant: c,
                        staticColors: u,
                        brightness: h,
                        saturation: p,
                        hueRange: f,
                        theme: g,
                      } = e,
                      m = Math.max(0, n - r),
                      y = "mono" === c ? 0.5 : 1,
                      b = u ? "" : `animation: beam-hue-shift-${t} 12s ease-in-out infinite;`,
                      x = u
                        ? ""
                        : `
@keyframes beam-hue-shift-${t} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f}deg)) brightness(${h.toFixed(2)}) saturate(${p.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${f}deg)) brightness(${h.toFixed(2)}) saturate(${p.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${f}deg)) brightness(${h.toFixed(2)}) saturate(${p.toFixed(2)}); }
}`,
                      v = "dark" === g,
                      w = v
                        ? `conic-gradient(
        from var(--beam-angle-${t}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )`
                        : `conic-gradient(
        from var(--beam-angle-${t}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`,
                      k = l[c].border.map(
                        (e) =>
                          `radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`,
                      ).join(`,
    `),
                      C = l[c].inner.map(
                        (e) =>
                          `radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`,
                      ).join(`,
    `),
                      T = v
                        ? `conic-gradient(
        from var(--beam-angle-${t}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )`
                        : `conic-gradient(
        from var(--beam-angle-${t}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`,
                      P = `conic-gradient(
    from var(--beam-angle-${t}),
    transparent 0%, transparent 22%,
    rgba(255, 255, 255, 0.12) 28%, rgba(255, 255, 255, 0.4) 36%,
    white 46%, white 82%,
    rgba(255, 255, 255, 0.4) 88%, rgba(255, 255, 255, 0.12) 94%,
    transparent 97%, transparent 100%
  )`;
                    return `
@property --beam-angle-${t} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${t} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${t}"] {
  position: relative;
  border-radius: ${n}px;
  overflow: hidden;
}

[data-beam="${t}"][data-active] {
  animation:
    beam-spin-${t} ${i}s linear infinite,
    beam-fade-in-${t} 0.6s ease forwards;
}

[data-beam="${t}"][data-fading] {
  animation:
    beam-spin-${t} ${i}s linear infinite,
    beam-fade-out-${t} 0.5s ease forwards;
}

[data-beam="${t}"][data-active]::after,
[data-beam="${t}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${m}px;
  padding: ${r}px;
  clip-path: inset(0 round ${n}px);
  background: ${w},${k};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${t}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${t}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${t}) * ${(o * y).toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${b}
}

[data-beam="${t}"][data-active]::before,
[data-beam="${t}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${n}px;
  clip-path: inset(0 round ${n}px);
  background: ${C};
  box-shadow: inset 0 0 5px 1px ${d};
  -webkit-mask-image: ${P};
  -webkit-mask-composite: source-over;
  mask-image: ${P};
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${t}) * ${(s * y).toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${b}
}

[data-beam="${t}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${m}px;
  clip-path: inset(0 round ${n}px);
  background: ${T};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${r}px;
  filter: blur(8px) brightness(${h.toFixed(2)}) saturate(${p.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${t}"][data-active] [data-beam-bloom],
[data-beam="${t}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${t}) * ${(a * y).toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${t} {
  to { --beam-angle-${t}: 360deg; }
}

@keyframes beam-fade-in-${t} {
  to { --beam-opacity-${t}: 1; }
}

@keyframes beam-fade-out-${t} {
  from { --beam-opacity-${t}: 1; }
  to { --beam-opacity-${t}: 0; }
}
${x}
${S(t)}
`;
                  })(e)
                : "pulse-inner" === t
                  ? (function (e) {
                      var t;
                      let n,
                        r,
                        i,
                        {
                          id: o,
                          borderRadius: s,
                          borderWidth: l,
                          duration: d,
                          strokeOpacity: c,
                          innerOpacity: u,
                          bloomOpacity: h,
                          colorVariant: p,
                          staticColors: y,
                          brightness: b,
                          saturation: v,
                          hueRange: P,
                          theme: E,
                        } = e,
                        _ = "mono" === p ? 0.5 : 1,
                        I = (c * _).toFixed(2),
                        M = (u * _).toFixed(2),
                        A = (h * _).toFixed(2),
                        { op: j } = C("pulse-inner", E, d),
                        O = b.toFixed(2),
                        z = v.toFixed(2),
                        L = y
                          ? `filter: brightness(${O}) saturate(${z});`
                          : `filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${o}))) brightness(${O}) saturate(${z});`,
                        D = y
                          ? `filter: blur(8px) brightness(${O}) saturate(${z});`
                          : `filter: blur(8px) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${o}))) brightness(${O}) saturate(${z});`,
                        $ = a[p].border.map((e, t) => {
                          let { region: n, quad: r } = f[t],
                            [i, s] = e.pos.split(" "),
                            [a, l] = e.size.split(" ").map(parseFloat);
                          return x(e.color, a, l, n, r, i, s, o);
                        }).join(`,
    `),
                        F =
                          ((t = "dark" === E),
                          (n = a[p].border.map((e, t) => {
                            let { region: n, quad: r } = f[t],
                              [i, s] = e.pos.split(" "),
                              [a, l] = g[t];
                            return x(e.color, a, l, n, r, i, s, o);
                          })),
                          (r = t ? "255, 255, 255" : "0, 0, 0"),
                          (i = t ? 0.18 : 0.08),
                          [
                            ...n,
                            ...[
                              ["0%", "0%", "tl"],
                              ["100%", "0%", "tr"],
                              ["0%", "100%", "bl"],
                              ["100%", "100%", "br"],
                            ].map(
                              ([e, t, n]) =>
                                `radial-gradient(ellipse 60px 60px at ${e} ${t}, rgba(${r}, calc(${i} * var(--bop-${n}-${o}))), transparent 70%)`,
                            ),
                          ].join(`,
    `)),
                        R = w(m, p, 1 - 0.5 * j);
                      return `
${k(o)}

[data-beam="${o}"] {
  position: relative;
  border-radius: ${s}px;
  overflow: hidden;
  isolation: isolate;
}

[data-beam="${o}"][data-active] {
${T(o, "beam-fade-in", 0.6)}
}

[data-beam="${o}"][data-fading] {
${T(o, "beam-fade-out", 0.5)}
}

[data-beam="${o}"][data-active]::after,
[data-beam="${o}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${s}px;
  padding: ${l}px;
  clip-path: inset(0 round ${s}px);
  background: ${$};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${o}) * ${I} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${L}
}

[data-beam="${o}"][data-active]::before,
[data-beam="${o}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${s}px;
  clip-path: inset(0 round ${s}px);
  background: ${F};
  -webkit-mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-over;
  mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${o}) * ${M} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${L}
}

[data-beam="${o}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${s}px;
  clip-path: inset(0 round ${s}px);
  background: ${R};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${l}px;
  pointer-events: none;
  z-index: 3;
  will-change: opacity;
  opacity: 0;
}

[data-beam="${o}"][data-active] [data-beam-bloom],
[data-beam="${o}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${o}) * ${A} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${D}
}

@keyframes beam-fade-in-${o} { to { --beam-opacity-${o}: 1; } }
@keyframes beam-fade-out-${o} { from { --beam-opacity-${o}: 1; } to { --beam-opacity-${o}: 0; } }
${S(o)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${o}"][data-active],
  [data-beam="${o}"][data-fading],
  [data-beam="${o}"][data-active]::after,
  [data-beam="${o}"][data-fading]::after,
  [data-beam="${o}"][data-active]::before,
  [data-beam="${o}"][data-fading]::before,
  [data-beam="${o}"][data-active] [data-beam-bloom],
  [data-beam="${o}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`;
                    })(e)
                  : "pulse-outside" === t
                    ? (function (e) {
                        let {
                            id: t,
                            borderRadius: n,
                            duration: r,
                            strokeOpacity: i,
                            innerOpacity: o,
                            bloomOpacity: s,
                            colorVariant: a,
                            staticColors: l,
                            brightness: d,
                            saturation: c,
                            hueRange: u,
                            theme: h,
                            hairlineOpacity: p = 0,
                          } = e,
                          f = "dark" === h,
                          g = "mono" === a ? 0.5 : 1,
                          m = (i * g).toFixed(2),
                          x = (o * g).toFixed(2),
                          P = (s * g).toFixed(2),
                          E = f ? "70, 70, 70" : "0, 0, 0",
                          _ = p.toFixed(2),
                          I = `linear-gradient(rgba(${E}, ${_}), rgba(${E}, ${_}))`,
                          { op: M } = C("pulse-outside", h, r),
                          A = f ? 3 : 6,
                          j = f ? 22.5 : 15,
                          O = d.toFixed(2),
                          z = c.toFixed(2),
                          L = l
                            ? `filter: brightness(${O}) saturate(${z});`
                            : `filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${t}))) brightness(${O}) saturate(${z});`,
                          D = `brightness(var(--beam-glow-brightness, ${O})) saturate(var(--beam-glow-saturate, ${z}))`,
                          $ = l
                            ? `filter: blur(var(--beam-core-blur, ${A}px)) ${D};`
                            : `filter: blur(var(--beam-core-blur, ${A}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${t}))) ${D};`,
                          F = l
                            ? `filter: blur(var(--beam-bloom-blur, ${j}px)) ${D};`
                            : `filter: blur(var(--beam-bloom-blur, ${j}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${t}))) ${D};`,
                          R = v(y, a, t),
                          N = v(y, a, t),
                          B = w(b, a, 1 - 0.5 * M),
                          H =
                            p > 0
                              ? `${R},
    ${I}`
                              : R;
                        return `
${k(t)}

[data-beam="${t}"] {
  position: relative;
  border-radius: ${n}px;
  overflow: visible;
  isolation: isolate;
}

[data-beam="${t}"][data-active] {
${T(t, "beam-fade-in", 0.6)}
}

[data-beam="${t}"][data-fading] {
${T(t, "beam-fade-out", 0.5)}
}
${
  p > 0
    ? `
/* Idle hairline — painted above the (opaque) child in the inner 1px edge ring so
   it overlaps a standard inset component border exactly. */
[data-beam="${t}"]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${n}px;
  padding: 1px;
  clip-path: inset(0 round ${n}px);
  background: ${I};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
}
`
    : ""
}
[data-beam="${t}"][data-active]::after,
[data-beam="${t}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${n}px;
  padding: 1px;
  clip-path: inset(0 round ${n}px);
  background: ${H};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${t}) * ${m} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${L}
}

[data-beam="${t}"][data-active]::before,
[data-beam="${t}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: -10px;
  z-index: -1;
  border-radius: ${n + 10}px;
  background: ${N};
  transform: scale(0.95, 0.9);
  pointer-events: none;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${t}) * ${x} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${$}
}

[data-beam="${t}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: -30px;
  z-index: -1;
  border-radius: ${n + 30}px;
  background: ${B};
  transform: scale(0.95, 0.9);
  pointer-events: none;
  will-change: transform;
  opacity: 0;
}

[data-beam="${t}"][data-active] [data-beam-bloom],
[data-beam="${t}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${t}) * ${P} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${F}
}

@keyframes beam-fade-in-${t} { to { --beam-opacity-${t}: 1; } }
@keyframes beam-fade-out-${t} { from { --beam-opacity-${t}: 1; } to { --beam-opacity-${t}: 0; } }
${S(t)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${t}"][data-active],
  [data-beam="${t}"][data-fading],
  [data-beam="${t}"][data-active]::after,
  [data-beam="${t}"][data-fading]::after,
  [data-beam="${t}"][data-active]::before,
  [data-beam="${t}"][data-fading]::before,
  [data-beam="${t}"][data-active] [data-beam-bloom],
  [data-beam="${t}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`;
                      })(e)
                    : (function (e) {
                        let t,
                          n,
                          {
                            id: r,
                            borderRadius: i,
                            borderWidth: o,
                            duration: s,
                            strokeOpacity: l,
                            innerOpacity: d,
                            bloomOpacity: c,
                            innerShadow: u,
                            colorVariant: h,
                            staticColors: p,
                            brightness: f,
                            saturation: g,
                            hueRange: m,
                            theme: y,
                          } = e,
                          b = Math.max(0, i - o),
                          x = "mono" === h ? 0.5 : 1,
                          v = p ? "" : `animation: beam-hue-shift-${r} 12s ease-in-out infinite;`,
                          w = p
                            ? ""
                            : `
@keyframes beam-hue-shift-${r} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${m}deg)) brightness(${f.toFixed(2)}) saturate(${g.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${m}deg)) brightness(${f.toFixed(2)}) saturate(${g.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${m}deg)) brightness(${f.toFixed(2)}) saturate(${g.toFixed(2)}); }
}`,
                          k = "dark" === y,
                          C = k
                            ? `conic-gradient(
        from var(--beam-angle-${r}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )`
                            : `conic-gradient(
        from var(--beam-angle-${r}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`,
                          T = a[h].border.map(
                            (e) =>
                              `radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`,
                          ).join(`,
    `),
                          P =
                            ((t = a[h]),
                            (n = "mono" === h ? 0.225 : 0.45),
                            t.border.map((e) => {
                              let t = e.color.replace("rgb(", "rgba(").replace(")", `, ${n})`);
                              return `radial-gradient(ellipse ${e.size
                                .split(" ")
                                .map((e) => {
                                  let t = parseInt(e);
                                  return `${Math.round(0.9 * t)}px`;
                                })
                                .join(" ")} at ${e.pos}, ${t}, transparent)`;
                            }).join(`,
    `)),
                          E = k
                            ? `conic-gradient(
        from var(--beam-angle-${r}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )`
                            : `conic-gradient(
        from var(--beam-angle-${r}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`;
                        return `
@property --beam-angle-${r} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${r} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${r}"] {
  position: relative;
  border-radius: ${i}px;
  overflow: hidden;
}

[data-beam="${r}"][data-active] {
  animation:
    beam-spin-${r} ${s}s linear infinite,
    beam-fade-in-${r} 0.6s ease forwards;
}

[data-beam="${r}"][data-fading] {
  animation:
    beam-spin-${r} ${s}s linear infinite,
    beam-fade-out-${r} 0.5s ease forwards;
}

[data-beam="${r}"][data-active]::after,
[data-beam="${r}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${b}px;
  padding: ${o}px;
  clip-path: inset(0 round ${i}px);
  background: ${C},${T};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${r}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${r}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${r}) * ${(l * x).toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${v}
}

[data-beam="${r}"][data-active]::before,
[data-beam="${r}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${i}px;
  background: ${P};
  box-shadow: inset 0 0 9px 1px ${u};
  -webkit-mask-image:
    conic-gradient(
      from var(--beam-angle-${r}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    conic-gradient(
      from var(--beam-angle-${r}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${r}) * ${(d * x).toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${i}px);
  ${v}
}

[data-beam="${r}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${b}px;
  clip-path: inset(0 round ${i}px);
  background: ${E};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${o}px;
  filter: blur(8px) brightness(${f.toFixed(2)}) saturate(${g.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${r}"][data-active] [data-beam-bloom],
[data-beam="${r}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${r}) * ${(c * x).toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${r} {
  to { --beam-angle-${r}: 360deg; }
}

@keyframes beam-fade-in-${r} {
  to { --beam-opacity-${r}: 1; }
}

@keyframes beam-fade-out-${r} {
  from { --beam-opacity-${r}: 1; }
  to { --beam-opacity-${r}: 0; }
}
${w}
${S(r)}
`;
                      })(e);
          })({
            id: K,
            borderRadius: ec,
            borderWidth: el.borderWidth,
            duration: eu,
            strokeOpacity: ea.strokeOpacity,
            innerOpacity: ea.innerOpacity,
            bloomOpacity: ea.bloomOpacity,
            innerShadow: ea.innerShadow,
            size: t,
            colorVariant: n,
            staticColors: eg,
            brightness: ep,
            saturation: eh,
            hueRange: ef,
            theme: es,
            hairlineOpacity: ea.hairlineOpacity,
          }),
        [
          K,
          ec,
          el.borderWidth,
          eu,
          ea.strokeOpacity,
          ea.innerOpacity,
          ea.bloomOpacity,
          ea.innerShadow,
          ea.hairlineOpacity,
          t,
          n,
          eg,
          ep,
          eh,
          ef,
          es,
        ],
      ),
      ey = (0, i.useMemo)(
        () =>
          ed
            ? (function (e, t, n, r, i) {
                if ("pulse-inner" !== e && "pulse-outside" !== e) return null;
                let o = C(e, t, n);
                return {
                  oscillators: (function (e, t) {
                    let { sp: n, dr: r, op: i, gh: o, bs: s, ss: a, ghs: l } = t;
                    return [
                      {
                        prop: `--bw1-${e}`,
                        a: 1 - n,
                        b: 1 + 1.1 * n,
                        period: 0.9 * a,
                        delay: 0,
                        unit: "",
                      },
                      {
                        prop: `--bh1-${e}`,
                        a: 1 + 0.9 * n,
                        b: 1 - 0.85 * n,
                        period: 1.26 * a,
                        delay: 0,
                        unit: "",
                      },
                      {
                        prop: `--bx1-${e}`,
                        a: -r,
                        b: 0.9 * r,
                        period: 1.6 * s,
                        delay: 0,
                        unit: "px",
                      },
                      {
                        prop: `--by1-${e}`,
                        a: 0.55 * r,
                        b: -(0.7 * r),
                        period: 1.6 * s,
                        delay: 0,
                        unit: "px",
                      },
                      {
                        prop: `--bw2-${e}`,
                        a: 1 + n,
                        b: 1 - 0.85 * n,
                        period: 1.1 * a,
                        delay: 0,
                        unit: "",
                      },
                      {
                        prop: `--bh2-${e}`,
                        a: 1 - 0.8 * n,
                        b: 1 + 1.05 * n,
                        period: 0.81 * a,
                        delay: 0,
                        unit: "",
                      },
                      {
                        prop: `--bx2-${e}`,
                        a: 0.8 * r,
                        b: -(0.9 * r),
                        period: 1.88 * s,
                        delay: 0,
                        unit: "px",
                      },
                      {
                        prop: `--by2-${e}`,
                        a: -r,
                        b: 0.65 * r,
                        period: 1.88 * s,
                        delay: 0,
                        unit: "px",
                      },
                      {
                        prop: `--bw3-${e}`,
                        a: 1 - 0.6 * n,
                        b: 1 + 1.15 * n,
                        period: 0.98 * a,
                        delay: 0,
                        unit: "",
                      },
                      {
                        prop: `--bh3-${e}`,
                        a: 1 + 0.75 * n,
                        b: 1 - n,
                        period: 1.4 * a,
                        delay: 0,
                        unit: "",
                      },
                      {
                        prop: `--bx3-${e}`,
                        a: -(0.6 * r),
                        b: r,
                        period: 1.45 * s,
                        delay: 0,
                        unit: "px",
                      },
                      {
                        prop: `--by3-${e}`,
                        a: -(0.85 * r),
                        b: 0.45 * r,
                        period: 1.45 * s,
                        delay: 0,
                        unit: "px",
                      },
                      { prop: `--bgh-${e}`, a: 1 - o, b: 1 + o, period: l, delay: 0, unit: "" },
                      { prop: `--bop-tl-${e}`, a: 1 - i, b: 1, period: s, delay: 0, unit: "" },
                      {
                        prop: `--bop-tr-${e}`,
                        a: 1 - i,
                        b: 1,
                        period: 1.32 * s,
                        delay: 0.28 * s,
                        unit: "",
                      },
                      {
                        prop: `--bop-bl-${e}`,
                        a: 1 - i,
                        b: 1,
                        period: 0.84 * s,
                        delay: 0.55 * s,
                        unit: "",
                      },
                      {
                        prop: `--bop-br-${e}`,
                        a: 1 - i,
                        b: 1,
                        period: 1.58 * s,
                        delay: 0.83 * s,
                        unit: "",
                      },
                    ];
                  })(i, o),
                  hue: r
                    ? null
                    : { prop: `--beam-hue-${i}`, range: 360, period: o.huePeriod, continuous: !0 },
                };
              })(t, es, eu, eg, K)
            : null,
        [ed, t, es, eu, ef, eg, K],
      );
    (0, i.useEffect)(() => {
      var e;
      if (!ey || !(q || J) || !Q) return;
      let t = X.current;
      if (
        t &&
        !(
          "u" > typeof window &&
          null != (e = window.matchMedia) &&
          e.call(window, "(prefers-reduced-motion: reduce)").matches
        )
      ) {
        let e;
        return (
          (e = { el: t, config: ey }),
          P.add(e),
          null == E && ((_ = 0), (E = requestAnimationFrame(j))),
          () => {
            (P.delete(e), 0 === P.size && null != E && (cancelAnimationFrame(E), (E = null)));
          }
        );
      }
    }, [ey, q, J, Q]);
    let eb = (0, i.useCallback)(
        (e) => {
          ((X.current = e), "function" == typeof Y ? Y(e) : Y && (Y.current = e));
        },
        [Y],
      ),
      ex = {
        ...(N ?? {}),
        "--beam-strength": Math.max(0, Math.min(1, F)),
        ...("pulse-outside" === t ? { "--pulse-glow-sx": er.x, "--pulse-glow-sy": er.y } : {}),
      };
    return (0, r.jsxs)(r.Fragment, {
      children: [
        (0, r.jsx)("style", { children: em }),
        (0, r.jsxs)("div", {
          ...W,
          ref: eb,
          "data-beam": K,
          "data-active": q && !J ? "" : void 0,
          "data-fading": J ? "" : void 0,
          "data-paused": !q || J || Q ? void 0 : "",
          className: R,
          style: ex,
          onAnimationEnd: eo,
          children: [e, (0, r.jsx)("div", { "data-beam-bloom": !0 })],
        }),
      ],
    });
  });
};
export default factory;
