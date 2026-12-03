(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // <define:__PRECACHE__>
  var define_PRECACHE_default;
  var init_define_PRECACHE = __esm({
    "<define:__PRECACHE__>"() {
      define_PRECACHE_default = ["assets/index-DbXv4nin.css", "assets/index-DdslljvI-v2.js", "assets/light-theme.css", "boot.js", "demo-io.js", "icon.png", "index.html", "manifest.webmanifest"];
    }
  });

  // demo/shims/node-lite.js
  var require_node_lite = __commonJS({
    "demo/shims/node-lite.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var path = {
        sep: "/",
        join: (...p) => "/" + p.join("/").split("/").filter(Boolean).join("/"),
        resolve: (...p) => path.join(...p),
        dirname: (p) => "/" + String(p).split("/").filter(Boolean).slice(0, -1).join("/"),
        basename: (p) => String(p).split("/").filter(Boolean).pop() || "",
        extname: (p) => {
          const b = path.basename(p);
          const i = b.lastIndexOf(".");
          return i > 0 ? b.slice(i) : "";
        }
      };
      var hex = (u8) => Array.from(u8, (b) => b.toString(16).padStart(2, "0")).join("");
      var crypto = {
        randomBytes(n) {
          const u8 = self.crypto.getRandomValues(new Uint8Array(n));
          return { toString: () => hex(u8), bytes: u8 };
        },
        randomUUID: () => self.crypto.randomUUID()
      };
      var process2 = { env: {}, argv: [], platform: "browser", on() {
      }, exit() {
      }, cwd: () => "/" };
      module.exports = { path, crypto, process: process2, hex };
    }
  });

  // demo/shims/process.js
  var import_node_lite, process;
  var init_process = __esm({
    "demo/shims/process.js"() {
      import_node_lite = __toESM(require_node_lite());
      process = import_node_lite.default.process;
    }
  });

  // demo/shims/fs.js
  var require_fs = __commonJS({
    "demo/shims/fs.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var files = /* @__PURE__ */ new Map();
      var dirty = /* @__PURE__ */ new Set();
      var dbPromise;
      var timer;
      var DB_NAME = "demo-vfs";
      var norm = (p) => "/" + String(p).replace(/\\/g, "/").split("/").filter(Boolean).join("/");
      var idb = () => dbPromise || (dbPromise = new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => req.result.createObjectStore("files");
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      }));
      var done = (tx) => new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      async function load(name) {
        if (name) DB_NAME = name;
        const db = await idb();
        const tx = db.transaction("files");
        const req = tx.objectStore("files").openCursor();
        req.onsuccess = () => {
          const c = req.result;
          if (c) {
            files.set(c.key, c.value);
            c.continue();
          }
        };
        await done(tx);
      }
      async function persist() {
        clearTimeout(timer);
        if (!dirty.size) return;
        const keys = [...dirty];
        dirty.clear();
        const db = await idb();
        const tx = db.transaction("files", "readwrite");
        const st = tx.objectStore("files");
        for (const k of keys) files.has(k) ? st.put(files.get(k), k) : st.delete(k);
        await done(tx);
      }
      var touch = (k) => {
        dirty.add(k);
        clearTimeout(timer);
        timer = setTimeout(persist, 40);
      };
      async function wipe() {
        files.clear();
        dirty.clear();
        const db = await idb();
        const tx = db.transaction("files", "readwrite");
        tx.objectStore("files").clear();
        await done(tx);
      }
      var enoent = (p) => Object.assign(new Error(`ENOENT: no such file, '${p}'`), { code: "ENOENT" });
      var fs2 = {
        existsSync: (p) => {
          const k = norm(p);
          if (files.has(k)) return true;
          for (const key of files.keys()) if (key.startsWith(k + "/")) return true;
          return false;
        },
        mkdirSync: () => {
        },
        readFileSync(p, enc) {
          const k = norm(p);
          if (!files.has(k)) throw enoent(p);
          const v = files.get(k);
          if (typeof v === "string") return enc ? v : new TextEncoder().encode(v);
          return enc ? new TextDecoder().decode(v) : v;
        },
        writeFileSync(p, data) {
          const k = norm(p);
          files.set(k, typeof data === "string" ? data : new Uint8Array(data));
          touch(k);
        },
        renameSync(a, b) {
          const ka = norm(a);
          const kb = norm(b);
          if (!files.has(ka)) throw enoent(a);
          files.set(kb, files.get(ka));
          files.delete(ka);
          touch(ka);
          touch(kb);
        },
        statSync(p) {
          const v = fs2.readFileSync(p);
          return { size: v.byteLength, isFile: () => true };
        },
        rmSync(p) {
          const k = norm(p);
          files.delete(k);
          touch(k);
        },
        rm(p, _opts, cb) {
          fs2.rmSync(p);
          if (typeof cb === "function") cb(null);
        },
        // used by the service worker
        __load: load,
        __persist: persist,
        __wipe: wipe,
        __get: (p) => files.get(norm(p))
      };
      module.exports = fs2;
    }
  });

  // demo/shims/express.js
  var require_express = __commonJS({
    "demo/shims/express.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      function compile(path) {
        const keys = [];
        const src = path.replace(/\/:([A-Za-z0-9_]+)/g, (_, k) => (keys.push(k), "/([^/]+)"));
        return { keys, regex: new RegExp(`^${src}/?$`) };
      }
      function Router() {
        const stack = [];
        const add = (method, path, handlers) => stack.push({ method, ...path ? compile(path) : {}, handlers: handlers.flat() });
        const router = {};
        for (const m of ["get", "post", "put", "patch", "delete"]) router[m] = (path, ...h) => (add(m.toUpperCase(), path, h), router);
        router.use = (...h) => (typeof h[0] === "string" ? add(null, h.shift(), h) : add(null, null, h), router);
        router.handle = (req, res) => {
          let i = 0;
          const next = (err) => {
            while (i < stack.length) {
              const layer = stack[i++];
              if (layer.method && layer.method !== req.method) continue;
              if (layer.regex) {
                const m = layer.regex.exec(req.path);
                if (!m) continue;
                req.params = Object.fromEntries(layer.keys.map((k, j) => [k, decodeURIComponent(m[j + 1])]));
              }
              return run(layer.handlers, err, next);
            }
            if (!res.finished) res.status(err ? 500 : 404).json({ message: err ? "Server error" : "Not found" });
          };
          const run = (handlers, err, outer) => {
            let j = 0;
            const step = (e) => {
              const h = handlers[j++];
              if (!h) return outer(e);
              const isErrorHandler = h.length === 4;
              if (e ? !isErrorHandler : isErrorHandler) return step(e);
              try {
                const out = e ? h(e, req, res, step) : h(req, res, step);
                if (out && typeof out.catch === "function") out.catch(step);
              } catch (x) {
                step(x);
              }
            };
            step(err);
          };
          next();
          return res.done;
        };
        return router;
      }
      function createResponse(base) {
        let resolve;
        const res = {
          statusCode: 200,
          finished: false,
          done: new Promise((r) => resolve = r),
          status(c) {
            res.statusCode = c;
            return res;
          },
          json(obj) {
            return finish(new Response(JSON.stringify(obj), { status: res.statusCode, headers: { "Content-Type": "application/json" } }));
          },
          send(body) {
            return finish(new Response(body, { status: res.statusCode, headers: typeof body === "string" ? { "Content-Type": "text/html; charset=utf-8" } : {} }));
          },
          sendStatus(c) {
            res.statusCode = c;
            return finish(new Response(null, { status: c }));
          },
          redirect(url) {
            return finish(Response.redirect(new URL(url.startsWith("/") ? base + url : url, self.location.origin).href, 302));
          }
        };
        const finish = (r) => {
          if (!res.finished) {
            res.finished = true;
            resolve(r);
          }
          return res;
        };
        return res;
      }
      var express2 = () => {
        throw new Error("express() app is not available in the browser build");
      };
      express2.Router = Router;
      express2.createResponse = createResponse;
      module.exports = express2;
    }
  });

  // demo/shims/path.js
  var require_path = __commonJS({
    "demo/shims/path.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      module.exports = require_node_lite().path;
    }
  });

  // demo/shims/crypto.js
  var require_crypto = __commonJS({
    "demo/shims/crypto.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      module.exports = require_node_lite().crypto;
    }
  });

  // server/db.js
  var require_db = __commonJS({
    "server/db.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var fs2 = require_fs();
      var path = require_path();
      var crypto = require_crypto();
      var newId = () => crypto.randomBytes(12).toString("hex");
      function createDb2(file, collections) {
        fs2.mkdirSync(path.dirname(file), { recursive: true });
        let data = {};
        if (fs2.existsSync(file)) {
          try {
            data = JSON.parse(fs2.readFileSync(file, "utf8"));
          } catch (e) {
            const bad = `${file}.corrupt-${Date.now()}`;
            fs2.renameSync(file, bad);
            console.warn(`! Could not read ${file}; moved it to ${bad} and started fresh.`);
            data = {};
          }
        }
        for (const c of collections) if (!Array.isArray(data[c])) data[c] = [];
        let timer = null;
        const flush = () => {
          clearTimeout(timer);
          timer = null;
          const tmp = `${file}.tmp`;
          fs2.writeFileSync(tmp, JSON.stringify(data));
          fs2.renameSync(tmp, file);
        };
        const save = () => {
          clearTimeout(timer);
          timer = setTimeout(flush, 150);
        };
        const shutdown = () => {
          if (timer) flush();
          process.exit(0);
        };
        process.on("SIGINT", shutdown);
        process.on("SIGTERM", shutdown);
        process.on("exit", () => timer && flush());
        const collection = (name) => ({
          all: () => data[name],
          find: (fn) => data[name].filter(fn),
          findOne: (fn) => data[name].find(fn),
          byId: (id) => id == null ? void 0 : data[name].find((d) => d._id === String(id)),
          insert(doc) {
            const now = (/* @__PURE__ */ new Date()).toISOString();
            const d = { _id: newId(), ...doc, createdAt: doc.createdAt || now, updatedAt: now };
            data[name].push(d);
            save();
            return d;
          },
          update(doc, patch = {}) {
            Object.assign(doc, patch, { updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
            save();
            return doc;
          },
          remove(fn) {
            const before = data[name].length;
            data[name] = data[name].filter((d) => !fn(d));
            save();
            return before - data[name].length;
          },
          count: (fn) => fn ? data[name].filter(fn).length : data[name].length
        });
        const db = { save, flush, newId };
        for (const c of collections) db[c] = collection(c);
        return db;
      }
      module.exports = { createDb: createDb2, newId };
    }
  });

  // demo/shims/sha256.js
  var require_sha256 = __commonJS({
    "demo/shims/sha256.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var K = new Uint32Array([
        1116352408,
        1899447441,
        3049323471,
        3921009573,
        961987163,
        1508970993,
        2453635748,
        2870763221,
        3624381080,
        310598401,
        607225278,
        1426881987,
        1925078388,
        2162078206,
        2614888103,
        3248222580,
        3835390401,
        4022224774,
        264347078,
        604807628,
        770255983,
        1249150122,
        1555081692,
        1996064986,
        2554220882,
        2821834349,
        2952996808,
        3210313671,
        3336571891,
        3584528711,
        113926993,
        338241895,
        666307205,
        773529912,
        1294757372,
        1396182291,
        1695183700,
        1986661051,
        2177026350,
        2456956037,
        2730485921,
        2820302411,
        3259730800,
        3345764771,
        3516065817,
        3600352804,
        4094571909,
        275423344,
        430227734,
        506948616,
        659060556,
        883997877,
        958139571,
        1322822218,
        1537002063,
        1747873779,
        1955562222,
        2024104815,
        2227730452,
        2361852424,
        2428436474,
        2756734187,
        3204031479,
        3329325298
      ]);
      var ror = (x, n) => x >>> n | x << 32 - n;
      function sha256(data) {
        const len = data.length;
        const total = len + 9 + 63 >> 6 << 6;
        const buf = new Uint8Array(total);
        buf.set(data);
        buf[len] = 128;
        const dv = new DataView(buf.buffer);
        dv.setUint32(total - 8, Math.floor(len * 8 / 2 ** 32));
        dv.setUint32(total - 4, len * 8 >>> 0);
        const H = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
        const w = new Uint32Array(64);
        for (let i = 0; i < total; i += 64) {
          for (let t = 0; t < 16; t++) w[t] = dv.getUint32(i + t * 4);
          for (let t = 16; t < 64; t++) {
            const s0 = ror(w[t - 15], 7) ^ ror(w[t - 15], 18) ^ w[t - 15] >>> 3;
            const s1 = ror(w[t - 2], 17) ^ ror(w[t - 2], 19) ^ w[t - 2] >>> 10;
            w[t] = w[t - 16] + s0 + w[t - 7] + s1 | 0;
          }
          let [a, b, c, d, e, f, g, h] = H;
          for (let t = 0; t < 64; t++) {
            const t1 = h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + (e & f ^ ~e & g) + K[t] + w[t] | 0;
            const t2 = (ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + (a & b ^ a & c ^ b & c) | 0;
            h = g;
            g = f;
            f = e;
            e = d + t1 | 0;
            d = c;
            c = b;
            b = a;
            a = t1 + t2 | 0;
          }
          H[0] += a;
          H[1] += b;
          H[2] += c;
          H[3] += d;
          H[4] += e;
          H[5] += f;
          H[6] += g;
          H[7] += h;
        }
        const out = new Uint8Array(32);
        const odv = new DataView(out.buffer);
        for (let i = 0; i < 8; i++) odv.setUint32(i * 4, H[i]);
        return out;
      }
      function hmacSha256(key, msg) {
        let k = key.length > 64 ? sha256(key) : key;
        const block = new Uint8Array(64);
        block.set(k);
        const inner = new Uint8Array(64 + msg.length);
        const outer = new Uint8Array(64 + 32);
        for (let i = 0; i < 64; i++) {
          inner[i] = block[i] ^ 54;
          outer[i] = block[i] ^ 92;
        }
        inner.set(msg, 64);
        outer.set(sha256(inner), 64);
        return sha256(outer);
      }
      module.exports = { sha256, hmacSha256 };
    }
  });

  // demo/shims/security.js
  var require_security = __commonJS({
    "demo/shims/security.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var fs2 = require_fs();
      var { sha256, hmacSha256 } = require_sha256();
      var { hex } = require_node_lite();
      var enc = new TextEncoder();
      var b64u = (u8) => {
        let s = "";
        u8.forEach((b) => s += String.fromCharCode(b));
        return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      };
      var fromB64u = (s) => {
        const pad = "=".repeat((4 - s.length % 4) % 4);
        const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + pad);
        return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
      };
      var randomHex = (n) => hex(self.crypto.getRandomValues(new Uint8Array(n)));
      function loadSecret2(dataDir) {
        const file = `${dataDir}/.jwt-secret`;
        if (fs2.existsSync(file)) return fs2.readFileSync(file, "utf8");
        const s = randomHex(48);
        fs2.writeFileSync(file, s);
        return s;
      }
      var ROUNDS = 2e3;
      function derive(pw, salt) {
        let h = sha256(enc.encode(`${salt}:${pw}`));
        for (let i = 1; i < ROUNDS; i++) h = sha256(h);
        return hex(h);
      }
      function hashPassword(pw) {
        const salt = randomHex(16);
        return `sha256x${ROUNDS}$${salt}$${derive(String(pw), salt)}`;
      }
      function verifyPassword(pw, stored) {
        if (!stored) return false;
        const [, salt, hash] = stored.split("$");
        return !!salt && derive(String(pw), salt) === hash;
      }
      var sign = (data, secret) => b64u(hmacSha256(enc.encode(secret), enc.encode(data)));
      function signToken(payload, secret, expiresInSec) {
        const now = Math.floor(Date.now() / 1e3);
        const data = `${b64u(enc.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })))}.${b64u(enc.encode(JSON.stringify({ ...payload, iat: now, exp: now + expiresInSec })))}`;
        return `${data}.${sign(data, secret)}`;
      }
      function verifyToken(token, secret) {
        if (typeof token !== "string") return null;
        const parts = token.split(".");
        if (parts.length !== 3 || sign(`${parts[0]}.${parts[1]}`, secret) !== parts[2]) return null;
        try {
          const body = JSON.parse(fromB64u(parts[1]));
          if (body.exp && body.exp < Math.floor(Date.now() / 1e3)) return null;
          return body;
        } catch {
          return null;
        }
      }
      module.exports = { loadSecret: loadSecret2, hashPassword, verifyPassword, signToken, verifyToken };
    }
  });

  // demo/shims/multer.js
  var require_multer = __commonJS({
    "demo/shims/multer.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var fs2 = require_fs();
      var MulterError = class extends Error {
        constructor(code, message) {
          super(message);
          this.code = code;
        }
      };
      function multer({ storage, limits = {} } = {}) {
        const save = (req, f, cb) => storage.filename(req, f, (err, name) => {
          if (err) return cb(err);
          const path = `${storage.destination}/${name}`;
          fs2.writeFileSync(path, f.buffer);
          cb(null, { ...f, filename: name, path, destination: storage.destination });
        });
        const tooBig = (f) => limits.fileSize && f.size > limits.fileSize;
        return {
          single: (field) => (req, _res, next) => {
            const f = (req._files || []).find((x) => x.fieldname === field);
            if (!f) return next();
            if (tooBig(f)) return next(new MulterError("LIMIT_FILE_SIZE", "File too large"));
            save(req, f, (err, saved) => (req.file = saved, next(err)));
          },
          any: () => (req, _res, next) => {
            const list = req._files || [];
            if (list.some(tooBig)) return next(new MulterError("LIMIT_FILE_SIZE", "File too large"));
            req.files = [];
            let left = list.length;
            if (!left) return next();
            list.forEach((f) => save(req, f, (err, saved) => {
              if (saved) req.files.push(saved);
              if (--left === 0) next(err);
            }));
          }
        };
      }
      multer.diskStorage = ({ destination, filename }) => ({ destination, filename });
      multer.MulterError = MulterError;
      module.exports = multer;
    }
  });

  // server/api.js
  var require_api = __commonJS({
    "server/api.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var express2 = require_express();
      var multer = require_multer();
      var path = require_path();
      var fs2 = require_fs();
      var crypto = require_crypto();
      var { hashPassword, verifyPassword, signToken, verifyToken } = require_security();
      module.exports = function createApi2({ db, secret, uploadsDir, io, basePath = "", google = {}, demoGoogleEmail = "tameem@collabxx.dev" }) {
        const r = express2.Router();
        const TOKEN_TTL = 60 * 60 * 24 * 30;
        const S = (v) => v == null ? v : String(v);
        const fail = (res, status, message, extra = {}) => res.status(status).json({ message, ...extra });
        const wrap = (fn) => (req, res, next) => {
          try {
            const out = fn(req, res, next);
            if (out && typeof out.catch === "function") out.catch(next);
          } catch (e) {
            next(e);
          }
        };
        const rx = (s) => new RegExp(String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
        const page2 = (q) => {
          const p = Math.max(1, parseInt(q.page, 10) || 1);
          const l = Math.min(100, Math.max(1, parseInt(q.limit, 10) || 20));
          return { p, l, skip: (p - 1) * l };
        };
        const newest = (a, b) => a.createdAt < b.createdAt ? 1 : -1;
        const uniLite = (id) => {
          const u = db.universities.byId(id);
          return u ? { _id: u._id, name: u.name, domain: u.domain, logo: u.logo || null, location: u.location || "" } : null;
        };
        const pubUser = (u) => {
          if (!u) return null;
          const { password, ...rest } = u;
          return { ...rest, university: rest.university ? uniLite(rest.university) : null };
        };
        const userRef = (id) => pubUser(db.users.byId(id));
        const popProject = (p) => p && {
          ...p,
          owner: userRef(p.owner),
          members: p.members.map((m) => ({ ...m, user: userRef(m.user) })).filter((m) => m.user),
          pendingRequests: p.pendingRequests.map(userRef).filter(Boolean)
        };
        const popTask = (t) => t && { ...t, assignedTo: userRef(t.assignedTo), createdBy: userRef(t.createdBy) };
        const popMessage = (m) => m && { ...m, sender: userRef(m.sender) };
        const popFile = (f) => f && { ...f, uploadedBy: userRef(f.uploadedBy) };
        const popTeam = (t) => t && {
          ...t,
          leader: userRef(t.leader),
          members: t.members.map((m) => ({ ...m, user: userRef(m.user) })).filter((m) => m.user),
          invites: (t.invites || []).map(userRef).filter(Boolean)
        };
        const teamLite = (id) => {
          const t = db.teams.byId(id);
          return t ? { _id: t._id, name: t.name, members: t.members } : null;
        };
        const popHackathon = (h) => h && {
          ...h,
          judges: h.judges.map(userRef).filter(Boolean),
          participatingUniversities: (h.participatingUniversities || []).map(uniLite).filter(Boolean),
          winners: (h.winners || []).map((w) => ({ ...w, team: teamLite(w.team) })),
          createdBy: userRef(h.createdBy),
          teamCount: db.teams.count((t) => t.hackathon === h._id)
        };
        const popSubmission = (s) => s && { ...s, team: popTeam(db.teams.byId(s.team)) };
        const isMember = (p, uid) => p.members.some((m) => m.user === S(uid));
        const isOwner = (p, uid) => p.owner === S(uid);
        const computeMerit = (uid) => {
          const projectCompletions = db.projects.count((p) => p.status === "completed" && isMember(p, uid));
          const tasksCompleted = db.tasks.count((t) => t.status === "done" && t.assignedTo === uid);
          const myTeams = db.teams.find((t) => t.members.some((m) => m.user === uid));
          const hackathonParticipations = myTeams.length;
          const teamIds = new Set(myTeams.map((t) => t._id));
          const hackathonWins = db.hackathons.all().reduce((n, h) => n + (h.winners || []).filter((w) => teamIds.has(S(w.team))).length, 0);
          const meritBreakdown = { projectCompletions, tasksCompleted, hackathonParticipations, hackathonWins };
          const meritScore = projectCompletions * 50 + tasksCompleted * 5 + hackathonParticipations * 25 + hackathonWins * 100;
          return { meritScore, meritBreakdown };
        };
        const recalcUser = (uid) => {
          const u = db.users.byId(uid);
          if (u) db.users.update(u, computeMerit(u._id));
          return u;
        };
        const recalcAll = () => db.users.all().forEach((u) => recalcUser(u._id));
        recalcAll();
        const currentUser = (req) => {
          const h = req.headers.authorization || "";
          const tok = h.startsWith("Bearer ") ? h.slice(7) : null;
          const body = verifyToken(tok, secret);
          if (!body) return null;
          const u = db.users.byId(body.id);
          return u && u.isActive !== false ? u : null;
        };
        const auth = (req, res, next) => {
          const u = currentUser(req);
          if (!u) return fail(res, 401, "Not authorized");
          req.user = u;
          next();
        };
        const optionalAuth = (req, _res, next) => {
          req.user = currentUser(req);
          next();
        };
        const role = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : fail(res, 403, "Access denied");
        const admin = [auth, role("admin")];
        const tokenFor = (u) => signToken({ id: u._id }, secret, TOKEN_TTL);
        fs2.mkdirSync(uploadsDir, { recursive: true });
        const upload = multer({
          storage: multer.diskStorage({
            destination: uploadsDir,
            filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${path.extname(file.originalname).slice(0, 12)}`)
          }),
          limits: { fileSize: 25 * 1024 * 1024 }
        });
        const fileUrl = (f) => `${basePath}/uploads/${f.filename}`;
        r.post("/auth/register", wrap((req, res) => {
          const { name, email, password, universityId } = req.body || {};
          if (!name || !email || !password) return fail(res, 400, "Name, email and password are required");
          if (String(password).length < 6) return fail(res, 400, "Password must be at least 6 characters");
          const em = String(email).trim().toLowerCase();
          if (db.users.findOne((u) => u.email === em)) return fail(res, 400, "Email already registered");
          let uni = null;
          if (universityId) {
            uni = db.universities.byId(universityId);
            if (!uni || uni.isActive === false) return fail(res, 400, "University not found");
          }
          const full = uni && uni.currentStudentCount >= uni.maxStudents;
          const user = db.users.insert({
            name: String(name).trim(),
            email: em,
            password: hashPassword(password),
            role: "student",
            avatar: null,
            bio: "",
            skills: [],
            university: full ? null : uni ? uni._id : null,
            waitlistStatus: full ? "pending" : "approved",
            isActive: true,
            meritScore: 0,
            meritBreakdown: { projectCompletions: 0, tasksCompleted: 0, hackathonParticipations: 0, hackathonWins: 0 }
          });
          if (full) {
            db.waitlist.insert({ user: user._id, university: uni._id, status: "pending", meritScoreAtEntry: 0, adminNote: "" });
            return res.status(201).json({
              waitlisted: true,
              message: `${uni.name} is at full capacity. You have been added to the waitlist.`
            });
          }
          if (uni) db.universities.update(uni, { currentStudentCount: uni.currentStudentCount + 1 });
          res.status(201).json({ token: tokenFor(user), user: pubUser(user) });
        }));
        r.post("/auth/login", wrap((req, res) => {
          const { email, password } = req.body || {};
          const u = db.users.findOne((x) => x.email === String(email || "").trim().toLowerCase());
          if (!u || !verifyPassword(password, u.password)) return fail(res, 401, "Invalid credentials");
          if (u.waitlistStatus === "pending")
            return fail(res, 403, "Your account is pending waitlist approval.", { waitlisted: true });
          if (u.waitlistStatus === "rejected") return fail(res, 403, "Your application was not approved.");
          if (u.isActive === false) return fail(res, 403, "Your account has been deactivated");
          db.users.update(u, { lastLogin: (/* @__PURE__ */ new Date()).toISOString() });
          res.json({ token: tokenFor(u), user: pubUser(u) });
        }));
        const googleOn = !!(google.clientId && google.clientSecret);
        const googleRedirect = (req) => `${google.publicUrl || `${req.protocol}://${req.get("host")}`}${basePath}/api/auth/google/callback`;
        const toCallback = (res, q) => res.redirect(`/auth/callback?${new URLSearchParams(q)}`);
        const blankMerit = () => ({ projectCompletions: 0, tasksCompleted: 0, hackathonParticipations: 0, hackathonWins: 0 });
        const findOrCreate = ({ email, name, googleId = null, avatar = null }) => {
          let u = db.users.findOne((x) => x.email === email);
          if (!u) {
            u = db.users.insert({
              name: name || email.split("@")[0],
              email,
              password: null,
              googleId,
              role: "student",
              avatar,
              bio: "",
              skills: [],
              university: null,
              waitlistStatus: "approved",
              isActive: true,
              meritScore: 0,
              meritBreakdown: blankMerit()
            });
          }
          if (u.isActive === false) return null;
          db.users.update(u, { ...googleId ? { googleId } : {}, lastLogin: (/* @__PURE__ */ new Date()).toISOString() });
          return u;
        };
        r.get("/auth/google", (req, res) => {
          if (!googleOn) return res.redirect("/api/auth/google/demo");
          const q = new URLSearchParams({ client_id: google.clientId, redirect_uri: googleRedirect(req), response_type: "code", scope: "openid email profile", prompt: "select_account" });
          res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${q}`);
        });
        const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
        const demoPage = (error = "", email = "", name = "") => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Sign in \xB7 Collabxx</title><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:#0b1120;color:#cbd5e1;font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}
.card{width:100%;max-width:400px;background:#111827;border:1px solid #1f2937;border-radius:16px;padding:28px}
h1{margin:0 0 6px;color:#fff;font-size:20px}p{margin:0 0 18px;color:#94a3b8;font-size:14px}
label{display:block;margin:14px 0 6px;font-size:13px;color:#cbd5e1}input{width:100%;padding:11px 12px;border-radius:10px;border:1px solid #334155;background:#0b1120;color:#fff;font-size:15px}
input:focus{outline:2px solid #3b82f6;border-color:transparent}button{width:100%;margin-top:20px;padding:12px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:600;font-size:15px;cursor:pointer}
.err{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:#3b1219;color:#fca5a5;font-size:13px}.alt{display:block;margin-top:16px;text-align:center;color:#93c5fd;font-size:13px;text-decoration:none}
</style></head><body><form class="card" method="get" action="${basePath}/api/auth/google/demo/continue">
<h1>Sign in with your email</h1><p>Demo mode: Google sign-in needs Google OAuth keys, so here you can use any email address. A new email creates your account automatically.</p>
${error ? `<div class="err">${esc(error)}</div>` : ""}
<label for="email">Email</label><input id="email" name="email" type="email" required autocomplete="email" placeholder="you@gmail.com" value="${esc(email)}" autofocus>
<label for="name">Your name <span style="color:#64748b">(for new accounts)</span></label><input id="name" name="name" autocomplete="name" placeholder="e.g. Tameem Khan" value="${esc(name)}">
<button type="submit">Continue</button><a class="alt" href="${basePath}/api/auth/google/demo/continue?email=${encodeURIComponent(demoGoogleEmail)}">Use the demo account (${esc(demoGoogleEmail)})</a>
<a class="alt" href="${basePath}/login" style="margin-top:8px;color:#64748b">Back to sign in</a></form></body></html>`;
        r.get("/auth/google/demo", (_req, res) => googleOn ? res.redirect("/api/auth/google") : res.send(demoPage()));
        r.get("/auth/google/demo/continue", (req, res) => {
          if (googleOn) return res.redirect("/api/auth/google");
          const email = String(req.query.email || "").trim().toLowerCase();
          const name = String(req.query.name || "").trim().slice(0, 80);
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).send(demoPage("Please enter a valid email address.", email, name));
          const u = findOrCreate({ email, name });
          if (!u) return res.status(403).send(demoPage("This account has been deactivated.", email, name));
          toCallback(res, { token: tokenFor(u) });
        });
        r.get("/auth/google/callback", wrap(async (req, res) => {
          if (!googleOn || !req.query.code) return toCallback(res, { error: req.query.error || "google_failed" });
          const tok = await fetch("https://oauth2.googleapis.com/token", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ code: req.query.code, client_id: google.clientId, client_secret: google.clientSecret, redirect_uri: googleRedirect(req), grant_type: "authorization_code" })
          }).then((x) => x.json());
          if (!tok.access_token) return toCallback(res, { error: "google_failed" });
          const info = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${tok.access_token}` } }).then((x) => x.json());
          if (!info.email || info.email_verified === false) return toCallback(res, { error: "google_failed" });
          const u = findOrCreate({ email: String(info.email).toLowerCase(), name: info.name, googleId: info.sub, avatar: info.picture || null });
          if (!u) return toCallback(res, { error: "account_deactivated" });
          toCallback(res, { token: tokenFor(u) });
        }));
        r.get("/auth/me", auth, (req, res) => res.json(pubUser(req.user)));
        r.put("/auth/profile", auth, wrap((req, res) => {
          const { name, bio, skills } = req.body || {};
          const patch = {};
          if (typeof name === "string" && name.trim()) patch.name = name.trim();
          if (typeof bio === "string") patch.bio = bio.slice(0, 500);
          if (Array.isArray(skills)) patch.skills = skills.map(String).slice(0, 20);
          res.json(pubUser(db.users.update(req.user, patch)));
        }));
        r.put("/auth/password", auth, wrap((req, res) => {
          const { currentPassword, newPassword } = req.body || {};
          if (req.user.password && !verifyPassword(currentPassword, req.user.password)) return fail(res, 400, "Current password is incorrect");
          if (!newPassword || String(newPassword).length < 6) return fail(res, 400, "Password must be at least 6 characters");
          db.users.update(req.user, { password: hashPassword(newPassword) });
          res.json({ message: "Password updated" });
        }));
        r.post("/auth/avatar", auth, upload.any(), wrap((req, res) => {
          const f = (req.files || [])[0];
          if (!f) return fail(res, 400, "No file uploaded");
          if (!/^image\//.test(f.mimetype)) return fail(res, 400, "Please upload an image");
          const u = db.users.update(req.user, { avatar: fileUrl(f) });
          res.json({ avatar: u.avatar, user: pubUser(u) });
        }));
        r.get("/projects", auth, (req, res) => {
          const { search } = req.query;
          let list = db.projects.find((p) => p.isPublic || isMember(p, req.user._id));
          if (search) {
            const re = rx(search);
            list = list.filter((p) => re.test(p.title) || re.test(p.description) || p.tags.some((t) => re.test(t)));
          }
          res.json(list.sort(newest).map(popProject));
        });
        r.get("/projects/my", auth, (req, res) => {
          res.json(db.projects.find((p) => isMember(p, req.user._id) || isOwner(p, req.user._id)).sort(newest).map(popProject));
        });
        r.get("/projects/:id", auth, (req, res) => {
          const p = db.projects.byId(req.params.id);
          if (!p) return fail(res, 404, "Project not found");
          if (!p.isPublic && !isMember(p, req.user._id) && req.user.role !== "admin")
            return fail(res, 403, "This project is private");
          res.json(popProject(p));
        });
        r.post("/projects", auth, wrap((req, res) => {
          const { title, description, tags, coverColor, isPublic } = req.body || {};
          if (!title || !String(title).trim()) return fail(res, 400, "Title is required");
          if (!description || !String(description).trim()) return fail(res, 400, "Description is required");
          const p = db.projects.insert({
            title: String(title).trim(),
            description: String(description).trim(),
            tags: Array.isArray(tags) ? tags.map((t) => String(t).toLowerCase()).slice(0, 8) : [],
            coverColor: coverColor || "#3B82F6",
            isPublic: isPublic !== false,
            status: "active",
            owner: req.user._id,
            members: [{ user: req.user._id, role: "owner", joinedAt: (/* @__PURE__ */ new Date()).toISOString() }],
            pendingRequests: []
          });
          res.status(201).json(popProject(p));
        }));
        const ownedProject = (req, res) => {
          const p = db.projects.byId(req.params.id);
          if (!p) return fail(res, 404, "Project not found"), null;
          if (!isOwner(p, req.user._id) && req.user.role !== "admin") return fail(res, 403, "Only the project owner can do this"), null;
          return p;
        };
        r.put("/projects/:id", auth, wrap((req, res) => {
          const p = ownedProject(req, res);
          if (!p) return;
          const b = req.body || {};
          const patch = {};
          for (const k of ["title", "description", "coverColor"]) if (typeof b[k] === "string") patch[k] = b[k];
          if (typeof b.isPublic === "boolean") patch.isPublic = b.isPublic;
          if (["active", "completed", "archived"].includes(b.status)) patch.status = b.status;
          if (Array.isArray(b.tags)) patch.tags = b.tags.map(String).slice(0, 8);
          db.projects.update(p, patch);
          if (patch.status) p.members.forEach((m) => recalcUser(m.user));
          res.json(popProject(p));
        }));
        const deleteProjectCascade = (id) => {
          const members = (db.projects.byId(id)?.members || []).map((m) => m.user);
          db.projects.remove((p) => p._id === id);
          db.tasks.remove((t) => t.project === id);
          db.messages.remove((m) => m.project === id);
          for (const f of db.files.find((f2) => f2.project === id)) fs2.rm(path.join(uploadsDir, f.filename), { force: true }, () => {
          });
          db.files.remove((f) => f.project === id);
          members.forEach(recalcUser);
        };
        r.delete("/projects/:id", auth, wrap((req, res) => {
          const p = ownedProject(req, res);
          if (!p) return;
          deleteProjectCascade(p._id);
          res.json({ message: "Project deleted" });
        }));
        r.post("/projects/:id/join", auth, wrap((req, res) => {
          const p = db.projects.byId(req.params.id);
          if (!p) return fail(res, 404, "Project not found");
          const uid = req.user._id;
          if (isMember(p, uid)) return fail(res, 400, "You are already a member");
          if (p.pendingRequests.includes(uid)) return fail(res, 400, "Join request already sent");
          db.projects.update(p, { pendingRequests: [...p.pendingRequests, uid] });
          res.json({ message: "Join request sent" });
        }));
        r.put("/projects/:id/accept/:userId", auth, wrap((req, res) => {
          const p = ownedProject(req, res);
          if (!p) return;
          const uid = req.params.userId;
          if (!p.pendingRequests.includes(uid)) return fail(res, 400, "No pending request from this user");
          const members = isMember(p, uid) ? p.members : [...p.members, { user: uid, role: "member", joinedAt: (/* @__PURE__ */ new Date()).toISOString() }];
          db.projects.update(p, { members, pendingRequests: p.pendingRequests.filter((x) => x !== uid) });
          res.json(popProject(p));
        }));
        r.put("/projects/:id/reject/:userId", auth, wrap((req, res) => {
          const p = ownedProject(req, res);
          if (!p) return;
          db.projects.update(p, { pendingRequests: p.pendingRequests.filter((x) => x !== req.params.userId) });
          res.json(popProject(p));
        }));
        r.delete("/projects/:id/leave", auth, wrap((req, res) => {
          const p = db.projects.byId(req.params.id);
          if (!p) return fail(res, 404, "Project not found");
          if (isOwner(p, req.user._id)) return fail(res, 400, "The owner cannot leave the project. Delete it instead.");
          if (!isMember(p, req.user._id)) return fail(res, 400, "You are not a member");
          db.projects.update(p, { members: p.members.filter((m) => m.user !== req.user._id) });
          recalcUser(req.user._id);
          res.json({ message: "Left project" });
        }));
        r.delete("/projects/:id/members/:userId", auth, wrap((req, res) => {
          const p = ownedProject(req, res);
          if (!p) return;
          if (req.params.userId === p.owner) return fail(res, 400, "Cannot remove the owner");
          db.projects.update(p, { members: p.members.filter((m) => m.user !== req.params.userId) });
          recalcUser(req.params.userId);
          res.json({ message: "Member removed" });
        }));
        const projectForMember = (req, res, id) => {
          const p = db.projects.byId(id);
          if (!p) return fail(res, 404, "Project not found"), null;
          if (!isMember(p, req.user._id) && req.user.role !== "admin") return fail(res, 403, "Members only"), null;
          return p;
        };
        const STATUSES = ["todo", "doing", "done"];
        const PRIORITIES = ["low", "medium", "high"];
        r.get("/tasks/project/:projectId", auth, (req, res) => {
          const p = projectForMember(req, res, req.params.projectId);
          if (!p) return;
          res.json(db.tasks.find((t) => t.project === p._id).sort((a, b) => a.order - b.order).map(popTask));
        });
        r.put("/tasks/reorder/bulk", auth, wrap((req, res) => {
          const items = Array.isArray(req.body?.tasks) ? req.body.tasks : [];
          const touched = /* @__PURE__ */ new Set();
          for (const it of items) {
            const t = db.tasks.byId(it.id || it._id);
            if (!t) continue;
            const p = db.projects.byId(t.project);
            if (!p || !isMember(p, req.user._id)) continue;
            const patch = { order: Number(it.order) || 0 };
            if (STATUSES.includes(it.status)) patch.status = it.status;
            db.tasks.update(t, patch);
            if (t.assignedTo) touched.add(t.assignedTo);
          }
          touched.forEach(recalcUser);
          res.json({ message: "Order saved" });
        }));
        r.post("/tasks", auth, wrap((req, res) => {
          const b = req.body || {};
          const p = projectForMember(req, res, b.projectId);
          if (!p) return;
          if (!b.title || !String(b.title).trim()) return fail(res, 400, "Title is required");
          const status = STATUSES.includes(b.status) ? b.status : "todo";
          const t = db.tasks.insert({
            project: p._id,
            title: String(b.title).trim(),
            description: b.description || "",
            status,
            priority: PRIORITIES.includes(b.priority) ? b.priority : "medium",
            assignedTo: b.assignedTo || null,
            dueDate: b.dueDate || null,
            order: db.tasks.count((x) => x.project === p._id && x.status === status),
            createdBy: req.user._id
          });
          if (t.assignedTo) recalcUser(t.assignedTo);
          res.status(201).json(popTask(t));
        }));
        r.put("/tasks/:id", auth, wrap((req, res) => {
          const t = db.tasks.byId(req.params.id);
          if (!t) return fail(res, 404, "Task not found");
          if (!projectForMember(req, res, t.project)) return;
          const b = req.body || {};
          const before = t.assignedTo;
          const patch = {};
          if (typeof b.title === "string" && b.title.trim()) patch.title = b.title.trim();
          if (typeof b.description === "string") patch.description = b.description;
          if (STATUSES.includes(b.status)) patch.status = b.status;
          if (PRIORITIES.includes(b.priority)) patch.priority = b.priority;
          if ("assignedTo" in b) patch.assignedTo = b.assignedTo || null;
          if ("dueDate" in b) patch.dueDate = b.dueDate || null;
          db.tasks.update(t, patch);
          [before, t.assignedTo].filter(Boolean).forEach(recalcUser);
          res.json(popTask(t));
        }));
        r.delete("/tasks/:id", auth, wrap((req, res) => {
          const t = db.tasks.byId(req.params.id);
          if (!t) return fail(res, 404, "Task not found");
          if (!projectForMember(req, res, t.project)) return;
          db.tasks.remove((x) => x._id === t._id);
          if (t.assignedTo) recalcUser(t.assignedTo);
          res.json({ message: "Task deleted" });
        }));
        r.get("/messages/project/:projectId", auth, (req, res) => {
          const p = projectForMember(req, res, req.params.projectId);
          if (!p) return;
          const limit = Math.min(500, parseInt(req.query.limit, 10) || 100);
          let list = db.messages.find((m) => m.project === p._id);
          if (req.query.before) list = list.filter((m) => m.createdAt < req.query.before);
          list.sort((a, b) => a.createdAt < b.createdAt ? -1 : 1);
          res.json(list.slice(-limit).map(popMessage));
        });
        r.get("/files/project/:projectId", auth, (req, res) => {
          const p = projectForMember(req, res, req.params.projectId);
          if (!p) return;
          res.json(db.files.find((f) => f.project === p._id).sort(newest).map(popFile));
        });
        r.post("/files/project/:projectId", auth, upload.single("file"), wrap((req, res) => {
          const p = projectForMember(req, res, req.params.projectId);
          if (!p) return req.file && fs2.rm(req.file.path, { force: true }, () => {
          });
          if (!req.file) return fail(res, 400, "No file uploaded");
          const f = db.files.insert({
            project: p._id,
            originalName: req.file.originalname,
            filename: req.file.filename,
            url: fileUrl(req.file),
            size: req.file.size,
            mimeType: req.file.mimetype,
            uploadedBy: req.user._id
          });
          res.status(201).json(popFile(f));
        }));
        r.delete("/files/:id", auth, wrap((req, res) => {
          const f = db.files.byId(req.params.id);
          if (!f) return fail(res, 404, "File not found");
          const p = db.projects.byId(f.project);
          const allowed = f.uploadedBy === req.user._id || p && isOwner(p, req.user._id) || req.user.role === "admin";
          if (!allowed) return fail(res, 403, "Not allowed");
          db.files.remove((x) => x._id === f._id);
          fs2.rm(path.join(uploadsDir, f.filename), { force: true }, () => {
          });
          res.json({ message: "File deleted" });
        }));
        r.get("/admin/stats", ...admin, (_req, res) => {
          res.json({
            stats: {
              users: db.users.count(),
              projects: db.projects.count(),
              tasks: db.tasks.count(),
              messages: db.messages.count(),
              files: db.files.count(),
              hackathons: db.hackathons.count(),
              universities: db.universities.count()
            },
            recentUsers: [...db.users.all()].sort(newest).slice(0, 5).map(pubUser),
            recentProjects: [...db.projects.all()].sort(newest).slice(0, 5).map(popProject)
          });
        });
        r.get("/admin/users", ...admin, (req, res) => {
          const { p, l, skip } = page2(req.query);
          let list = [...db.users.all()];
          if (req.query.search) {
            const re = rx(req.query.search);
            list = list.filter((u) => re.test(u.name) || re.test(u.email));
          }
          list.sort(newest);
          res.json({ users: list.slice(skip, skip + l).map(pubUser), total: list.length, page: p });
        });
        r.put("/admin/users/:id", ...admin, wrap((req, res) => {
          const u = db.users.byId(req.params.id);
          if (!u) return fail(res, 404, "User not found");
          const b = req.body || {};
          const patch = {};
          if (typeof b.isActive === "boolean") patch.isActive = b.isActive;
          if (["student", "mentor", "judge", "admin"].includes(b.role)) patch.role = b.role;
          if (u._id === req.user._id && (patch.isActive === false || patch.role && patch.role !== "admin"))
            return fail(res, 400, "You cannot demote or deactivate yourself");
          res.json(pubUser(db.users.update(u, patch)));
        }));
        r.delete("/admin/users/:id", ...admin, wrap((req, res) => {
          const id = req.params.id;
          if (id === req.user._id) return fail(res, 400, "You cannot delete yourself");
          if (!db.users.byId(id)) return fail(res, 404, "User not found");
          db.projects.find((p) => p.owner === id).forEach((p) => deleteProjectCascade(p._id));
          for (const p of db.projects.all())
            db.projects.update(p, { members: p.members.filter((m) => m.user !== id), pendingRequests: p.pendingRequests.filter((x) => x !== id) });
          db.waitlist.remove((w) => w.user === id);
          db.users.remove((u) => u._id === id);
          res.json({ message: "User deleted" });
        }));
        r.get("/admin/projects", ...admin, (req, res) => {
          const { p, l, skip } = page2(req.query);
          let list = [...db.projects.all()];
          if (req.query.search) {
            const re = rx(req.query.search);
            list = list.filter((x) => re.test(x.title) || re.test(x.description));
          }
          list.sort(newest);
          res.json({ projects: list.slice(skip, skip + l).map(popProject), total: list.length, page: p });
        });
        r.delete("/admin/projects/:id", ...admin, wrap((req, res) => {
          if (!db.projects.byId(req.params.id)) return fail(res, 404, "Project not found");
          deleteProjectCascade(req.params.id);
          res.json({ message: "Project deleted" });
        }));
        r.post("/admin/merit/recalculate/:userId", ...admin, wrap((req, res) => {
          const u = recalcUser(req.params.userId);
          if (!u) return fail(res, 404, "User not found");
          res.json(pubUser(u));
        }));
        const withCount = (u) => ({
          ...u,
          currentStudentCount: db.users.count((x) => x.university === u._id)
        });
        r.get("/universities", optionalAuth, (req, res) => {
          const all = req.user?.role === "admin" ? db.universities.all() : db.universities.find((u) => u.isActive !== false);
          res.json([...all].sort(newest).map(withCount));
        });
        r.get("/universities/:id", optionalAuth, (req, res) => {
          const u = db.universities.byId(req.params.id);
          if (!u) return fail(res, 404, "University not found");
          res.json({ ...withCount(u), students: db.users.find((x) => x.university === u._id).map(pubUser) });
        });
        r.post("/universities", ...admin, wrap((req, res) => {
          const b = req.body || {};
          if (!b.name || !String(b.name).trim()) return fail(res, 400, "Name is required");
          if (db.universities.findOne((u2) => u2.name.toLowerCase() === String(b.name).trim().toLowerCase()))
            return fail(res, 400, "A university with this name already exists");
          const u = db.universities.insert({
            name: String(b.name).trim(),
            domain: b.domain || "",
            maxStudents: Math.max(1, parseInt(b.maxStudents, 10) || 100),
            currentStudentCount: 0,
            description: b.description || "",
            location: b.location || "",
            logo: null,
            isActive: true
          });
          res.status(201).json(withCount(u));
        }));
        r.put("/universities/:id", ...admin, wrap((req, res) => {
          const u = db.universities.byId(req.params.id);
          if (!u) return fail(res, 404, "University not found");
          const b = req.body || {};
          const patch = {};
          for (const k of ["name", "domain", "description", "location"]) if (typeof b[k] === "string") patch[k] = b[k];
          if (b.maxStudents != null) patch.maxStudents = Math.max(1, parseInt(b.maxStudents, 10) || u.maxStudents);
          if (typeof b.isActive === "boolean") patch.isActive = b.isActive;
          res.json(withCount(db.universities.update(u, patch)));
        }));
        r.delete("/universities/:id", ...admin, wrap((req, res) => {
          const u = db.universities.byId(req.params.id);
          if (!u) return fail(res, 404, "University not found");
          db.universities.update(u, { isActive: false });
          res.json({ message: "University deactivated" });
        }));
        r.post("/universities/:id/logo", ...admin, upload.any(), wrap((req, res) => {
          const u = db.universities.byId(req.params.id);
          const f = (req.files || [])[0];
          if (!u) return fail(res, 404, "University not found");
          if (!f) return fail(res, 400, "No file uploaded");
          res.json(withCount(db.universities.update(u, { logo: fileUrl(f) })));
        }));
        const popEntry = (w) => ({ ...w, user: userRef(w.user), university: uniLite(w.university) });
        r.get("/waitlist", ...admin, (req, res) => {
          let list = [...db.waitlist.all()];
          if (req.query.status) list = list.filter((w) => w.status === req.query.status);
          list.sort(newest);
          res.json({ entries: list.map(popEntry), total: list.length });
        });
        r.post("/waitlist/:id/approve", ...admin, wrap((req, res) => {
          const w = db.waitlist.byId(req.params.id);
          if (!w) return fail(res, 404, "Entry not found");
          if (w.status !== "pending") return fail(res, 400, "Entry already processed");
          const u = db.users.byId(w.user);
          if (u) db.users.update(u, { waitlistStatus: "approved", university: w.university });
          db.waitlist.update(w, { status: "approved", processedAt: (/* @__PURE__ */ new Date()).toISOString(), processedBy: req.user._id });
          res.json(popEntry(w));
        }));
        r.post("/waitlist/:id/reject", ...admin, wrap((req, res) => {
          const w = db.waitlist.byId(req.params.id);
          if (!w) return fail(res, 404, "Entry not found");
          const u = db.users.byId(w.user);
          if (u) db.users.update(u, { waitlistStatus: "rejected" });
          db.waitlist.update(w, { status: "rejected", adminNote: req.body?.adminNote || "", processedAt: (/* @__PURE__ */ new Date()).toISOString() });
          res.json(popEntry(w));
        }));
        const H_STATUS = ["upcoming", "active", "judging", "completed"];
        const getHack = (req, res) => {
          const h = db.hackathons.byId(req.params.id);
          if (!h) return fail(res, 404, "Hackathon not found"), null;
          return h;
        };
        const myTeamIn = (hid, uid) => db.teams.findOne((t) => t.hackathon === hid && t.members.some((m) => m.user === uid));
        const leaderboard = (hid) => db.submissions.find((s) => s.hackathon === hid).sort((a, b) => (b.totalScore ?? -1) - (a.totalScore ?? -1)).map(popSubmission);
        const emitHack = (hid, ev, payload) => io && io.to(`hackathon:${hid}`).emit(ev, payload);
        r.get("/hackathons", auth, (req, res) => {
          let list = [...db.hackathons.all()];
          if (req.query.status) list = list.filter((h) => h.status === req.query.status);
          if (req.query.status === "judging" && req.user.role === "judge")
            list = list.filter((h) => h.judges.includes(req.user._id));
          res.json(list.sort((a, b) => a.startDate < b.startDate ? 1 : -1).map(popHackathon));
        });
        r.get("/hackathons/:id", auth, (req, res) => {
          const h = getHack(req, res);
          if (h) res.json(popHackathon(h));
        });
        const hackFields = (b, base = {}) => {
          const out = {};
          for (const k of ["title", "description", "coverColor", "startDate", "endDate", "submissionDeadline"])
            if (typeof b[k] === "string" && b[k]) out[k] = b[k];
          for (const k of ["minTeamSize", "maxTeamSize"]) if (b[k] != null) out[k] = Math.max(1, parseInt(b[k], 10) || base[k] || 1);
          if (Array.isArray(b.prizes))
            out.prizes = b.prizes.filter((p) => p && String(p.title || "").trim()).map((p, i) => ({ place: Number(p.place) || i + 1, title: String(p.title).trim(), description: p.description || "" }));
          if (Array.isArray(b.participatingUniversities)) out.participatingUniversities = b.participatingUniversities.map(String);
          return out;
        };
        r.post("/hackathons", ...admin, wrap((req, res) => {
          const b = req.body || {};
          const f = hackFields(b);
          if (!f.title) return fail(res, 400, "Title is required");
          if (!f.startDate || !f.endDate) return fail(res, 400, "Start and end dates are required");
          const h = db.hackathons.insert({
            description: "",
            coverColor: "#8B5CF6",
            submissionDeadline: f.endDate,
            minTeamSize: 1,
            maxTeamSize: 4,
            prizes: [],
            participatingUniversities: [],
            ...f,
            status: "upcoming",
            judges: [],
            winners: [],
            createdBy: req.user._id
          });
          res.status(201).json(popHackathon(h));
        }));
        r.put("/hackathons/:id", ...admin, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          db.hackathons.update(h, hackFields(req.body || {}, h));
          res.json(popHackathon(h));
        }));
        r.delete("/hackathons/:id", ...admin, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          const members = db.teams.find((t) => t.hackathon === h._id).flatMap((t) => t.members.map((m) => m.user));
          db.hackathons.remove((x) => x._id === h._id);
          db.teams.remove((t) => t.hackathon === h._id);
          db.submissions.remove((s) => s.hackathon === h._id);
          db.scores.remove((s) => s.hackathon === h._id);
          members.forEach(recalcUser);
          res.json({ message: "Hackathon deleted" });
        }));
        r.put("/hackathons/:id/status", ...admin, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          const { status } = req.body || {};
          if (!H_STATUS.includes(status)) return fail(res, 400, "Invalid status");
          db.hackathons.update(h, { status });
          emitHack(h._id, "hackathon:status:change", { hackathonId: h._id, status });
          res.json(popHackathon(h));
        }));
        r.post("/hackathons/:id/judges", ...admin, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          const u = db.users.byId(req.body?.userId);
          if (!u) return fail(res, 404, "User not found");
          if (!h.judges.includes(u._id)) db.hackathons.update(h, { judges: [...h.judges, u._id] });
          if (u.role === "student") db.users.update(u, { role: "judge" });
          res.json(popHackathon(h));
        }));
        r.delete("/hackathons/:id/judges/:userId", ...admin, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          db.hackathons.update(h, { judges: h.judges.filter((j) => j !== req.params.userId) });
          res.json(popHackathon(h));
        }));
        r.post("/hackathons/:id/winners", ...admin, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          const winners = (Array.isArray(req.body?.winners) ? req.body.winners : []).map((w, i) => ({ place: Number(w.place) || i + 1, team: S(w.team?._id || w.team || w.teamId) })).filter((w) => db.teams.byId(w.team));
          db.hackathons.update(h, { winners, status: "completed" });
          db.teams.find((t) => t.hackathon === h._id).forEach((t) => t.members.forEach((m) => recalcUser(m.user)));
          const pop = popHackathon(h);
          emitHack(h._id, "hackathon:winners:announced", { hackathonId: h._id, winners: pop.winners });
          res.json(pop);
        }));
        r.get("/hackathons/:id/teams", auth, (req, res) => {
          const h = getHack(req, res);
          if (h) res.json(db.teams.find((t) => t.hackathon === h._id).map(popTeam));
        });
        r.get("/hackathons/:id/teams/my", auth, (req, res) => {
          const h = getHack(req, res);
          if (h) res.json(popTeam(myTeamIn(h._id, req.user._id)) || null);
        });
        r.post("/hackathons/:id/teams", auth, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          if (!["upcoming", "active"].includes(h.status)) return fail(res, 400, "Team registration is closed");
          const name = String(req.body?.name || "").trim();
          if (!name) return fail(res, 400, "Team name is required");
          if (myTeamIn(h._id, req.user._id)) return fail(res, 400, "You are already in a team for this hackathon");
          if (db.teams.findOne((t2) => t2.hackathon === h._id && t2.name.toLowerCase() === name.toLowerCase()))
            return fail(res, 400, "Team name already taken");
          const t = db.teams.insert({
            hackathon: h._id,
            name,
            leader: req.user._id,
            members: [{ user: req.user._id, role: "leader", joinedAt: (/* @__PURE__ */ new Date()).toISOString() }],
            invites: [],
            hasSubmitted: false
          });
          recalcUser(req.user._id);
          res.status(201).json(popTeam(t));
        }));
        const getTeam = (req, res, h) => {
          const t = db.teams.byId(req.params.teamId);
          if (!t || t.hackathon !== h._id) return fail(res, 404, "Team not found"), null;
          return t;
        };
        r.post("/hackathons/:id/teams/:teamId/invite", auth, wrap((req, res) => {
          const h = getHack(req, res);
          const t = h && getTeam(req, res, h);
          if (!t) return;
          if (t.leader !== req.user._id) return fail(res, 403, "Only the team leader can invite");
          const uid = S(req.body?.userId);
          if (!db.users.byId(uid)) return fail(res, 404, "User not found");
          if (myTeamIn(h._id, uid)) return fail(res, 400, "User is already in a team");
          if (t.members.length >= h.maxTeamSize) return fail(res, 400, "Team is full");
          if (!t.invites.includes(uid)) db.teams.update(t, { invites: [...t.invites, uid] });
          res.json(popTeam(t));
        }));
        r.post("/hackathons/:id/teams/:teamId/accept", auth, wrap((req, res) => {
          const h = getHack(req, res);
          const t = h && getTeam(req, res, h);
          if (!t) return;
          const uid = req.user._id;
          if (!t.invites.includes(uid)) return fail(res, 400, "No invite found");
          if (myTeamIn(h._id, uid)) return fail(res, 400, "You are already in a team");
          if (t.members.length >= h.maxTeamSize) return fail(res, 400, "Team is full");
          db.teams.update(t, {
            invites: t.invites.filter((x) => x !== uid),
            members: [...t.members, { user: uid, role: "member", joinedAt: (/* @__PURE__ */ new Date()).toISOString() }]
          });
          recalcUser(uid);
          res.json(popTeam(t));
        }));
        r.post("/hackathons/:id/teams/:teamId/decline", auth, wrap((req, res) => {
          const h = getHack(req, res);
          const t = h && getTeam(req, res, h);
          if (!t) return;
          db.teams.update(t, { invites: t.invites.filter((x) => x !== req.user._id) });
          res.json({ message: "Invite declined" });
        }));
        r.delete("/hackathons/:id/teams/:teamId/leave", auth, wrap((req, res) => {
          const h = getHack(req, res);
          const t = h && getTeam(req, res, h);
          if (!t) return;
          const uid = req.user._id;
          const members = t.members.filter((m) => m.user !== uid);
          if (members.length === t.members.length) return fail(res, 400, "You are not in this team");
          if (members.length === 0) {
            db.teams.remove((x) => x._id === t._id);
            db.submissions.remove((s) => s.team === t._id);
          } else {
            const leader = t.leader === uid ? members[0].user : t.leader;
            db.teams.update(t, { members: members.map((m) => m.user === leader ? { ...m, role: "leader" } : m), leader });
          }
          recalcUser(uid);
          res.json({ message: "Left team" });
        }));
        const canJudge = (h, u) => u.role === "admin" || h.judges.includes(u._id);
        r.get("/hackathons/:id/submissions", auth, (req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          if (!canJudge(h, req.user)) return fail(res, 403, "Judges only");
          res.json(db.submissions.find((s) => s.hackathon === h._id).map(popSubmission));
        });
        r.get("/hackathons/:id/submissions/my", auth, (req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          const t = myTeamIn(h._id, req.user._id);
          const s = t && db.submissions.findOne((x) => x.team === t._id);
          res.json(popSubmission(s) || null);
        });
        const subFields = (b) => {
          const out = {};
          for (const k of ["title", "description", "repoUrl", "demoUrl"]) if (typeof b[k] === "string") out[k] = b[k].trim();
          if (Array.isArray(b.techStack)) out.techStack = b.techStack.map(String).filter(Boolean);
          return out;
        };
        r.post("/hackathons/:id/submissions", auth, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          if (h.status !== "active") return fail(res, 400, "Submissions are not open");
          if (h.submissionDeadline && new Date(h.submissionDeadline) < /* @__PURE__ */ new Date()) return fail(res, 400, "The submission deadline has passed");
          const t = myTeamIn(h._id, req.user._id);
          if (!t) return fail(res, 400, "You need a team to submit");
          if (t.members.length < (h.minTeamSize || 1)) return fail(res, 400, `Teams need at least ${h.minTeamSize} members`);
          if (db.submissions.findOne((s2) => s2.team === t._id)) return fail(res, 400, "Your team has already submitted");
          const f = subFields(req.body || {});
          if (!f.title) return fail(res, 400, "Title is required");
          const s = db.submissions.insert({
            hackathon: h._id,
            team: t._id,
            submittedBy: req.user._id,
            title: "",
            description: "",
            repoUrl: "",
            demoUrl: "",
            techStack: [],
            ...f,
            totalScore: null,
            submittedAt: (/* @__PURE__ */ new Date()).toISOString()
          });
          db.teams.update(t, { hasSubmitted: true });
          res.status(201).json(popSubmission(s));
        }));
        r.put("/hackathons/:id/submissions/:submissionId", auth, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          const s = db.submissions.byId(req.params.submissionId);
          if (!s || s.hackathon !== h._id) return fail(res, 404, "Submission not found");
          const t = db.teams.byId(s.team);
          if (!t || !t.members.some((m) => m.user === req.user._id)) return fail(res, 403, "Not your submission");
          if (h.status !== "active") return fail(res, 400, "Submissions are closed");
          res.json(popSubmission(db.submissions.update(s, subFields(req.body || {}))));
        }));
        r.get("/hackathons/:id/scores", auth, (req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          res.json(db.scores.find((s) => s.hackathon === h._id && s.judge === req.user._id));
        });
        r.post("/hackathons/:id/scores", auth, wrap((req, res) => {
          const h = getHack(req, res);
          if (!h) return;
          if (!canJudge(h, req.user)) return fail(res, 403, "Judges only");
          if (h.status !== "judging") return fail(res, 400, "This hackathon is not in judging");
          const b = req.body || {};
          const sub = db.submissions.byId(b.submissionId);
          if (!sub || sub.hackathon !== h._id) return fail(res, 404, "Submission not found");
          const clamp = (v) => Math.max(0, Math.min(10, Number(v) || 0));
          const scores = {
            innovation: clamp(b.scores?.innovation),
            technicality: clamp(b.scores?.technicality),
            presentation: clamp(b.scores?.presentation),
            impact: clamp(b.scores?.impact)
          };
          const total = scores.innovation + scores.technicality + scores.presentation + scores.impact;
          let sc = db.scores.findOne((s) => s.submission === sub._id && s.judge === req.user._id);
          if (sc) db.scores.update(sc, { scores, total, feedback: b.feedback || "" });
          else sc = db.scores.insert({ hackathon: h._id, submission: sub._id, judge: req.user._id, scores, total, feedback: b.feedback || "" });
          const all = db.scores.find((s) => s.submission === sub._id);
          db.submissions.update(sub, { totalScore: all.reduce((n, s) => n + s.total, 0) / all.length, judgeCount: all.length });
          emitHack(h._id, "hackathon:leaderboard:update", { hackathonId: h._id, leaderboard: leaderboard(h._id) });
          res.json(sc);
        }));
        r.get("/hackathons/:id/leaderboard", auth, (req, res) => {
          const h = getHack(req, res);
          if (h) res.json(leaderboard(h._id));
        });
        const meritList = (filter, limit) => db.users.find((u) => u.role !== "admin" && u.isActive !== false && u.waitlistStatus !== "pending" && filter(u)).sort((a, b) => (b.meritScore || 0) - (a.meritScore || 0)).slice(0, limit).map(pubUser);
        r.get("/merit/leaderboard", auth, (req, res) => {
          res.json({ users: meritList(() => true, Math.min(200, parseInt(req.query.limit, 10) || 50)) });
        });
        r.get("/merit/leaderboard/university/:id", auth, (req, res) => {
          const uni = uniLite(req.params.id);
          if (!uni) return fail(res, 404, "University not found");
          res.json({ university: uni, users: meritList((u) => u.university === uni._id, parseInt(req.query.limit, 10) || 50) });
        });
        r.get("/merit/me", auth, (req, res) => {
          const u = recalcUser(req.user._id);
          const ranked = meritList(() => true, 1e4);
          const rank = ranked.findIndex((x) => x._id === u._id) + 1 || null;
          res.json({ meritScore: u.meritScore, meritBreakdown: u.meritBreakdown, rank });
        });
        r.post("/merit/recalculate/all", ...admin, (_req, res) => {
          recalcAll();
          res.json({ message: "Merit recalculated for all users" });
        });
        r.post("/merit/recalculate/:userId", ...admin, (req, res) => {
          const u = recalcUser(req.params.userId);
          if (!u) return fail(res, 404, "User not found");
          res.json(pubUser(u));
        });
        r.get("/health", (_req, res) => res.json({ status: "ok", app: "collabxx" }));
        r.use((req, res) => fail(res, 404, `Route not found: ${req.method} ${req.originalUrl}`));
        r.use((err, _req, res, _next) => {
          if (err instanceof multer.MulterError) return fail(res, 400, err.message);
          if (err.type === "entity.parse.failed") return fail(res, 400, "Invalid JSON");
          console.error(err);
          fail(res, 500, "Server error");
        });
        return { router: r, pubUser, popMessage, verify: (tok) => verifyToken(tok, secret), isMember };
      };
    }
  });

  // server/realtime.js
  var require_realtime = __commonJS({
    "server/realtime.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      module.exports = function attachRealtime2(io, { db, verify, popMessage, isMember }) {
        const online = /* @__PURE__ */ new Map();
        io.use((socket, next) => {
          const body = verify(socket.handshake.auth?.token);
          const user = body && db.users.byId(body.id);
          if (!user || user.isActive === false) return next(new Error("Not authorized"));
          socket.data.userId = user._id;
          next();
        });
        io.on("connection", (socket) => {
          const uid = socket.data.userId;
          const me = () => db.users.byId(uid);
          socket.join(`user:${uid}`);
          online.set(uid, (online.get(uid) || 0) + 1);
          if (online.get(uid) === 1) socket.broadcast.emit("user:online", { userId: uid });
          socket.on("users:online", () => socket.emit("users:online", [...online.keys()]));
          socket.on("project:join", (projectId) => {
            const p = db.projects.byId(projectId);
            if (p && isMember(p, uid)) socket.join(`project:${p._id}`);
          });
          socket.on("project:leave", (projectId) => socket.leave(`project:${projectId}`));
          socket.on("hackathon:join", (id) => db.hackathons.byId(id) && socket.join(`hackathon:${id}`));
          socket.on("hackathon:leave", (id) => socket.leave(`hackathon:${id}`));
          socket.on("message:send", (payload = {}) => {
            const { projectId, content, type = "text", fileUrl = null, fileName = null } = payload;
            const p = db.projects.byId(projectId);
            const text = String(content || "").trim();
            if (!p || !isMember(p, uid) || !text && !fileUrl) return;
            const msg = db.messages.insert({
              project: p._id,
              sender: uid,
              content: text.slice(0, 5e3),
              type: ["text", "file", "image"].includes(type) ? type : "text",
              fileUrl,
              fileName
            });
            io.to(`project:${p._id}`).emit("message:new", popMessage(msg));
          });
          socket.on("typing:start", ({ projectId } = {}) => {
            const u = me();
            if (u) socket.to(`project:${projectId}`).emit("typing:start", { userId: uid, userName: u.name, avatar: u.avatar });
          });
          socket.on("typing:stop", ({ projectId } = {}) => socket.to(`project:${projectId}`).emit("typing:stop", { userId: uid }));
          socket.on("disconnect", () => {
            const n = (online.get(uid) || 1) - 1;
            if (n <= 0) {
              online.delete(uid);
              io.emit("user:offline", { userId: uid });
            } else online.set(uid, n);
          });
        });
      };
    }
  });

  // server/seed.js
  var require_seed = __commonJS({
    "server/seed.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var fs2 = require_fs();
      var path = require_path();
      var { hashPassword } = require_security();
      var day = 864e5;
      var at = (offsetDays, hour = 10) => {
        const d = new Date(Date.now() + offsetDays * day);
        d.setHours(hour, 0, 0, 0);
        return d.toISOString();
      };
      module.exports = function seed2(db, uploadsDir, basePath = "") {
        for (const c of ["users", "universities", "waitlist", "projects", "tasks", "messages", "files", "hackathons", "teams", "submissions", "scores"])
          db[c].remove(() => true);
        const uni = (name, domain, location, maxStudents, description) => db.universities.insert({ name, domain, location, maxStudents, currentStudentCount: 0, description, logo: null, isActive: true, createdAt: at(-120) });
        const tech = uni("Riverside Institute of Technology", "rit.edu", "Bengaluru, India", 200, "Engineering and computer science campus.");
        const city = uni("Metro City University", "mcu.edu", "Hyderabad, India", 150, "Arts, science and commerce.");
        const small = uni("Northfield College", "northfield.edu", "Pune, India", 3, "Small college: at capacity, so new sign-ups join the waitlist.");
        const blank = { projectCompletions: 0, tasksCompleted: 0, hackathonParticipations: 0, hackathonWins: 0 };
        const user = (name, email, password, role, university, skills, bio, daysAgo) => db.users.insert({
          name,
          email,
          password: hashPassword(password),
          role,
          avatar: null,
          bio,
          skills,
          university: university ? university._id : null,
          waitlistStatus: "approved",
          isActive: true,
          meritScore: 0,
          meritBreakdown: { ...blank },
          createdAt: at(-daysAgo)
        });
        const admin = user("Platform Admin", "admin@collabxx.dev", "admin123", "admin", null, [], "Keeps Collabxx running.", 110);
        const tameem = user("Tameem Khan", "tameem@collabxx.dev", "demo123", "student", tech, ["Go", "Node.js", "React", "MongoDB", "Socket.io"], "Backend developer. I like building real-time systems and APIs.", 100);
        const priya = user("Priya Sharma", "priya@collabxx.dev", "demo123", "student", tech, ["React", "Tailwind", "Figma"], "Front-end and UI design.", 90);
        const arjun = user("Arjun Mehta", "arjun@collabxx.dev", "demo123", "student", tech, ["Python", "FastAPI", "ML"], "Data and machine learning.", 85);
        const sara = user("Sara Ali", "sara@collabxx.dev", "demo123", "student", city, ["Flutter", "Firebase"], "Mobile developer.", 70);
        const rohan = user("Rohan Das", "rohan@collabxx.dev", "demo123", "student", city, ["Java", "Spring Boot", "PostgreSQL"], "Backend and databases.", 60);
        const neha = user("Neha Verma", "neha@collabxx.dev", "demo123", "student", small, ["DevOps", "Docker"], "", 40);
        const kabir = user("Kabir Rao", "kabir@collabxx.dev", "demo123", "student", small, ["C++", "DSA"], "", 38);
        const meera = user("Meera Iyer", "meera@collabxx.dev", "demo123", "student", small, ["UX research"], "", 35);
        const judge = user("Dr. Anita Rao", "judge@collabxx.dev", "judge123", "judge", null, ["Product", "Architecture"], "Industry mentor and hackathon judge.", 95);
        user("Mentor Ritu", "mentor@collabxx.dev", "demo123", "mentor", city, ["Career guidance", "System design"], "Mentor for student teams.", 80);
        const pending = db.users.insert({
          name: "Vikram Joshi",
          email: "vikram@collabxx.dev",
          password: hashPassword("demo123"),
          role: "student",
          avatar: null,
          bio: "",
          skills: ["JavaScript"],
          university: null,
          waitlistStatus: "pending",
          isActive: true,
          meritScore: 0,
          meritBreakdown: { ...blank },
          createdAt: at(-2)
        });
        db.waitlist.insert({ user: pending._id, university: small._id, status: "pending", meritScoreAtEntry: 0, adminNote: "", createdAt: at(-2) });
        for (const u of db.universities.all())
          db.universities.update(u, { currentStudentCount: db.users.count((x) => x.university === u._id) });
        const member = (u, role = "member", d = -60) => ({ user: u._id, role, joinedAt: at(d) });
        const project = (owner, title, description, tags, coverColor, status, members, pendingRequests, daysAgo, isPublic = true) => db.projects.insert({
          title,
          description,
          tags,
          coverColor,
          isPublic,
          status,
          owner: owner._id,
          members: [member(owner, "owner", -daysAgo), ...members],
          pendingRequests: pendingRequests.map((u) => u._id),
          createdAt: at(-daysAgo)
        });
        const campus = project(
          tameem,
          "Campus Connect",
          "A real-time platform that lets students find teammates, manage tasks on a Kanban board and chat with their team.",
          ["react", "nodejs", "socket.io", "mongodb"],
          "#3B82F6",
          "active",
          [member(priya), member(arjun)],
          [rohan],
          45
        );
        const ledger = project(
          tameem,
          "Expense Splitter API",
          "REST API in Go for splitting shared expenses between friends, with JWT auth and settlement suggestions.",
          ["go", "rest-api", "postgresql"],
          "#10B981",
          "completed",
          [member(rohan)],
          [],
          80
        );
        const study = project(
          priya,
          "StudyBuddy",
          "Pomodoro timer and shared study rooms for remote study sessions.",
          ["react", "firebase"],
          "#EC4899",
          "active",
          [member(sara)],
          [],
          30
        );
        project(
          arjun,
          "Placement Predictor",
          "Machine learning model that estimates placement chances from academic and skills data.",
          ["python", "ml", "fastapi"],
          "#F59E0B",
          "active",
          [],
          [],
          20
        );
        project(
          sara,
          "Campus Eats",
          "Mobile app for ordering from campus canteens with live order tracking.",
          ["flutter", "firebase"],
          "#8B5CF6",
          "completed",
          [member(rohan)],
          [],
          75
        );
        const task = (p, title, status, priority, assignee, order, due, description = "") => db.tasks.insert({ project: p._id, title, description, status, priority, assignedTo: assignee ? assignee._id : null, dueDate: due == null ? null : at(due), order, createdBy: p.owner });
        task(campus, "Design database schema", "done", "high", tameem, 0, -30, "Users, projects, tasks, messages and files.");
        task(campus, "JWT authentication", "done", "high", tameem, 1, -25);
        task(campus, "Landing page UI", "done", "medium", priya, 2, -20);
        task(campus, "Kanban drag and drop", "doing", "high", priya, 0, 3, "Persist the new order with one bulk request.");
        task(campus, "Socket.io chat with typing indicator", "doing", "medium", tameem, 1, 5);
        task(campus, "File uploads for teams", "todo", "medium", arjun, 0, 10);
        task(campus, "Email notifications", "todo", "low", null, 1, null);
        task(campus, "Write API docs", "todo", "low", tameem, 2, -1);
        task(ledger, "Settlement algorithm", "done", "high", tameem, 0, -60);
        task(ledger, "PostgreSQL migrations", "done", "medium", rohan, 1, -58);
        task(study, "Timer component", "doing", "medium", priya, 0, 4);
        task(study, "Shared rooms", "todo", "high", sara, 0, 12);
        const chat = [
          [priya, "Pushed the new landing page, can someone review?", -3, 9],
          [tameem, "Looks great! I will review it after lunch.", -3, 10],
          [arjun, "I can take the file upload task this week.", -2, 15],
          [tameem, "Perfect. Uploads are capped at 25 MB, files are stored per project.", -2, 16],
          [priya, "Drag and drop is almost done, reorder saves in one request now.", -1, 11],
          [tameem, "Nice, that keeps the board fast even with lots of tasks.", -1, 12]
        ];
        for (const [u, content, d, h] of chat) db.messages.insert({ project: campus._id, sender: u._id, content, type: "text", fileUrl: null, fileName: null, createdAt: at(d, h) });
        fs2.mkdirSync(uploadsDir, { recursive: true });
        const fname = "seed-api-notes.md";
        fs2.writeFileSync(path.join(uploadsDir, fname), "# Campus Connect API notes\n\n- Auth: JWT (Bearer token)\n- Real-time: Socket.io rooms per project\n- Files: stored per project, 25 MB limit\n");
        db.files.insert({ project: campus._id, originalName: "api-notes.md", filename: fname, url: `${basePath}/uploads/${fname}`, size: fs2.statSync(path.join(uploadsDir, fname)).size, mimeType: "text/markdown", uploadedBy: tameem._id, createdAt: at(-4) });
        const prizes = [
          { place: 1, title: "\u20B950,000 + internship interviews", description: "Winning team" },
          { place: 2, title: "\u20B925,000", description: "Runner-up" },
          { place: 3, title: "\u20B910,000", description: "Second runner-up" }
        ];
        const hack = (title, description, status, start, end, coverColor, judges) => db.hackathons.insert({
          title,
          description,
          coverColor,
          status,
          startDate: at(start),
          endDate: at(end),
          submissionDeadline: at(end, 18),
          minTeamSize: 1,
          maxTeamSize: 4,
          prizes,
          participatingUniversities: [tech._id, city._id],
          judges: judges.map((j) => j._id),
          winners: [],
          createdBy: admin._id,
          createdAt: at(start - 20)
        });
        const team = (h, name, people, hasSubmitted = false) => db.teams.insert({
          hackathon: h._id,
          name,
          leader: people[0]._id,
          members: people.map((u, i) => ({ user: u._id, role: i === 0 ? "leader" : "member", joinedAt: h.startDate })),
          invites: [],
          hasSubmitted
        });
        const submit = (h, t, title, description, techStack) => db.submissions.insert({ hackathon: h._id, team: t._id, submittedBy: t.leader, title, description, repoUrl: "https://github.com/", demoUrl: "", techStack, totalScore: null, submittedAt: h.submissionDeadline });
        const score = (h, s, j, innovation, technicality, presentation, impact) => {
          const total = innovation + technicality + presentation + impact;
          db.scores.insert({ hackathon: h._id, submission: s._id, judge: j._id, scores: { innovation, technicality, presentation, impact }, total, feedback: "Solid work." });
          db.submissions.update(s, { totalScore: total, judgeCount: 1 });
        };
        const past = hack("CodeSprint 2026", "A 48-hour hackathon on tools for students.", "completed", -50, -48, "#3B82F6", [judge]);
        const t1 = team(past, "Null Pointers", [tameem, priya], true);
        const t2 = team(past, "Byte Club", [sara, rohan], true);
        score(past, submit(past, t1, "AttendEase", "Face-recognition attendance with a live dashboard.", ["Python", "OpenCV", "React"]), judge, 9, 9, 8, 9);
        score(past, submit(past, t2, "BusTrack", "Live campus bus tracking.", ["Flutter", "Node.js"]), judge, 8, 7, 8, 8);
        db.hackathons.update(past, { winners: [{ place: 1, team: t1._id }, { place: 2, team: t2._id }] });
        const judging = hack("GreenTech Challenge", "Build something that helps the planet.", "judging", -6, -1, "#10B981", [judge]);
        const t3 = team(judging, "Carbon Cutters", [arjun, rohan], true);
        const t4 = team(judging, "Leaf It To Us", [priya, sara], true);
        submit(judging, t3, "FootprintAI", "Estimates your carbon footprint from receipts.", ["Python", "FastAPI"]);
        submit(judging, t4, "ReCycle", "Find the nearest recycling point by item.", ["React", "Maps API"]);
        hack("FinTech Hack Week", "Ideas for personal finance and payments. Submissions open now.", "active", -2, 5, "#F59E0B", [judge]);
        hack("AI for Education", "Use AI to make learning better. Registration opens soon.", "upcoming", 14, 16, "#8B5CF6", []);
      };
    }
  });

  // demo/offline.js
  var require_offline = __commonJS({
    "demo/offline.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var FILES = define_PRECACHE_default;
      var CACHE = `demo-${"d0c8e3c9b752"}`;
      function offline2(base) {
        const urls = FILES.map((f) => `${base}/${f}`);
        const shell = `${base}/index.html`;
        self.addEventListener("install", (e) => {
          e.waitUntil(caches.open(CACHE).then((c) => c.addAll(urls)).then(() => self.skipWaiting()));
        });
        self.addEventListener("activate", (e) => {
          e.waitUntil(
            caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("demo-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
          );
        });
        const fromCache2 = async (request) => await caches.match(request, { ignoreSearch: true }) || fetch(request);
        const page2 = async () => await caches.match(shell) || fetch(shell);
        return { fromCache: fromCache2, page: page2 };
      }
      module.exports = offline2;
    }
  });

  // demo/sw.js
  init_define_PRECACHE();
  init_process();
  var fs = require_fs();
  var express = require_express();
  var { createDb } = require_db();
  var { loadSecret } = require_security();
  var createApi = require_api();
  var attachRealtime = require_realtime();
  var seed = require_seed();
  var offline = require_offline();
  var BASE = new URL(self.registration.scope).pathname.replace(/\/$/, "");
  var COLLECTIONS = ["users", "universities", "waitlist", "projects", "tasks", "messages", "files", "hackathons", "teams", "submissions", "scores"];
  var app = null;
  var { fromCache, page } = offline(BASE);
  function createIoServer() {
    const sockets = /* @__PURE__ */ new Map();
    const rooms = /* @__PURE__ */ new Map();
    const middleware = [];
    const handlers = {};
    const deliver = (s, event, args) => s && self.clients.get(s.clientId).then((c) => c && c.postMessage({ __io: 1, sid: s.id, event, args }));
    const roomMembers = (room) => [...rooms.get(room) || []].map((id) => sockets.get(id)).filter(Boolean);
    const io = {
      use: (fn) => middleware.push(fn),
      on: (ev, fn) => handlers[ev] = fn,
      emit: (ev, ...args) => sockets.forEach((s) => deliver(s, ev, args)),
      to: (room) => ({ emit: (ev, ...args) => roomMembers(room).forEach((s) => deliver(s, ev, args)) }),
      known: (sid) => sockets.has(sid),
      connect(clientId, sid, auth) {
        const listeners = {};
        const s = {
          id: sid,
          clientId,
          handshake: { auth: auth || {} },
          data: {},
          rooms: /* @__PURE__ */ new Set(),
          on: (ev, fn) => listeners[ev] = fn,
          emit: (ev, ...args) => deliver(s, ev, args),
          join: (r) => {
            s.rooms.add(r);
            if (!rooms.has(r)) rooms.set(r, /* @__PURE__ */ new Set());
            rooms.get(r).add(sid);
          },
          leave: (r) => {
            s.rooms.delete(r);
            rooms.get(r)?.delete(sid);
          },
          to: (room) => ({ emit: (ev, ...args) => roomMembers(room).filter((x) => x.id !== sid).forEach((x) => deliver(x, ev, args)) }),
          broadcast: { emit: (ev, ...args) => sockets.forEach((x) => x.id !== sid && deliver(x, ev, args)) },
          _listeners: listeners
        };
        let i = 0;
        const next = (err) => {
          if (err) return deliver(s, "connect_error", [{ message: err.message }]);
          const mw = middleware[i++];
          if (mw) return mw(s, next);
          sockets.set(sid, s);
          deliver(s, "connect", []);
          handlers.connection && handlers.connection(s);
        };
        next();
      },
      event(sid, ev, args) {
        const s = sockets.get(sid);
        const fn = s && s._listeners[ev];
        if (fn) fn(...args || []);
      },
      disconnect(sid) {
        const s = sockets.get(sid);
        if (!s) return;
        sockets.delete(sid);
        s.rooms.forEach((r) => rooms.get(r)?.delete(sid));
        s._listeners.disconnect && s._listeners.disconnect("client namespace disconnect");
      }
    };
    return io;
  }
  async function boot() {
    await fs.__load("collabxx-demo");
    const db = createDb("/data/db.json", COLLECTIONS);
    if (db.users.count() === 0) {
      seed(db, "/data/uploads", BASE);
      db.flush();
    }
    const io = createIoServer();
    const api = createApi({ db, secret: loadSecret("/data"), uploadsDir: "/data/uploads", io, basePath: BASE });
    attachRealtime(io, { db, ...api });
    app = { api, io, db };
  }
  var ready = boot();
  async function reset() {
    await ready;
    app.db.flush();
    await fs.__wipe();
    ready = boot();
    await ready;
    await fs.__persist();
  }
  async function handleApi(request, url) {
    await ready;
    const req = {
      method: request.method,
      path: url.pathname.slice(BASE.length + 4) || "/",
      originalUrl: url.pathname.slice(BASE.length) + url.search,
      query: Object.fromEntries(url.searchParams),
      headers: Object.fromEntries([...request.headers].map(([k, v]) => [k.toLowerCase(), v])),
      params: {},
      body: {}
    };
    const type = req.headers["content-type"] || "";
    try {
      if (type.includes("application/json")) {
        const text = await request.text();
        req.body = text ? JSON.parse(text) : {};
      } else if (type.includes("multipart/form-data")) {
        const form = await request.formData();
        req._files = [];
        for (const [k, v] of form.entries()) {
          if (typeof v === "string") req.body[k] = v;
          else req._files.push({ fieldname: k, originalname: v.name, mimetype: v.type || "application/octet-stream", size: v.size, buffer: new Uint8Array(await v.arrayBuffer()) });
        }
      }
    } catch {
      return new Response(JSON.stringify({ message: "Invalid request body" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    const res = express.createResponse(BASE);
    const response = await app.api.router.handle(req, res);
    fs.__persist();
    return response;
  }
  async function serveUpload(pathname) {
    await ready;
    const name = decodeURIComponent(pathname.slice(BASE.length + "/uploads/".length));
    const data = fs.__get(`/data/uploads/${name}`);
    if (data == null) return new Response("Not found", { status: 404 });
    const f = app.db.files.findOne((x) => x.filename === name);
    return new Response(data, { headers: { "Content-Type": f && f.mimeType || "application/octet-stream" } });
  }
  self.addEventListener("fetch", (e) => {
    const url = new URL(e.request.url);
    if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE + "/")) return;
    const p = url.pathname;
    if (p.startsWith(BASE + "/api/")) return e.respondWith(handleApi(e.request, url));
    if (p.startsWith(BASE + "/uploads/")) return e.respondWith(serveUpload(p));
    if (e.request.method !== "GET" || p === BASE + "/sw.js") return;
    if (e.request.mode === "navigate" && !/\.[a-z0-9]+$/i.test(p)) return e.respondWith(page());
    e.respondWith(fromCache(e.request));
  });
  self.addEventListener("message", (e) => {
    const m = e.data || {};
    const clientId = e.source && e.source.id;
    e.waitUntil(
      (async () => {
        if (m.type === "claim") return self.clients.claim();
        if (m.type === "reset") {
          await reset();
          return e.source && e.source.postMessage({ type: "reset:done" });
        }
        if (!m.__io) return;
        await ready;
        const io = app.io;
        if (m.type === "connect") return io.connect(clientId, m.sid, m.auth);
        if (!io.known(m.sid)) return e.source && e.source.postMessage({ __io: 1, sid: m.sid, event: "__reconnect" });
        if (m.type === "emit") io.event(m.sid, m.event, m.args);
        else if (m.type === "disconnect") io.disconnect(m.sid);
        await fs.__persist();
      })()
    );
  });
})();
