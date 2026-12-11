// Webpack 99654
const factory = (e, t, r) => {
  r.d(t, { B: () => a });
  var n = r(97650);
  function i(e, t) {
    if (t === n.RJ4)
      return (
        console.warn(
          "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.",
        ),
        e
      );
    if (t !== n.rYR && t !== n.O49)
      return (
        console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t),
        e
      );
    {
      let r = e.getIndex();
      if (null === r) {
        let t = [],
          n = e.getAttribute("position");
        if (void 0 === n)
          return (
            console.error(
              "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.",
            ),
            e
          );
        for (let e = 0; e < n.count; e++) t.push(e);
        (e.setIndex(t), (r = e.getIndex()));
      }
      let i = r.count - 2,
        s = [];
      if (t === n.rYR)
        for (let e = 1; e <= i; e++) (s.push(r.getX(0)), s.push(r.getX(e)), s.push(r.getX(e + 1)));
      else
        for (let e = 0; e < i; e++)
          e % 2 == 0
            ? (s.push(r.getX(e)), s.push(r.getX(e + 1)), s.push(r.getX(e + 2)))
            : (s.push(r.getX(e + 2)), s.push(r.getX(e + 1)), s.push(r.getX(e)));
      s.length / 3 !== i &&
        console.error(
          "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.",
        );
      let a = e.clone();
      return (a.setIndex(s), a.clearGroups(), a);
    }
  }
  var s = r(27149);
  class a extends n.aHM {
    constructor(e) {
      (super(e),
        (this.dracoLoader = null),
        (this.ktx2Loader = null),
        (this.meshoptDecoder = null),
        (this.pluginCallbacks = []),
        this.register(function (e) {
          return new d(e);
        }),
        this.register(function (e) {
          return new m(e);
        }),
        this.register(function (e) {
          return new A(e);
        }),
        this.register(function (e) {
          return new I(e);
        }),
        this.register(function (e) {
          return new P(e);
        }),
        this.register(function (e) {
          return new g(e);
        }),
        this.register(function (e) {
          return new y(e);
        }),
        this.register(function (e) {
          return new v(e);
        }),
        this.register(function (e) {
          return new w(e);
        }),
        this.register(function (e) {
          return new p(e);
        }),
        this.register(function (e) {
          return new x(e);
        }),
        this.register(function (e) {
          return new f(e);
        }),
        this.register(function (e) {
          return new b(e);
        }),
        this.register(function (e) {
          return new T(e);
        }),
        this.register(function (e) {
          return new h(e);
        }),
        this.register(function (e) {
          return new E(e, c.EXT_MESHOPT_COMPRESSION);
        }),
        this.register(function (e) {
          return new E(e, c.KHR_MESHOPT_COMPRESSION);
        }),
        this.register(function (e) {
          return new M(e);
        }));
    }
    load(e, t, r, i) {
      let s,
        a = this;
      if ("" !== this.resourcePath) s = this.resourcePath;
      else if ("" !== this.path) {
        let t = n.r6x.extractUrlBase(e);
        s = n.r6x.resolveURL(t, this.path);
      } else s = n.r6x.extractUrlBase(e);
      this.manager.itemStart(e);
      let o = function (t) {
          (i ? i(t) : console.error(t), a.manager.itemError(e), a.manager.itemEnd(e));
        },
        l = new n.Y9S(this.manager);
      (l.setPath(this.path),
        l.setResponseType("arraybuffer"),
        l.setRequestHeader(this.requestHeader),
        l.setWithCredentials(this.withCredentials),
        l.load(
          e,
          function (r) {
            try {
              a.parse(
                r,
                s,
                function (r) {
                  (t(r), a.manager.itemEnd(e));
                },
                o,
              );
            } catch (e) {
              o(e);
            }
          },
          r,
          o,
        ));
    }
    setDRACOLoader(e) {
      return ((this.dracoLoader = e), this);
    }
    setKTX2Loader(e) {
      return ((this.ktx2Loader = e), this);
    }
    setMeshoptDecoder(e) {
      return ((this.meshoptDecoder = e), this);
    }
    register(e) {
      return (-1 === this.pluginCallbacks.indexOf(e) && this.pluginCallbacks.push(e), this);
    }
    unregister(e) {
      return (
        -1 !== this.pluginCallbacks.indexOf(e) &&
          this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
        this
      );
    }
    parse(e, t, r, n) {
      let i,
        s = {},
        a = {},
        o = new TextDecoder();
      if ("string" == typeof e) i = JSON.parse(e);
      else if (e instanceof ArrayBuffer)
        if (o.decode(new Uint8Array(e, 0, 4)) === S) {
          try {
            s[c.KHR_BINARY_GLTF] = new _(e);
          } catch (e) {
            n && n(e);
            return;
          }
          i = JSON.parse(s[c.KHR_BINARY_GLTF].content);
        } else i = JSON.parse(o.decode(e));
      else i = e;
      if (void 0 === i.asset || i.asset.version[0] < 2) {
        n && n(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
        return;
      }
      let l = new Z(i, {
        path: t || this.resourcePath || "",
        crossOrigin: this.crossOrigin,
        requestHeader: this.requestHeader,
        manager: this.manager,
        ktx2Loader: this.ktx2Loader,
        meshoptDecoder: this.meshoptDecoder,
      });
      l.fileLoader.setRequestHeader(this.requestHeader);
      for (let e = 0; e < this.pluginCallbacks.length; e++) {
        let t = this.pluginCallbacks[e](l);
        (t.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),
          (a[t.name] = t),
          (s[t.name] = !0));
      }
      if (i.extensionsUsed)
        for (let e = 0; e < i.extensionsUsed.length; ++e) {
          let t = i.extensionsUsed[e],
            r = i.extensionsRequired || [];
          switch (t) {
            case c.KHR_MATERIALS_UNLIT:
              s[t] = new u();
              break;
            case c.KHR_DRACO_MESH_COMPRESSION:
              s[t] = new R(i, this.dracoLoader);
              break;
            case c.KHR_TEXTURE_TRANSFORM:
              s[t] = new k();
              break;
            case c.KHR_MESH_QUANTIZATION:
              s[t] = new N();
              break;
            default:
              r.indexOf(t) >= 0 &&
                void 0 === a[t] &&
                console.warn('THREE.GLTFLoader: Unknown extension "' + t + '".');
          }
        }
      (l.setExtensions(s), l.setPlugins(a), l.parse(r, n));
    }
    parseAsync(e, t) {
      let r = this;
      return new Promise(function (n, i) {
        r.parse(e, t, n, i);
      });
    }
  }
  function o() {
    let e = {};
    return {
      get: function (t) {
        return e[t];
      },
      add: function (t, r) {
        e[t] = r;
      },
      remove: function (t) {
        delete e[t];
      },
      removeAll: function () {
        e = {};
      },
    };
  }
  function l(e, t, r) {
    let n = e.json.materials[t];
    return n.extensions && n.extensions[r] ? n.extensions[r] : null;
  }
  let c = {
    KHR_BINARY_GLTF: "KHR_binary_glTF",
    KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
    KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
    KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
    KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
    KHR_MATERIALS_IOR: "KHR_materials_ior",
    KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
    KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
    KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
    KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
    KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
    KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
    KHR_MATERIALS_VOLUME: "KHR_materials_volume",
    KHR_TEXTURE_BASISU: "KHR_texture_basisu",
    KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
    KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
    KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
    EXT_MATERIALS_BUMP: "EXT_materials_bump",
    EXT_TEXTURE_WEBP: "EXT_texture_webp",
    EXT_TEXTURE_AVIF: "EXT_texture_avif",
    EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
    KHR_MESHOPT_COMPRESSION: "KHR_meshopt_compression",
    EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing",
  };
  class h {
    constructor(e) {
      ((this.parser = e),
        (this.name = c.KHR_LIGHTS_PUNCTUAL),
        (this.cache = { refs: {}, uses: {} }));
    }
    _markDefs() {
      let e = this.parser,
        t = this.parser.json.nodes || [];
      for (let r = 0, n = t.length; r < n; r++) {
        let n = t[r];
        n.extensions &&
          n.extensions[this.name] &&
          void 0 !== n.extensions[this.name].light &&
          e._addNodeRef(this.cache, n.extensions[this.name].light);
      }
    }
    _loadLight(e) {
      let t,
        r = this.parser,
        i = "light:" + e,
        s = r.cache.get(i);
      if (s) return s;
      let a = r.json,
        o = (((a.extensions && a.extensions[this.name]) || {}).lights || [])[e],
        l = new n.Q1f(0xffffff);
      void 0 !== o.color && l.setRGB(o.color[0], o.color[1], o.color[2], n.Zr2);
      let c = void 0 !== o.range ? o.range : 0;
      switch (o.type) {
        case "directional":
          ((t = new n.ZyN(l)).target.position.set(0, 0, -1), t.add(t.target));
          break;
        case "point":
          (t = new n.HiM(l)).distance = c;
          break;
        case "spot":
          (((t = new n.nCl(l)).distance = c),
            (o.spot = o.spot || {}),
            (o.spot.innerConeAngle = void 0 !== o.spot.innerConeAngle ? o.spot.innerConeAngle : 0),
            (o.spot.outerConeAngle =
              void 0 !== o.spot.outerConeAngle ? o.spot.outerConeAngle : Math.PI / 4),
            (t.angle = o.spot.outerConeAngle),
            (t.penumbra = 1 - o.spot.innerConeAngle / o.spot.outerConeAngle),
            t.target.position.set(0, 0, -1),
            t.add(t.target));
          break;
        default:
          throw Error("THREE.GLTFLoader: Unexpected light type: " + o.type);
      }
      return (
        t.position.set(0, 0, 0),
        q(t, o),
        void 0 !== o.intensity && (t.intensity = o.intensity),
        (t.name = r.createUniqueName(o.name || "light_" + e)),
        (s = Promise.resolve(t)),
        r.cache.add(i, s),
        s
      );
    }
    getDependency(e, t) {
      if ("light" === e) return this._loadLight(t);
    }
    createNodeAttachment(e) {
      let t = this,
        r = this.parser,
        n = r.json.nodes[e],
        i = ((n.extensions && n.extensions[this.name]) || {}).light;
      return void 0 === i
        ? null
        : this._loadLight(i).then(function (e) {
            return r._getNodeRef(t.cache, i, e);
          });
    }
  }
  class u {
    constructor() {
      this.name = c.KHR_MATERIALS_UNLIT;
    }
    getMaterialType() {
      return n.V9B;
    }
    extendParams(e, t, r) {
      let i = [];
      ((e.color = new n.Q1f(1, 1, 1)), (e.opacity = 1));
      let s = t.pbrMetallicRoughness;
      if (s) {
        if (Array.isArray(s.baseColorFactor)) {
          let t = s.baseColorFactor;
          (e.color.setRGB(t[0], t[1], t[2], n.Zr2), (e.opacity = t[3]));
        }
        void 0 !== s.baseColorTexture &&
          i.push(r.assignTexture(e, "map", s.baseColorTexture, n.er$));
      }
      return Promise.all(i);
    }
  }
  class p {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_EMISSIVE_STRENGTH));
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      return (
        null === r || (void 0 !== r.emissiveStrength && (t.emissiveIntensity = r.emissiveStrength)),
        Promise.resolve()
      );
    }
  }
  class d {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_CLEARCOAT));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      if (null === r) return Promise.resolve();
      let i = [];
      if (
        (void 0 !== r.clearcoatFactor && (t.clearcoat = r.clearcoatFactor),
        void 0 !== r.clearcoatTexture &&
          i.push(this.parser.assignTexture(t, "clearcoatMap", r.clearcoatTexture)),
        void 0 !== r.clearcoatRoughnessFactor &&
          (t.clearcoatRoughness = r.clearcoatRoughnessFactor),
        void 0 !== r.clearcoatRoughnessTexture &&
          i.push(
            this.parser.assignTexture(t, "clearcoatRoughnessMap", r.clearcoatRoughnessTexture),
          ),
        void 0 !== r.clearcoatNormalTexture &&
          (i.push(this.parser.assignTexture(t, "clearcoatNormalMap", r.clearcoatNormalTexture)),
          void 0 !== r.clearcoatNormalTexture.scale))
      ) {
        let e = r.clearcoatNormalTexture.scale;
        t.clearcoatNormalScale = new n.I9Y(e, e);
      }
      return Promise.all(i);
    }
  }
  class m {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_DISPERSION));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      return (
        null === r || (t.dispersion = void 0 !== r.dispersion ? r.dispersion : 0),
        Promise.resolve()
      );
    }
  }
  class f {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_IRIDESCENCE));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      if (null === r) return Promise.resolve();
      let n = [];
      return (
        void 0 !== r.iridescenceFactor && (t.iridescence = r.iridescenceFactor),
        void 0 !== r.iridescenceTexture &&
          n.push(this.parser.assignTexture(t, "iridescenceMap", r.iridescenceTexture)),
        void 0 !== r.iridescenceIor && (t.iridescenceIOR = r.iridescenceIor),
        void 0 === t.iridescenceThicknessRange && (t.iridescenceThicknessRange = [100, 400]),
        void 0 !== r.iridescenceThicknessMinimum &&
          (t.iridescenceThicknessRange[0] = r.iridescenceThicknessMinimum),
        void 0 !== r.iridescenceThicknessMaximum &&
          (t.iridescenceThicknessRange[1] = r.iridescenceThicknessMaximum),
        void 0 !== r.iridescenceThicknessTexture &&
          n.push(
            this.parser.assignTexture(t, "iridescenceThicknessMap", r.iridescenceThicknessTexture),
          ),
        Promise.all(n)
      );
    }
  }
  class g {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_SHEEN));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      if (null === r) return Promise.resolve();
      let i = [];
      if (
        ((t.sheenColor = new n.Q1f(0, 0, 0)),
        (t.sheenRoughness = 0),
        (t.sheen = 1),
        void 0 !== r.sheenColorFactor)
      ) {
        let e = r.sheenColorFactor;
        t.sheenColor.setRGB(e[0], e[1], e[2], n.Zr2);
      }
      return (
        void 0 !== r.sheenRoughnessFactor && (t.sheenRoughness = r.sheenRoughnessFactor),
        void 0 !== r.sheenColorTexture &&
          i.push(this.parser.assignTexture(t, "sheenColorMap", r.sheenColorTexture, n.er$)),
        void 0 !== r.sheenRoughnessTexture &&
          i.push(this.parser.assignTexture(t, "sheenRoughnessMap", r.sheenRoughnessTexture)),
        Promise.all(i)
      );
    }
  }
  class y {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_TRANSMISSION));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      if (null === r) return Promise.resolve();
      let n = [];
      return (
        void 0 !== r.transmissionFactor && (t.transmission = r.transmissionFactor),
        void 0 !== r.transmissionTexture &&
          n.push(this.parser.assignTexture(t, "transmissionMap", r.transmissionTexture)),
        Promise.all(n)
      );
    }
  }
  class v {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_VOLUME));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      if (null === r) return Promise.resolve();
      let i = [];
      ((t.thickness = void 0 !== r.thicknessFactor ? r.thicknessFactor : 0),
        void 0 !== r.thicknessTexture &&
          i.push(this.parser.assignTexture(t, "thicknessMap", r.thicknessTexture)),
        (t.attenuationDistance = r.attenuationDistance || 1 / 0));
      let s = r.attenuationColor || [1, 1, 1];
      return ((t.attenuationColor = new n.Q1f().setRGB(s[0], s[1], s[2], n.Zr2)), Promise.all(i));
    }
  }
  class w {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_IOR));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      return (
        null === r || ((t.ior = void 0 !== r.ior ? r.ior : 1.5), 0 === t.ior && (t.ior = 1e3)),
        Promise.resolve()
      );
    }
  }
  class x {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_SPECULAR));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      if (null === r) return Promise.resolve();
      let i = [];
      ((t.specularIntensity = void 0 !== r.specularFactor ? r.specularFactor : 1),
        void 0 !== r.specularTexture &&
          i.push(this.parser.assignTexture(t, "specularIntensityMap", r.specularTexture)));
      let s = r.specularColorFactor || [1, 1, 1];
      return (
        (t.specularColor = new n.Q1f().setRGB(s[0], s[1], s[2], n.Zr2)),
        void 0 !== r.specularColorTexture &&
          i.push(this.parser.assignTexture(t, "specularColorMap", r.specularColorTexture, n.er$)),
        Promise.all(i)
      );
    }
  }
  class T {
    constructor(e) {
      ((this.parser = e), (this.name = c.EXT_MATERIALS_BUMP));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      if (null === r) return Promise.resolve();
      let n = [];
      return (
        (t.bumpScale = void 0 !== r.bumpFactor ? r.bumpFactor : 1),
        void 0 !== r.bumpTexture && n.push(this.parser.assignTexture(t, "bumpMap", r.bumpTexture)),
        Promise.all(n)
      );
    }
  }
  class b {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_MATERIALS_ANISOTROPY));
    }
    getMaterialType(e) {
      return null !== l(this.parser, e, this.name) ? n.uSd : null;
    }
    extendMaterialParams(e, t) {
      let r = l(this.parser, e, this.name);
      if (null === r) return Promise.resolve();
      let n = [];
      return (
        void 0 !== r.anisotropyStrength && (t.anisotropy = r.anisotropyStrength),
        void 0 !== r.anisotropyRotation && (t.anisotropyRotation = r.anisotropyRotation),
        void 0 !== r.anisotropyTexture &&
          n.push(this.parser.assignTexture(t, "anisotropyMap", r.anisotropyTexture)),
        Promise.all(n)
      );
    }
  }
  class A {
    constructor(e) {
      ((this.parser = e), (this.name = c.KHR_TEXTURE_BASISU));
    }
    loadTexture(e) {
      let t = this.parser,
        r = t.json,
        n = r.textures[e];
      if (!n.extensions || !n.extensions[this.name]) return null;
      let i = n.extensions[this.name],
        s = t.options.ktx2Loader;
      if (!s)
        if (!(r.extensionsRequired && r.extensionsRequired.indexOf(this.name) >= 0)) return null;
        else
          throw Error(
            "THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures",
          );
      return t.loadTextureImage(e, i.source, s);
    }
  }
  class I {
    constructor(e) {
      ((this.parser = e), (this.name = c.EXT_TEXTURE_WEBP));
    }
    loadTexture(e) {
      let t = this.name,
        r = this.parser,
        n = r.json,
        i = n.textures[e];
      if (!i.extensions || !i.extensions[t]) return null;
      let s = i.extensions[t],
        a = n.images[s.source],
        o = r.textureLoader;
      if (a.uri) {
        let e = r.options.manager.getHandler(a.uri);
        null !== e && (o = e);
      }
      return r.loadTextureImage(e, s.source, o);
    }
  }
  class P {
    constructor(e) {
      ((this.parser = e), (this.name = c.EXT_TEXTURE_AVIF));
    }
    loadTexture(e) {
      let t = this.name,
        r = this.parser,
        n = r.json,
        i = n.textures[e];
      if (!i.extensions || !i.extensions[t]) return null;
      let s = i.extensions[t],
        a = n.images[s.source],
        o = r.textureLoader;
      if (a.uri) {
        let e = r.options.manager.getHandler(a.uri);
        null !== e && (o = e);
      }
      return r.loadTextureImage(e, s.source, o);
    }
  }
  class E {
    constructor(e, t) {
      ((this.name = t), (this.parser = e));
    }
    loadBufferView(e) {
      let t = this.parser.json,
        r = t.bufferViews[e];
      if (!r.extensions || !r.extensions[this.name]) return null;
      {
        let e = r.extensions[this.name],
          n = this.parser.getDependency("buffer", e.buffer),
          i = this.parser.options.meshoptDecoder;
        if (!i || !i.supported)
          if (!(t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)) return null;
          else
            throw Error(
              "THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files",
            );
        return n.then(function (t) {
          let r = e.byteOffset || 0,
            n = e.byteLength || 0,
            s = e.count,
            a = e.byteStride,
            o = new Uint8Array(t, r, n);
          return i.decodeGltfBufferAsync
            ? i.decodeGltfBufferAsync(s, a, o, e.mode, e.filter).then(function (e) {
                return e.buffer;
              })
            : i.ready.then(function () {
                let t = new ArrayBuffer(s * a);
                return (i.decodeGltfBuffer(new Uint8Array(t), s, a, o, e.mode, e.filter), t);
              });
        });
      }
    }
  }
  class M {
    constructor(e) {
      ((this.name = c.EXT_MESH_GPU_INSTANCING), (this.parser = e));
    }
    createNodeMesh(e) {
      let t = this.parser.json,
        r = t.nodes[e];
      if (!r.extensions || !r.extensions[this.name] || void 0 === r.mesh) return null;
      for (let e of t.meshes[r.mesh].primitives)
        if (
          e.mode !== C.TRIANGLES &&
          e.mode !== C.TRIANGLE_STRIP &&
          e.mode !== C.TRIANGLE_FAN &&
          void 0 !== e.mode
        )
          return null;
      let i = r.extensions[this.name].attributes,
        s = [],
        a = {};
      for (let e in i)
        s.push(this.parser.getDependency("accessor", i[e]).then((t) => ((a[e] = t), a[e])));
      return s.length < 1
        ? null
        : (s.push(this.parser.createNodeMesh(e)),
          Promise.all(s).then((e) => {
            let t = e.pop(),
              r = t.isGroup ? t.children : [t],
              i = e[0].count,
              s = [];
            for (let e of r) {
              let t = new n.kn4(),
                r = new n.Pq0(),
                o = new n.PTz(),
                l = new n.Pq0(1, 1, 1),
                c = new n.ZLX(e.geometry, e.material, i);
              for (let e = 0; e < i; e++)
                (a.TRANSLATION && r.fromBufferAttribute(a.TRANSLATION, e),
                  a.ROTATION && o.fromBufferAttribute(a.ROTATION, e),
                  a.SCALE && l.fromBufferAttribute(a.SCALE, e),
                  c.setMatrixAt(e, t.compose(r, o, l)));
              for (let t in a)
                if ("_COLOR_0" === t) {
                  let e = a[t];
                  c.instanceColor = new n.uWO(e.array, e.itemSize, e.normalized);
                } else
                  "TRANSLATION" !== t &&
                    "ROTATION" !== t &&
                    "SCALE" !== t &&
                    e.geometry.setAttribute(t, a[t]);
              (n.B69.prototype.copy.call(c, e), this.parser.assignFinalMaterial(c), s.push(c));
            }
            return t.isGroup ? (t.clear(), t.add(...s), t) : s[0];
          }));
    }
  }
  let S = "glTF";
  class _ {
    constructor(e) {
      ((this.name = c.KHR_BINARY_GLTF), (this.content = null), (this.body = null));
      let t = new DataView(e, 0, 12),
        r = new TextDecoder();
      if (
        ((this.header = {
          magic: r.decode(new Uint8Array(e.slice(0, 4))),
          version: t.getUint32(4, !0),
          length: t.getUint32(8, !0),
        }),
        this.header.magic !== S)
      )
        throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
      if (this.header.version < 2) throw Error("THREE.GLTFLoader: Legacy binary file detected.");
      let n = this.header.length - 12,
        i = new DataView(e, 12),
        s = 0;
      for (; s < n; ) {
        let t = i.getUint32(s, !0);
        s += 4;
        let n = i.getUint32(s, !0);
        if (((s += 4), 0x4e4f534a === n)) {
          let n = new Uint8Array(e, 12 + s, t);
          this.content = r.decode(n);
        } else if (5130562 === n) {
          let r = 12 + s;
          this.body = e.slice(r, r + t);
        }
        s += t;
      }
      if (null === this.content) throw Error("THREE.GLTFLoader: JSON content not found.");
    }
  }
  class R {
    constructor(e, t) {
      if (!t) throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
      ((this.name = c.KHR_DRACO_MESH_COMPRESSION),
        (this.json = e),
        (this.dracoLoader = t),
        this.dracoLoader.preload());
    }
    decodePrimitive(e, t) {
      let r = this.json,
        i = this.dracoLoader,
        s = e.extensions[this.name].bufferView,
        a = e.extensions[this.name].attributes,
        o = {},
        l = {},
        c = {};
      for (let e in a) o[j[e] || e.toLowerCase()] = a[e];
      for (let t in e.attributes) {
        let n = j[t] || t.toLowerCase();
        if (void 0 !== a[t]) {
          let i = r.accessors[e.attributes[t]],
            s = D[i.componentType];
          ((c[n] = s.name), (l[n] = !0 === i.normalized));
        }
      }
      return t.getDependency("bufferView", s).then(function (e) {
        return new Promise(function (t, r) {
          i.decodeDracoFile(
            e,
            function (e) {
              for (let t in e.attributes) {
                let r = e.attributes[t],
                  n = l[t];
                void 0 !== n && (r.normalized = n);
              }
              t(e);
            },
            o,
            c,
            n.Zr2,
            r,
          );
        });
      });
    }
  }
  class k {
    constructor() {
      this.name = c.KHR_TEXTURE_TRANSFORM;
    }
    extendTexture(e, t) {
      return (
        ((void 0 === t.texCoord || t.texCoord === e.channel) &&
          void 0 === t.offset &&
          void 0 === t.rotation &&
          void 0 === t.scale) ||
          ((e = e.clone()),
          void 0 !== t.texCoord && (e.channel = t.texCoord),
          void 0 !== t.offset && e.offset.fromArray(t.offset),
          void 0 !== t.rotation && (e.rotation = t.rotation),
          void 0 !== t.scale && e.repeat.fromArray(t.scale),
          (e.needsUpdate = !0)),
        e
      );
    }
  }
  class N {
    constructor() {
      this.name = c.KHR_MESH_QUANTIZATION;
    }
  }
  class L extends n.lGw {
    constructor(e, t, r, n) {
      super(e, t, r, n);
    }
    copySampleValue_(e) {
      let t = this.resultBuffer,
        r = this.sampleValues,
        n = this.valueSize,
        i = e * n * 3 + n;
      for (let e = 0; e !== n; e++) t[e] = r[i + e];
      return t;
    }
    interpolate_(e, t, r, n) {
      let i = this.resultBuffer,
        s = this.sampleValues,
        a = this.valueSize,
        o = 2 * a,
        l = 3 * a,
        c = n - t,
        h = (r - t) / c,
        u = h * h,
        p = u * h,
        d = e * l,
        m = d - l,
        f = -2 * p + 3 * u,
        g = p - u,
        y = 1 - f,
        v = g - u + h;
      for (let e = 0; e !== a; e++) {
        let t = s[m + e + a],
          r = s[m + e + o] * c,
          n = s[d + e + a],
          l = s[d + e] * c;
        i[e] = y * t + v * r + f * n + g * l;
      }
      return i;
    }
  }
  let O = new n.PTz();
  class F extends L {
    interpolate_(e, t, r, n) {
      let i = super.interpolate_(e, t, r, n);
      return (O.fromArray(i).normalize().toArray(i), i);
    }
  }
  let C = {
      POINTS: 0,
      LINES: 1,
      LINE_LOOP: 2,
      LINE_STRIP: 3,
      TRIANGLES: 4,
      TRIANGLE_STRIP: 5,
      TRIANGLE_FAN: 6,
    },
    D = {
      5120: Int8Array,
      5121: Uint8Array,
      5122: Int16Array,
      5123: Uint16Array,
      5125: Uint32Array,
      5126: Float32Array,
    },
    H = { 9728: n.hxR, 9729: n.k6q, 9984: n.pHI, 9985: n.kRr, 9986: n.Cfg, 9987: n.$_I },
    z = { 33071: n.ghU, 33648: n.kTW, 10497: n.GJx },
    U = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 },
    j = {
      POSITION: "position",
      NORMAL: "normal",
      TANGENT: "tangent",
      TEXCOORD_0: "uv",
      TEXCOORD_1: "uv1",
      TEXCOORD_2: "uv2",
      TEXCOORD_3: "uv3",
      COLOR_0: "color",
      WEIGHTS_0: "skinWeight",
      JOINTS_0: "skinIndex",
    },
    B = {
      scale: "scale",
      translation: "position",
      rotation: "quaternion",
      weights: "morphTargetInfluences",
    },
    X = { CUBICSPLINE: void 0, LINEAR: n.PJ3, STEP: n.ljd };
  function G(e, t, r) {
    for (let n in r.extensions)
      void 0 === e[n] &&
        ((t.userData.gltfExtensions = t.userData.gltfExtensions || {}),
        (t.userData.gltfExtensions[n] = r.extensions[n]));
  }
  function q(e, t) {
    void 0 !== t.extras &&
      ("object" == typeof t.extras
        ? Object.assign(e.userData, t.extras)
        : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
  }
  function V(e) {
    let t = "",
      r = Object.keys(e).sort();
    for (let n = 0, i = r.length; n < i; n++) t += r[n] + ":" + e[r[n]] + ";";
    return t;
  }
  function Y(e) {
    switch (e) {
      case Int8Array:
        return 1 / 127;
      case Uint8Array:
        return 1 / 255;
      case Int16Array:
        return 1 / 32767;
      case Uint16Array:
        return 1 / 65535;
      default:
        throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
    }
  }
  let K = new n.kn4();
  class Z {
    constructor(e = {}, t = {}) {
      ((this.json = e),
        (this.extensions = {}),
        (this.plugins = {}),
        (this.options = t),
        (this.cache = new o()),
        (this.associations = new Map()),
        (this.primitiveCache = {}),
        (this.nodeCache = {}),
        (this.meshCache = { refs: {}, uses: {} }),
        (this.cameraCache = { refs: {}, uses: {} }),
        (this.lightCache = { refs: {}, uses: {} }),
        (this.sourceCache = {}),
        (this.textureCache = {}),
        (this.nodeNamesUsed = {}));
      let r = !1,
        i = -1,
        s = !1,
        a = -1;
      if ("u" > typeof navigator && void 0 !== navigator.userAgent) {
        let e = navigator.userAgent;
        r = !0 === /^((?!chrome|android).)*safari/i.test(e);
        let t = e.match(/Version\/(\d+)/);
        ((i = r && t ? parseInt(t[1], 10) : -1),
          (a = (s = e.indexOf("Firefox") > -1) ? e.match(/Firefox\/([0-9]+)\./)[1] : -1));
      }
      ("u" < typeof createImageBitmap || (r && i < 17) || (s && a < 98)
        ? (this.textureLoader = new n.Tap(this.options.manager))
        : (this.textureLoader = new n.Kzg(this.options.manager)),
        this.textureLoader.setCrossOrigin(this.options.crossOrigin),
        this.textureLoader.setRequestHeader(this.options.requestHeader),
        (this.fileLoader = new n.Y9S(this.options.manager)),
        this.fileLoader.setResponseType("arraybuffer"),
        "use-credentials" === this.options.crossOrigin && this.fileLoader.setWithCredentials(!0));
    }
    setExtensions(e) {
      this.extensions = e;
    }
    setPlugins(e) {
      this.plugins = e;
    }
    parse(e, t) {
      let r = this,
        n = this.json,
        i = this.extensions;
      (this.cache.removeAll(),
        (this.nodeCache = {}),
        this._invokeAll(function (e) {
          return e._markDefs && e._markDefs();
        }),
        Promise.all(
          this._invokeAll(function (e) {
            return e.beforeRoot && e.beforeRoot();
          }),
        )
          .then(function () {
            return Promise.all([
              r.getDependencies("scene"),
              r.getDependencies("animation"),
              r.getDependencies("camera"),
            ]);
          })
          .then(function (t) {
            let s = {
              scene: t[0][n.scene || 0],
              scenes: t[0],
              animations: t[1],
              cameras: t[2],
              asset: n.asset,
              parser: r,
              userData: {},
            };
            return (
              G(i, s, n),
              q(s, n),
              Promise.all(
                r._invokeAll(function (e) {
                  return e.afterRoot && e.afterRoot(s);
                }),
              ).then(function () {
                for (let e of s.scenes) e.updateMatrixWorld();
                e(s);
              })
            );
          })
          .catch(t));
    }
    _markDefs() {
      let e = this.json.nodes || [],
        t = this.json.skins || [],
        r = this.json.meshes || [];
      for (let r = 0, n = t.length; r < n; r++) {
        let n = t[r].joints;
        for (let t = 0, r = n.length; t < r; t++) e[n[t]].isBone = !0;
      }
      for (let t = 0, n = e.length; t < n; t++) {
        let n = e[t];
        (void 0 !== n.mesh &&
          (this._addNodeRef(this.meshCache, n.mesh),
          void 0 !== n.skin && (r[n.mesh].isSkinnedMesh = !0)),
          void 0 !== n.camera && this._addNodeRef(this.cameraCache, n.camera));
      }
    }
    _addNodeRef(e, t) {
      void 0 !== t && (void 0 === e.refs[t] && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
    }
    _getNodeRef(e, t, r) {
      if (e.refs[t] <= 1) return r;
      let n = r.clone(),
        i = (e, t) => {
          let r = this.associations.get(e);
          for (let [n, s] of (null != r && this.associations.set(t, r), e.children.entries()))
            i(s, t.children[n]);
        };
      return (i(r, n), (n.name += "_instance_" + e.uses[t]++), n);
    }
    _invokeOne(e) {
      let t = Object.values(this.plugins);
      t.push(this);
      for (let r = 0; r < t.length; r++) {
        let n = e(t[r]);
        if (n) return n;
      }
      return null;
    }
    _invokeAll(e) {
      let t = Object.values(this.plugins);
      t.unshift(this);
      let r = [];
      for (let n = 0; n < t.length; n++) {
        let i = e(t[n]);
        i && r.push(i);
      }
      return r;
    }
    getDependency(e, t) {
      let r = e + ":" + t,
        n = this.cache.get(r);
      if (!n) {
        switch (e) {
          case "scene":
            n = this.loadScene(t);
            break;
          case "node":
            n = this._invokeOne(function (e) {
              return e.loadNode && e.loadNode(t);
            });
            break;
          case "mesh":
            n = this._invokeOne(function (e) {
              return e.loadMesh && e.loadMesh(t);
            });
            break;
          case "accessor":
            n = this.loadAccessor(t);
            break;
          case "bufferView":
            n = this._invokeOne(function (e) {
              return e.loadBufferView && e.loadBufferView(t);
            });
            break;
          case "buffer":
            n = this.loadBuffer(t);
            break;
          case "material":
            n = this._invokeOne(function (e) {
              return e.loadMaterial && e.loadMaterial(t);
            });
            break;
          case "texture":
            n = this._invokeOne(function (e) {
              return e.loadTexture && e.loadTexture(t);
            });
            break;
          case "skin":
            n = this.loadSkin(t);
            break;
          case "animation":
            n = this._invokeOne(function (e) {
              return e.loadAnimation && e.loadAnimation(t);
            });
            break;
          case "camera":
            n = this.loadCamera(t);
            break;
          default:
            if (
              !(n = this._invokeOne(function (r) {
                return r != this && r.getDependency && r.getDependency(e, t);
              }))
            )
              throw Error("Unknown type: " + e);
        }
        this.cache.add(r, n);
      }
      return n;
    }
    getDependencies(e) {
      let t = this.cache.get(e);
      if (!t) {
        let r = this;
        ((t = Promise.all(
          (this.json[e + ("mesh" === e ? "es" : "s")] || []).map(function (t, n) {
            return r.getDependency(e, n);
          }),
        )),
          this.cache.add(e, t));
      }
      return t;
    }
    loadBuffer(e) {
      let t = this.json.buffers[e],
        r = this.fileLoader;
      if (t.type && "arraybuffer" !== t.type)
        throw Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
      if (void 0 === t.uri && 0 === e)
        return Promise.resolve(this.extensions[c.KHR_BINARY_GLTF].body);
      let i = this.options;
      return new Promise(function (e, s) {
        r.load(n.r6x.resolveURL(t.uri, i.path), e, void 0, function () {
          s(Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'));
        });
      });
    }
    loadBufferView(e) {
      let t = this.json.bufferViews[e];
      return this.getDependency("buffer", t.buffer).then(function (e) {
        let r = t.byteLength || 0,
          n = t.byteOffset || 0;
        return e.slice(n, n + r);
      });
    }
    loadAccessor(e) {
      let t = this,
        r = this.json,
        i = this.json.accessors[e];
      if (void 0 === i.bufferView && void 0 === i.sparse) {
        let e = U[i.type],
          t = D[i.componentType],
          r = !0 === i.normalized,
          s = new t(i.count * e);
        return Promise.resolve(new n.THS(s, e, r));
      }
      let s = [];
      return (
        void 0 !== i.bufferView
          ? s.push(this.getDependency("bufferView", i.bufferView))
          : s.push(null),
        void 0 !== i.sparse &&
          (s.push(this.getDependency("bufferView", i.sparse.indices.bufferView)),
          s.push(this.getDependency("bufferView", i.sparse.values.bufferView))),
        Promise.all(s).then(function (e) {
          let s,
            a,
            o = e[0],
            l = U[i.type],
            c = D[i.componentType],
            h = c.BYTES_PER_ELEMENT,
            u = h * l,
            p = i.byteOffset || 0,
            d = void 0 !== i.bufferView ? r.bufferViews[i.bufferView].byteStride : void 0,
            m = !0 === i.normalized;
          if (d && d !== u) {
            let e = Math.floor(p / d),
              r =
                "InterleavedBuffer:" +
                i.bufferView +
                ":" +
                i.componentType +
                ":" +
                e +
                ":" +
                i.count,
              u = t.cache.get(r);
            (u ||
              ((s = new c(o, e * d, (i.count * d) / h)),
              (u = new n.eB$(s, d / h)),
              t.cache.add(r, u)),
              (a = new n.eHs(u, l, (p % d) / h, m)));
          } else
            ((s = null === o ? new c(i.count * l) : new c(o, p, i.count * l)),
              (a = new n.THS(s, l, m)));
          if (void 0 !== i.sparse) {
            let t = U.SCALAR,
              r = D[i.sparse.indices.componentType],
              s = i.sparse.indices.byteOffset || 0,
              h = i.sparse.values.byteOffset || 0,
              u = new r(e[1], s, i.sparse.count * t),
              p = new c(e[2], h, i.sparse.count * l);
            (null !== o && (a = new n.THS(a.array.slice(), a.itemSize, a.normalized)),
              (a.normalized = !1));
            for (let e = 0, t = u.length; e < t; e++) {
              let t = u[e];
              if (
                (a.setX(t, p[e * l]),
                l >= 2 && a.setY(t, p[e * l + 1]),
                l >= 3 && a.setZ(t, p[e * l + 2]),
                l >= 4 && a.setW(t, p[e * l + 3]),
                l >= 5)
              )
                throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
            }
            a.normalized = m;
          }
          return a;
        })
      );
    }
    loadTexture(e) {
      let t = this.json,
        r = this.options,
        n = t.textures[e].source,
        i = t.images[n],
        s = this.textureLoader;
      if (i.uri) {
        let e = r.manager.getHandler(i.uri);
        null !== e && (s = e);
      }
      return this.loadTextureImage(e, n, s);
    }
    loadTextureImage(e, t, r) {
      let i = this,
        s = this.json,
        a = s.textures[e],
        o = s.images[t],
        l = (o.uri || o.bufferView) + ":" + a.sampler;
      if (this.textureCache[l]) return this.textureCache[l];
      let c = this.loadImageSource(t, r)
        .then(function (t) {
          ((t.flipY = !1),
            (t.name = a.name || o.name || ""),
            "" === t.name &&
              "string" == typeof o.uri &&
              !1 === o.uri.startsWith("data:image/") &&
              (t.name = o.uri));
          let r = (s.samplers || {})[a.sampler] || {};
          return (
            (t.magFilter = H[r.magFilter] || n.k6q),
            (t.minFilter = H[r.minFilter] || n.$_I),
            (t.wrapS = z[r.wrapS] || n.GJx),
            (t.wrapT = z[r.wrapT] || n.GJx),
            (t.generateMipmaps =
              !t.isCompressedTexture && t.minFilter !== n.hxR && t.minFilter !== n.k6q),
            i.associations.set(t, { textures: e }),
            t
          );
        })
        .catch(function () {
          return null;
        });
      return ((this.textureCache[l] = c), c);
    }
    loadImageSource(e, t) {
      let r = this.json,
        i = this.options;
      if (void 0 !== this.sourceCache[e]) return this.sourceCache[e].then((e) => e.clone());
      let s = r.images[e],
        a = self.URL || self.webkitURL,
        o = s.uri || "",
        l = !1;
      if (void 0 !== s.bufferView)
        o = this.getDependency("bufferView", s.bufferView).then(function (e) {
          l = !0;
          let t = new Blob([e], { type: s.mimeType });
          return (o = a.createObjectURL(t));
        });
      else if (void 0 === s.uri)
        throw Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
      let c = Promise.resolve(o)
        .then(function (e) {
          return new Promise(function (r, s) {
            let a = r;
            (!0 === t.isImageBitmapLoader &&
              (a = function (e) {
                let t = new n.gPd(e);
                ((t.needsUpdate = !0), r(t));
              }),
              t.load(n.r6x.resolveURL(e, i.path), a, void 0, s));
          });
        })
        .then(function (e) {
          var t;
          return (
            !0 === l && a.revokeObjectURL(o),
            q(e, s),
            (e.userData.mimeType =
              s.mimeType ||
              ((t = s.uri).search(/\.jpe?g($|\?)/i) > 0 || 0 === t.search(/^data\:image\/jpeg/)
                ? "image/jpeg"
                : t.search(/\.webp($|\?)/i) > 0 || 0 === t.search(/^data\:image\/webp/)
                  ? "image/webp"
                  : t.search(/\.ktx2($|\?)/i) > 0 || 0 === t.search(/^data\:image\/ktx2/)
                    ? "image/ktx2"
                    : "image/png")),
            e
          );
        })
        .catch(function (e) {
          throw (console.error("THREE.GLTFLoader: Couldn't load texture", o), e);
        });
      return ((this.sourceCache[e] = c), c);
    }
    assignTexture(e, t, r, n) {
      let i = this;
      return this.getDependency("texture", r.index).then(function (s) {
        if (!s) return null;
        if (
          (void 0 !== r.texCoord && r.texCoord > 0 && ((s = s.clone()).channel = r.texCoord),
          i.extensions[c.KHR_TEXTURE_TRANSFORM])
        ) {
          let e = void 0 !== r.extensions ? r.extensions[c.KHR_TEXTURE_TRANSFORM] : void 0;
          if (e) {
            let t = i.associations.get(s);
            ((s = i.extensions[c.KHR_TEXTURE_TRANSFORM].extendTexture(s, e)),
              i.associations.set(s, t));
          }
        }
        return (void 0 !== n && (s.colorSpace = n), (e[t] = s), s);
      });
    }
    assignFinalMaterial(e) {
      let t = e.geometry,
        r = e.material,
        i = void 0 === t.attributes.tangent,
        s = void 0 !== t.attributes.color,
        a = void 0 === t.attributes.normal;
      if (e.isPoints) {
        let e = "PointsMaterial:" + r.uuid,
          t = this.cache.get(e);
        (t ||
          ((t = new n.BH$()),
          n.imn.prototype.copy.call(t, r),
          t.color.copy(r.color),
          (t.map = r.map),
          (t.sizeAttenuation = !1),
          this.cache.add(e, t)),
          (r = t));
      } else if (e.isLine) {
        let e = "LineBasicMaterial:" + r.uuid,
          t = this.cache.get(e);
        (t ||
          ((t = new n.mrM()),
          n.imn.prototype.copy.call(t, r),
          t.color.copy(r.color),
          (t.map = r.map),
          this.cache.add(e, t)),
          (r = t));
      }
      if (i || s || a) {
        let e = "ClonedMaterial:" + r.uuid + ":";
        (i && (e += "derivative-tangents:"),
          s && (e += "vertex-colors:"),
          a && (e += "flat-shading:"));
        let t = this.cache.get(e);
        (t ||
          ((t = r.clone()),
          s && (t.vertexColors = !0),
          a && (t.flatShading = !0),
          i &&
            (t.normalScale && (t.normalScale.y *= -1),
            t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)),
          this.cache.add(e, t),
          this.associations.set(t, this.associations.get(r))),
          (r = t));
      }
      e.material = r;
    }
    getMaterialType() {
      return n._4j;
    }
    loadMaterial(e) {
      let t,
        r = this,
        i = this.json,
        s = this.extensions,
        a = i.materials[e],
        o = {},
        l = a.extensions || {},
        h = [];
      if (l[c.KHR_MATERIALS_UNLIT]) {
        let e = s[c.KHR_MATERIALS_UNLIT];
        ((t = e.getMaterialType()), h.push(e.extendParams(o, a, r)));
      } else {
        let i = a.pbrMetallicRoughness || {};
        if (((o.color = new n.Q1f(1, 1, 1)), (o.opacity = 1), Array.isArray(i.baseColorFactor))) {
          let e = i.baseColorFactor;
          (o.color.setRGB(e[0], e[1], e[2], n.Zr2), (o.opacity = e[3]));
        }
        (void 0 !== i.baseColorTexture &&
          h.push(r.assignTexture(o, "map", i.baseColorTexture, n.er$)),
          (o.metalness = void 0 !== i.metallicFactor ? i.metallicFactor : 1),
          (o.roughness = void 0 !== i.roughnessFactor ? i.roughnessFactor : 1),
          void 0 !== i.metallicRoughnessTexture &&
            (h.push(r.assignTexture(o, "metalnessMap", i.metallicRoughnessTexture)),
            h.push(r.assignTexture(o, "roughnessMap", i.metallicRoughnessTexture))),
          (t = this._invokeOne(function (t) {
            return t.getMaterialType && t.getMaterialType(e);
          })),
          h.push(
            Promise.all(
              this._invokeAll(function (t) {
                return t.extendMaterialParams && t.extendMaterialParams(e, o);
              }),
            ),
          ));
      }
      !0 === a.doubleSided && (o.side = n.$EB);
      let u = a.alphaMode || "OPAQUE";
      if (
        ("BLEND" === u
          ? ((o.transparent = !0), (o.depthWrite = !1))
          : ((o.transparent = !1),
            "MASK" === u && (o.alphaTest = void 0 !== a.alphaCutoff ? a.alphaCutoff : 0.5)),
        void 0 !== a.normalTexture &&
          t !== n.V9B &&
          (h.push(r.assignTexture(o, "normalMap", a.normalTexture)),
          (o.normalScale = new n.I9Y(1, 1)),
          void 0 !== a.normalTexture.scale))
      ) {
        let e = a.normalTexture.scale;
        o.normalScale.set(e, e);
      }
      if (
        (void 0 !== a.occlusionTexture &&
          t !== n.V9B &&
          (h.push(r.assignTexture(o, "aoMap", a.occlusionTexture)),
          void 0 !== a.occlusionTexture.strength &&
            (o.aoMapIntensity = a.occlusionTexture.strength)),
        void 0 !== a.emissiveFactor && t !== n.V9B)
      ) {
        let e = a.emissiveFactor;
        o.emissive = new n.Q1f().setRGB(e[0], e[1], e[2], n.Zr2);
      }
      return (
        void 0 !== a.emissiveTexture &&
          t !== n.V9B &&
          h.push(r.assignTexture(o, "emissiveMap", a.emissiveTexture, n.er$)),
        Promise.all(h).then(function () {
          let n = new t(o);
          return (
            a.name && (n.name = a.name),
            q(n, a),
            r.associations.set(n, { materials: e }),
            a.extensions && G(s, n, a),
            n
          );
        })
      );
    }
    createUniqueName(e) {
      let t = n.Nwf.sanitizeNodeName(e || "");
      return t in this.nodeNamesUsed
        ? t + "_" + ++this.nodeNamesUsed[t]
        : ((this.nodeNamesUsed[t] = 0), t);
    }
    loadGeometries(e) {
      let t = this,
        r = this.extensions,
        i = this.primitiveCache,
        s = [];
      for (let a = 0, o = e.length; a < o; a++) {
        let o = e[a],
          l = (function (e) {
            let t,
              r = e.extensions && e.extensions[c.KHR_DRACO_MESH_COMPRESSION];
            if (
              ((t = r
                ? "draco:" + r.bufferView + ":" + r.indices + ":" + V(r.attributes)
                : e.indices + ":" + V(e.attributes) + ":" + e.mode),
              void 0 !== e.targets)
            )
              for (let r = 0, n = e.targets.length; r < n; r++) t += ":" + V(e.targets[r]);
            return t;
          })(o),
          h = i[l];
        if (h) s.push(h.promise);
        else {
          let e;
          ((e =
            o.extensions && o.extensions[c.KHR_DRACO_MESH_COMPRESSION]
              ? (function (e) {
                  return r[c.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function (r) {
                    return W(r, e, t);
                  });
                })(o)
              : W(new n.LoY(), o, t)),
            (i[l] = { primitive: o, promise: e }),
            s.push(e));
        }
      }
      return Promise.all(s);
    }
    loadMesh(e) {
      let t = this,
        r = this.json,
        s = this.extensions,
        a = r.meshes[e],
        o = a.primitives,
        l = [];
      for (let e = 0, t = o.length; e < t; e++) {
        var c;
        let t =
          void 0 === o[e].material
            ? (void 0 === (c = this.cache).DefaultMaterial &&
                (c.DefaultMaterial = new n._4j({
                  color: 0xffffff,
                  emissive: 0,
                  metalness: 1,
                  roughness: 1,
                  transparent: !1,
                  depthTest: !0,
                  side: n.hB5,
                })),
              c.DefaultMaterial)
            : this.getDependency("material", o[e].material);
        l.push(t);
      }
      return (
        l.push(t.loadGeometries(o)),
        Promise.all(l).then(function (r) {
          let l = r.slice(0, r.length - 1),
            c = r[r.length - 1],
            h = [];
          for (let r = 0, u = c.length; r < u; r++) {
            let u,
              p = c[r],
              d = o[r],
              m = l[r];
            if (
              d.mode === C.TRIANGLES ||
              d.mode === C.TRIANGLE_STRIP ||
              d.mode === C.TRIANGLE_FAN ||
              void 0 === d.mode
            )
              (!0 ===
                (u = !0 === a.isSkinnedMesh ? new n.I46(p, m) : new n.eaF(p, m)).isSkinnedMesh &&
                u.normalizeSkinWeights(),
                d.mode === C.TRIANGLE_STRIP
                  ? (u.geometry = i(u.geometry, n.O49))
                  : d.mode === C.TRIANGLE_FAN && (u.geometry = i(u.geometry, n.rYR)));
            else if (d.mode === C.LINES) u = new n.DXC(p, m);
            else if (d.mode === C.LINE_STRIP) u = new n.N1A(p, m);
            else if (d.mode === C.LINE_LOOP) u = new n.FCc(p, m);
            else if (d.mode === C.POINTS) u = new n.ONl(p, m);
            else throw Error("THREE.GLTFLoader: Primitive mode unsupported: " + d.mode);
            (Object.keys(u.geometry.morphAttributes).length > 0 &&
              (function (e, t) {
                if ((e.updateMorphTargets(), void 0 !== t.weights))
                  for (let r = 0, n = t.weights.length; r < n; r++)
                    e.morphTargetInfluences[r] = t.weights[r];
                if (t.extras && Array.isArray(t.extras.targetNames)) {
                  let r = t.extras.targetNames;
                  if (e.morphTargetInfluences.length === r.length) {
                    e.morphTargetDictionary = {};
                    for (let t = 0, n = r.length; t < n; t++) e.morphTargetDictionary[r[t]] = t;
                  } else
                    console.warn(
                      "THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.",
                    );
                }
              })(u, a),
              (u.name = t.createUniqueName(a.name || "mesh_" + e)),
              q(u, a),
              d.extensions && G(s, u, d),
              t.assignFinalMaterial(u),
              h.push(u));
          }
          for (let r = 0, n = h.length; r < n; r++)
            t.associations.set(h[r], { meshes: e, primitives: r });
          if (1 === h.length) return (a.extensions && G(s, h[0], a), h[0]);
          let u = new n.YJl();
          (a.extensions && G(s, u, a), t.associations.set(u, { meshes: e }));
          for (let e = 0, t = h.length; e < t; e++) u.add(h[e]);
          return u;
        })
      );
    }
    loadCamera(e) {
      let t,
        r = this.json.cameras[e],
        i = r[r.type];
      return i
        ? ("perspective" === r.type
            ? (t = new n.ubm(
                n.cj9.radToDeg(i.yfov),
                i.aspectRatio || 1,
                i.znear || 1,
                i.zfar || 2e6,
              ))
            : "orthographic" === r.type &&
              (t = new n.qUd(-i.xmag, i.xmag, i.ymag, -i.ymag, i.znear, i.zfar)),
          r.name && (t.name = this.createUniqueName(r.name)),
          q(t, r),
          Promise.resolve(t))
        : void console.warn("THREE.GLTFLoader: Missing camera parameters.");
    }
    loadSkin(e) {
      let t = this.json.skins[e],
        r = [];
      for (let e = 0, n = t.joints.length; e < n; e++) r.push(this._loadNodeShallow(t.joints[e]));
      return (
        void 0 !== t.inverseBindMatrices
          ? r.push(this.getDependency("accessor", t.inverseBindMatrices))
          : r.push(null),
        Promise.all(r).then(function (e) {
          let r = e.pop(),
            i = [],
            s = [];
          for (let a = 0, o = e.length; a < o; a++) {
            let o = e[a];
            if (o) {
              i.push(o);
              let e = new n.kn4();
              (null !== r && e.fromArray(r.array, 16 * a), s.push(e));
            } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', t.joints[a]);
          }
          return new n.EAD(i, s);
        })
      );
    }
    loadAnimation(e) {
      let t = this.json,
        r = this,
        i = t.animations[e],
        s = i.name ? i.name : "animation_" + e,
        a = [],
        o = [],
        l = [],
        c = [],
        h = [];
      for (let e = 0, t = i.channels.length; e < t; e++) {
        let t = i.channels[e],
          r = i.samplers[t.sampler],
          n = t.target,
          s = n.node,
          u = void 0 !== i.parameters ? i.parameters[r.input] : r.input,
          p = void 0 !== i.parameters ? i.parameters[r.output] : r.output;
        void 0 !== n.node &&
          (a.push(this.getDependency("node", s)),
          o.push(this.getDependency("accessor", u)),
          l.push(this.getDependency("accessor", p)),
          c.push(r),
          h.push(n));
      }
      return Promise.all([
        Promise.all(a),
        Promise.all(o),
        Promise.all(l),
        Promise.all(c),
        Promise.all(h),
      ]).then(function (e) {
        let t = e[0],
          a = e[1],
          o = e[2],
          l = e[3],
          c = e[4],
          h = [];
        for (let e = 0, n = t.length; e < n; e++) {
          let n = t[e],
            i = a[e],
            s = o[e],
            u = l[e],
            p = c[e];
          if (void 0 === n) continue;
          n.updateMatrix && n.updateMatrix();
          let d = r._createAnimationTracks(n, i, s, u, p);
          if (d) for (let e = 0; e < d.length; e++) h.push(d[e]);
        }
        let u = new n.tz3(s, void 0, h);
        return (q(u, i), u);
      });
    }
    createNodeMesh(e) {
      let t = this.json,
        r = this,
        n = t.nodes[e];
      return void 0 === n.mesh
        ? null
        : r.getDependency("mesh", n.mesh).then(function (e) {
            let t = r._getNodeRef(r.meshCache, n.mesh, e);
            return (
              void 0 !== n.weights &&
                t.traverse(function (e) {
                  if (e.isMesh)
                    for (let t = 0, r = n.weights.length; t < r; t++)
                      e.morphTargetInfluences[t] = n.weights[t];
                }),
              t
            );
          });
    }
    loadNode(e) {
      let t = this.json.nodes[e],
        r = this._loadNodeShallow(e),
        i = [],
        s = t.children || [];
      for (let e = 0, t = s.length; e < t; e++) i.push(this.getDependency("node", s[e]));
      let a = void 0 === t.skin ? Promise.resolve(null) : this.getDependency("skin", t.skin);
      return Promise.all([r, Promise.all(i), a]).then(function (e) {
        let t = e[0],
          r = e[1],
          i = e[2];
        null !== i &&
          t.traverse(function (e) {
            e.isSkinnedMesh && e.bind(i, K);
          });
        for (let e = 0, n = r.length; e < n; e++) t.add(r[e]);
        if (void 0 !== t.userData.pivot && r.length > 0) {
          let e = t.userData.pivot,
            i = r[0];
          ((t.pivot = new n.Pq0().fromArray(e)),
            (t.position.x -= e[0]),
            (t.position.y -= e[1]),
            (t.position.z -= e[2]),
            i.position.set(0, 0, 0),
            delete t.userData.pivot);
        }
        return t;
      });
    }
    _loadNodeShallow(e) {
      let t = this.json,
        r = this.extensions,
        i = this;
      if (void 0 !== this.nodeCache[e]) return this.nodeCache[e];
      let s = t.nodes[e],
        a = s.name ? i.createUniqueName(s.name) : "",
        o = [],
        l = i._invokeOne(function (t) {
          return t.createNodeMesh && t.createNodeMesh(e);
        });
      return (
        l && o.push(l),
        void 0 !== s.camera &&
          o.push(
            i.getDependency("camera", s.camera).then(function (e) {
              return i._getNodeRef(i.cameraCache, s.camera, e);
            }),
          ),
        i
          ._invokeAll(function (t) {
            return t.createNodeAttachment && t.createNodeAttachment(e);
          })
          .forEach(function (e) {
            o.push(e);
          }),
        (this.nodeCache[e] = Promise.all(o).then(function (t) {
          let o;
          if (
            (o =
              !0 === s.isBone
                ? new n.$Kf()
                : t.length > 1
                  ? new n.YJl()
                  : 1 === t.length
                    ? t[0]
                    : new n.B69()) !== t[0]
          )
            for (let e = 0, r = t.length; e < r; e++) o.add(t[e]);
          if (
            (s.name && ((o.userData.name = s.name), (o.name = a)),
            q(o, s),
            s.extensions && G(r, o, s),
            void 0 !== s.matrix)
          ) {
            let e = new n.kn4();
            (e.fromArray(s.matrix), o.applyMatrix4(e));
          } else
            (void 0 !== s.translation && o.position.fromArray(s.translation),
              void 0 !== s.rotation && o.quaternion.fromArray(s.rotation),
              void 0 !== s.scale && o.scale.fromArray(s.scale));
          if (i.associations.has(o)) {
            if (void 0 !== s.mesh && i.meshCache.refs[s.mesh] > 1) {
              let e = i.associations.get(o);
              i.associations.set(o, { ...e });
            }
          } else i.associations.set(o, {});
          return ((i.associations.get(o).nodes = e), o);
        })),
        this.nodeCache[e]
      );
    }
    loadScene(e) {
      let t = this.extensions,
        r = this.json.scenes[e],
        i = this,
        a = new n.YJl();
      (r.name && (a.name = i.createUniqueName(r.name)), q(a, r), r.extensions && G(t, a, r));
      let o = r.nodes || [],
        l = [];
      for (let e = 0, t = o.length; e < t; e++) l.push(i.getDependency("node", o[e]));
      return Promise.all(l).then(function (e) {
        for (let t = 0, r = e.length; t < r; t++) {
          let r = e[t];
          null !== r.parent ? a.add((0, s.o8)(r)) : a.add(r);
        }
        return (
          (i.associations = ((e) => {
            let t = new Map();
            for (let [e, r] of i.associations)
              (e instanceof n.imn || e instanceof n.gPd) && t.set(e, r);
            return (
              e.traverse((e) => {
                let r = i.associations.get(e);
                null != r && t.set(e, r);
              }),
              t
            );
          })(a)),
          a
        );
      });
    }
    _createAnimationTracks(e, t, r, i, s) {
      let a,
        o = [],
        l = e.name ? e.name : e.uuid,
        c = [];
      function h(e) {
        e.morphTargetInfluences && c.push(e.name ? e.name : e.uuid);
      }
      switch (
        (B[s.path] === B.weights ? (h(e), e.isGroup && e.children.forEach(h)) : c.push(l),
        B[s.path])
      ) {
        case B.weights:
          a = n.Hit;
          break;
        case B.rotation:
          a = n.MBL;
          break;
        case B.translation:
        case B.scale:
          a = n.RiT;
          break;
        default:
          a = 1 === r.itemSize ? n.Hit : n.RiT;
      }
      let u = void 0 !== i.interpolation ? X[i.interpolation] : n.PJ3,
        p = this._getArrayFromAccessor(r);
      for (let e = 0, r = c.length; e < r; e++) {
        let r = new a(c[e] + "." + B[s.path], t.array, p, u);
        ("CUBICSPLINE" === i.interpolation && this._createCubicSplineTrackInterpolant(r),
          o.push(r));
      }
      return o;
    }
    _getArrayFromAccessor(e) {
      let t = e.array;
      if (e.normalized) {
        let e = Y(t.constructor),
          r = new Float32Array(t.length);
        for (let n = 0, i = t.length; n < i; n++) r[n] = t[n] * e;
        t = r;
      }
      return t;
    }
    _createCubicSplineTrackInterpolant(e) {
      ((e.createInterpolant = function (e) {
        return new (this instanceof n.MBL ? F : L)(
          this.times,
          this.values,
          this.getValueSize() / 3,
          e,
        );
      }),
        (e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0));
    }
  }
  function W(e, t, r) {
    let i = t.attributes,
      s = [];
    for (let t in i) {
      let n = j[t] || t.toLowerCase();
      n in e.attributes ||
        s.push(
          (function (t, n) {
            return r.getDependency("accessor", t).then(function (t) {
              e.setAttribute(n, t);
            });
          })(i[t], n),
        );
    }
    if (void 0 !== t.indices && !e.index) {
      let n = r.getDependency("accessor", t.indices).then(function (t) {
        e.setIndex(t);
      });
      s.push(n);
    }
    return (
      n.ppV.workingColorSpace !== n.Zr2 &&
        "COLOR_0" in i &&
        console.warn(
          `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${n.ppV.workingColorSpace}" not supported.`,
        ),
      q(e, t),
      !(function (e, t, r) {
        let i = t.attributes,
          s = new n.NRn();
        if (void 0 === i.POSITION) return;
        {
          let e = r.json.accessors[i.POSITION],
            t = e.min,
            a = e.max;
          if (void 0 === t || void 0 === a)
            return console.warn(
              "THREE.GLTFLoader: Missing min/max properties for accessor POSITION.",
            );
          if ((s.set(new n.Pq0(t[0], t[1], t[2]), new n.Pq0(a[0], a[1], a[2])), e.normalized)) {
            let t = Y(D[e.componentType]);
            (s.min.multiplyScalar(t), s.max.multiplyScalar(t));
          }
        }
        let a = t.targets;
        if (void 0 !== a) {
          let e = new n.Pq0(),
            t = new n.Pq0();
          for (let n = 0, i = a.length; n < i; n++) {
            let i = a[n];
            if (void 0 !== i.POSITION) {
              let n = r.json.accessors[i.POSITION],
                s = n.min,
                a = n.max;
              if (void 0 !== s && void 0 !== a) {
                if (
                  (t.setX(Math.max(Math.abs(s[0]), Math.abs(a[0]))),
                  t.setY(Math.max(Math.abs(s[1]), Math.abs(a[1]))),
                  t.setZ(Math.max(Math.abs(s[2]), Math.abs(a[2]))),
                  n.normalized)
                ) {
                  let e = Y(D[n.componentType]);
                  t.multiplyScalar(e);
                }
                e.max(t);
              } else
                console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
            }
          }
          s.expandByVector(e);
        }
        e.boundingBox = s;
        let o = new n.iyt();
        (s.getCenter(o.center), (o.radius = s.min.distanceTo(s.max) / 2), (e.boundingSphere = o));
      })(e, t, r),
      Promise.all(s).then(function () {
        return void 0 !== t.targets
          ? (function (e, t, r) {
              let n = !1,
                i = !1,
                s = !1;
              for (let e = 0, r = t.length; e < r; e++) {
                let r = t[e];
                if (
                  (void 0 !== r.POSITION && (n = !0),
                  void 0 !== r.NORMAL && (i = !0),
                  void 0 !== r.COLOR_0 && (s = !0),
                  n && i && s)
                )
                  break;
              }
              if (!n && !i && !s) return Promise.resolve(e);
              let a = [],
                o = [],
                l = [];
              for (let c = 0, h = t.length; c < h; c++) {
                let h = t[c];
                if (n) {
                  let t =
                    void 0 !== h.POSITION
                      ? r.getDependency("accessor", h.POSITION)
                      : e.attributes.position;
                  a.push(t);
                }
                if (i) {
                  let t =
                    void 0 !== h.NORMAL
                      ? r.getDependency("accessor", h.NORMAL)
                      : e.attributes.normal;
                  o.push(t);
                }
                if (s) {
                  let t =
                    void 0 !== h.COLOR_0
                      ? r.getDependency("accessor", h.COLOR_0)
                      : e.attributes.color;
                  l.push(t);
                }
              }
              return Promise.all([Promise.all(a), Promise.all(o), Promise.all(l)]).then(
                function (t) {
                  let r = t[0],
                    a = t[1],
                    o = t[2];
                  return (
                    n && (e.morphAttributes.position = r),
                    i && (e.morphAttributes.normal = a),
                    s && (e.morphAttributes.color = o),
                    (e.morphTargetsRelative = !0),
                    e
                  );
                },
              );
            })(e, t.targets, r)
          : e;
      })
    );
  }
};
export default factory;
