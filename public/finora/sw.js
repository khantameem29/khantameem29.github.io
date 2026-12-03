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
      define_PRECACHE_default = ["assets/index-CCw4m_Oo.css", "assets/index-CWGgP7SZ-theme.js", "assets/light-theme.css", "boot.js", "icon.png", "index.html", "manifest.webmanifest"];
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
            return finish(new Response(body, { status: res.statusCode }));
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
      var newId = () => crypto.randomUUID();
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
          byId: (id) => id == null ? void 0 : data[name].find((d) => d.id === String(id)),
          insert(doc) {
            const now = (/* @__PURE__ */ new Date()).toISOString();
            const d = { id: newId(), ...doc, created_at: doc.created_at || now, updated_at: now };
            data[name].push(d);
            save();
            return d;
          },
          update(doc, patch = {}) {
            Object.assign(doc, patch, { updated_at: (/* @__PURE__ */ new Date()).toISOString() });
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

  // server/insights.js
  var require_insights = __commonJS({
    "server/insights.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var money = (n) => Math.round(Number(n || 0) * 100) / 100;
      var dayKey = (d) => new Date(d).toISOString().slice(0, 10);
      var monthKey = (d) => new Date(d).toISOString().slice(0, 7);
      var sum = (list) => money(list.reduce((n, t) => n + Number(t.amount), 0));
      function lastMonths(count, from = /* @__PURE__ */ new Date()) {
        const out = [];
        for (let i = count - 1; i >= 0; i--) out.push(new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() - i, 1)).toISOString().slice(0, 7));
        return out;
      }
      function cashflow(txns, months = 12) {
        return lastMonths(months).map((month) => {
          const inMonth = txns.filter((t) => monthKey(t.date) === month);
          const income = sum(inMonth.filter((t) => t.type === "INCOME"));
          const expense = sum(inMonth.filter((t) => t.type === "EXPENSE"));
          return { month, income, expense, net: money(income - expense) };
        });
      }
      function categoryBreakdown(txns, categories, month) {
        const exp = txns.filter((t) => t.type === "EXPENSE" && monthKey(t.date) === month);
        const total = sum(exp);
        const by = /* @__PURE__ */ new Map();
        for (const t of exp) by.set(t.category_id, (by.get(t.category_id) || 0) + Number(t.amount));
        return [...by.entries()].map(([id, amount]) => {
          const c = categories.find((x) => x.id === id) || { name: "Other", icon: "\u{1F4E6}" };
          return { category_id: id, name: c.name, icon: c.icon, amount: money(amount), percentage: total ? Math.round(amount / total * 1e3) / 10 : 0 };
        }).sort((a, b) => b.amount - a.amount);
      }
      function trends(txns, categories, months = 6) {
        const out = [];
        for (const month of lastMonths(months))
          for (const row of categoryBreakdown(txns, categories, month)) out.push({ month, category: row.name, amount: row.amount });
        return out;
      }
      function heatmap(txns, year = (/* @__PURE__ */ new Date()).getUTCFullYear()) {
        const by = /* @__PURE__ */ new Map();
        for (const t of txns)
          if (t.type === "EXPENSE" && new Date(t.date).getUTCFullYear() === year) by.set(dayKey(t.date), (by.get(dayKey(t.date)) || 0) + Number(t.amount));
        return [...by.entries()].sort().map(([date, amount]) => ({ date, amount: money(amount) }));
      }
      function savingsRate(txns, days = 30) {
        const since = Date.now() - days * 864e5;
        const recent = txns.filter((t) => new Date(t.date).getTime() >= since);
        const income = sum(recent.filter((t) => t.type === "INCOME"));
        const expense = sum(recent.filter((t) => t.type === "EXPENSE"));
        return { income, expense, rate: income > 0 ? (income - expense) / income : 0 };
      }
      function budgetAdherence(txns, budgets, month = monthKey(/* @__PURE__ */ new Date())) {
        const active = budgets.filter((b) => b.month === month);
        if (!active.length) return null;
        const within = active.filter((b) => {
          const spent = sum(txns.filter((t) => t.type === "EXPENSE" && t.category_id === b.category_id && monthKey(t.date) === month));
          return spent <= Number(b.amount);
        });
        return within.length / active.length;
      }
      function healthScore(txns, budgets, dailyLimit) {
        const { income, expense, rate } = savingsRate(txns);
        const savingsPts = Math.max(0, Math.min(1, rate / 0.3)) * 50;
        const adherence = budgetAdherence(txns, budgets);
        const budgetPts = adherence == null ? 12.5 : adherence * 25;
        const daily = dailyExpenses(txns);
        let ok = 0;
        for (let i = 0; i < 30; i++) if ((daily.get(dayKey(Date.now() - i * 864e5)) || 0) <= dailyLimit) ok++;
        const disciplinePts = ok / 30 * 25;
        const score = Math.round(savingsPts + budgetPts + disciplinePts);
        return {
          score,
          grade: score >= 80 ? "Excellent" : score >= 60 ? "Good" : score >= 40 ? "Fair" : "Needs work",
          savings_pct: (Math.round(rate * 1e3) / 1e3).toFixed(3),
          income_30d: income,
          expense_30d: expense,
          budget_adherence: adherence,
          breakdown: { savings: Math.round(savingsPts), budgets: Math.round(budgetPts), discipline: Math.round(disciplinePts) }
        };
      }
      function dailyExpenses(txns) {
        const m = /* @__PURE__ */ new Map();
        for (const t of txns) if (t.type === "EXPENSE") m.set(dayKey(t.date), (m.get(dayKey(t.date)) || 0) + Number(t.amount));
        return m;
      }
      function streak(txns, test) {
        if (!txns.length) return { current: 0, longest: 0 };
        const daily = dailyExpenses(txns);
        const first = new Date(Math.min(...txns.map((t) => new Date(t.date).getTime())));
        let run = 0;
        let longest = 0;
        for (let d = new Date(dayKey(first)); d <= /* @__PURE__ */ new Date(); d = new Date(d.getTime() + 864e5)) {
          run = test(daily.get(dayKey(d)) || 0) ? run + 1 : 0;
          longest = Math.max(longest, run);
        }
        return { current: run, longest };
      }
      function streaks(txns, dailyLimit) {
        return {
          no_spend: streak(txns, (spent) => spent === 0),
          saving: streak(txns, (spent) => spent <= dailyLimit),
          daily_spend_limit: dailyLimit
        };
      }
      var PERSONALITIES = {
        SAVER: "You consistently keep a large share of your income. Consider putting idle savings to work in investments.",
        BALANCED: "You balance enjoying today with saving for tomorrow. Small cuts in your top category could push you further.",
        SPENDER: "Most of your income goes out each month. Setting budgets for your top categories is the quickest win.",
        IMPULSIVE: "Many small, frequent purchases add up for you. Try a daily limit and a 24-hour rule for non-essentials.",
        NEWCOMER: "Add a few weeks of transactions and Finora will work out your spending style."
      };
      function personality(txns) {
        const { income, rate } = savingsRate(txns, 90);
        const exp = txns.filter((t) => t.type === "EXPENSE" && Date.now() - new Date(t.date).getTime() < 90 * 864e5);
        let type = "NEWCOMER";
        if (exp.length >= 5 && income > 0) {
          const small = exp.filter((t) => Number(t.amount) < 15).length / exp.length;
          if (rate >= 0.3) type = "SAVER";
          else if (small > 0.5 && rate < 0.2) type = "IMPULSIVE";
          else if (rate >= 0.1) type = "BALANCED";
          else type = "SPENDER";
        }
        return { personality: type, description: PERSONALITIES[type], savings_rate_90d: Math.round(rate * 1e3) / 10 };
      }
      function tips(txns, categories, budgets, goals, dailyLimit) {
        const out = [];
        const { rate, income } = savingsRate(txns);
        const month = monthKey(/* @__PURE__ */ new Date());
        const top = categoryBreakdown(txns, categories, month)[0];
        if (!txns.length) return { tips: ["Add your first transaction to start getting personalised insights."] };
        if (income === 0) out.push("No income recorded in the last 30 days. Add your salary so your savings rate is accurate.");
        else if (rate < 0.2) out.push(`You saved ${(rate * 100).toFixed(0)}% of your income this month. Aim for 20% by trimming one category.`);
        else out.push(`Great job: you saved ${(rate * 100).toFixed(0)}% of your income over the last 30 days.`);
        if (top) out.push(`${top.icon} ${top.name} is your biggest expense this month (${top.percentage}%). A 10% cut there saves $${(top.amount * 0.1).toFixed(2)}.`);
        const over = budgets.filter((b) => b.month === month).filter((b) => sum(txns.filter((t) => t.type === "EXPENSE" && t.category_id === b.category_id && monthKey(t.date) === month)) > Number(b.amount));
        if (over.length) out.push(`You are over budget in ${over.length} categor${over.length === 1 ? "y" : "ies"} this month. Review them before month end.`);
        else if (!budgets.some((b) => b.month === month)) out.push("Set a monthly budget for your top categories to stay in control.");
        const open = goals.filter((g) => Number(g.current_amount) < Number(g.target_amount));
        if (open.length) {
          const g = open[0];
          out.push(`You are ${Math.round(Number(g.current_amount) / Number(g.target_amount) * 100)}% of the way to "${g.name}". Automate a small weekly contribution.`);
        }
        out.push(`Your daily spending limit is $${dailyLimit}. Days under it build your saving streak.`);
        return { tips: out };
      }
      var BADGES = [
        { id: "first-step", name: "First Step", icon: "\u{1F331}", description: "Recorded your first transaction", check: (c) => c.txns.length >= 1 },
        { id: "tracker", name: "Consistent Tracker", icon: "\u{1F4D2}", description: "Recorded 50 transactions", check: (c) => c.txns.length >= 50 },
        { id: "budgeter", name: "Budget Boss", icon: "\u{1F3AF}", description: "Created your first budget", check: (c) => c.budgets.length >= 1 },
        { id: "goal-setter", name: "Dream Big", icon: "\u{1F31F}", description: "Set a savings goal", check: (c) => c.goals.length >= 1 },
        { id: "goal-crusher", name: "Goal Crusher", icon: "\u{1F3C6}", description: "Completed a savings goal", check: (c) => c.goals.some((g) => Number(g.current_amount) >= Number(g.target_amount)) },
        { id: "super-saver", name: "Super Saver", icon: "\u{1F4B0}", description: "Saved 30% or more of your income in 30 days", check: (c) => savingsRate(c.txns).rate >= 0.3 },
        { id: "no-spend-3", name: "Frugal Streak", icon: "\u{1F525}", description: "Three no-spend days in a row", check: (c) => streak(c.txns, (s) => s === 0).longest >= 3 },
        { id: "automator", name: "Automator", icon: "\u26A1", description: "Set up a recurring transaction", check: (c) => c.recurring.length >= 1 },
        { id: "net-worth", name: "Big Picture", icon: "\u{1F9ED}", description: "Tracked your net worth", check: (c) => c.netWorth.length >= 1 },
        { id: "importer", name: "Power User", icon: "\u{1F4E5}", description: "Imported transactions from a bank CSV", check: (c) => c.txns.some((t) => t.source === "import") }
      ];
      module.exports = { money, monthKey, cashflow, categoryBreakdown, trends, heatmap, healthScore, streaks, personality, tips, BADGES, sum };
    }
  });

  // server/api.js
  var require_api = __commonJS({
    "server/api.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var express2 = require_express();
      var { hashPassword, verifyPassword, signToken, verifyToken } = require_security();
      var I = require_insights();
      var FREQUENCIES = ["DAILY", "WEEKLY", "BIWEEKLY", "MONTHLY", "YEARLY"];
      var ASSET_CATEGORIES = ["Cash & Bank", "Investments", "Real Estate", "Vehicle", "Retirement", "Crypto", "Other"];
      var LIABILITY_CATEGORIES = ["Credit Card", "Student Loan", "Home Loan", "Car Loan", "Personal Loan", "Other"];
      module.exports = function createApi2({ db, secret }) {
        const r = express2.Router();
        const ACCESS_TTL = 60 * 60 * 24;
        const REFRESH_TTL = 60 * 60 * 24 * 30;
        const send = (res, data, status = 200) => res.status(status).json({ success: true, data });
        const fail = (res, status, message) => res.status(status).json({ success: false, message });
        const wrap = (fn) => (req, res, next) => {
          try {
            fn(req, res, next);
          } catch (e) {
            next(e);
          }
        };
        const positive = (v) => Number.isFinite(Number(v)) && Number(v) > 0;
        const isDate = (v) => typeof v === "string" && !Number.isNaN(new Date(v).getTime());
        const pubUser = (u) => u && { id: u.id, email: u.email, display_name: u.display_name, role: u.role, daily_spend_limit: u.daily_spend_limit, created_at: u.created_at };
        const catLite = (id) => {
          const c = db.categories.byId(id);
          return c ? { id: c.id, name: c.name, icon: c.icon, type: c.type } : null;
        };
        const withCategory = (x) => ({ ...x, category: catLite(x.category_id) });
        const mine = (coll, uid) => db[coll].find((x) => x.user_id === uid);
        const ownedOr404 = (coll, req, res, label) => {
          const x = db[coll].byId(req.params.id);
          if (!x || x.user_id !== req.user.id) return fail(res, 404, `${label} not found`), null;
          return x;
        };
        const categoryFor = (id, type) => {
          const c = db.categories.byId(id);
          if (!c) return null;
          return c.type === "BOTH" || !type || c.type === type ? c : null;
        };
        const tokens = (u) => ({
          access_token: signToken({ sub: u.id, kind: "access" }, secret, ACCESS_TTL),
          refresh_token: signToken({ sub: u.id, kind: "refresh" }, secret, REFRESH_TTL),
          token_type: "Bearer",
          expires_in: ACCESS_TTL
        });
        const auth = (req, res, next) => {
          const h = req.headers.authorization || "";
          const body = verifyToken(h.startsWith("Bearer ") ? h.slice(7) : null, secret);
          const u = body && body.kind === "access" && db.users.byId(body.sub);
          if (!u || u.is_active === false) return fail(res, 401, "Not authenticated");
          req.user = u;
          next();
        };
        const adminOnly = (req, res, next) => req.user.role === "admin" ? next() : fail(res, 403, "Admin access required");
        r.post("/auth/register", wrap((req, res) => {
          const { email, password, display_name } = req.body || {};
          const em = String(email || "").trim().toLowerCase();
          if (!/^\S+@\S+\.\S+$/.test(em)) return fail(res, 400, "Please enter a valid email");
          if (!password || String(password).length < 6) return fail(res, 400, "Password must be at least 6 characters");
          if (!display_name || String(display_name).trim().length < 2) return fail(res, 400, "Name must be at least 2 characters");
          if (db.users.findOne((u2) => u2.email === em)) return fail(res, 409, "An account with this email already exists");
          const u = db.users.insert({ email: em, password: hashPassword(password), display_name: String(display_name).trim(), role: "user", daily_spend_limit: 50, is_active: true, badges: {} });
          send(res, { ...tokens(u), user: pubUser(u) }, 201);
        }));
        r.post("/auth/login", wrap((req, res) => {
          const { email, password } = req.body || {};
          const u = db.users.findOne((x) => x.email === String(email || "").trim().toLowerCase());
          if (!u || !verifyPassword(password, u.password)) return fail(res, 401, "Invalid email or password");
          if (u.is_active === false) return fail(res, 403, "This account has been disabled");
          db.users.update(u, { last_login_at: (/* @__PURE__ */ new Date()).toISOString() });
          send(res, { ...tokens(u), user: pubUser(u) });
        }));
        r.post("/auth/refresh", wrap((req, res) => {
          const body = verifyToken(req.body?.refresh_token, secret);
          const u = body && body.kind === "refresh" && db.users.byId(body.sub);
          if (!u || u.is_active === false) return fail(res, 401, "Invalid refresh token");
          send(res, tokens(u));
        }));
        r.get("/auth/me", auth, (req, res) => send(res, pubUser(req.user)));
        r.get("/categories", auth, (req, res) => {
          send(res, db.categories.find((c) => !c.user_id || c.user_id === req.user.id).map((c) => ({ id: c.id, name: c.name, icon: c.icon, type: c.type })));
        });
        const txnInput = (b, existing = {}) => {
          const type = b.type ?? existing.type;
          if (!["INCOME", "EXPENSE"].includes(type)) return { error: "Type must be INCOME or EXPENSE" };
          const amount = b.amount ?? existing.amount;
          if (!positive(amount)) return { error: "Amount must be positive" };
          const cid = b.category_id ?? existing.category_id;
          if (!categoryFor(cid, type)) return { error: "Please choose a valid category for this type" };
          const date = b.date ?? existing.date;
          if (!isDate(date)) return { error: "Please enter a valid date" };
          return { value: { type, amount: I.money(amount), category_id: cid, date: new Date(date).toISOString().slice(0, 10), description: String(b.description ?? existing.description ?? "").slice(0, 200) } };
        };
        r.get("/transactions", auth, (req, res) => {
          const q = req.query;
          let list = mine("transactions", req.user.id);
          if (q.type) list = list.filter((t) => t.type === String(q.type).toUpperCase());
          if (q.category_id) list = list.filter((t) => t.category_id === q.category_id);
          if (q.month) list = list.filter((t) => t.date.startsWith(q.month));
          if (q.search) {
            const s = String(q.search).toLowerCase();
            list = list.filter((t) => t.description.toLowerCase().includes(s) || (catLite(t.category_id)?.name || "").toLowerCase().includes(s));
          }
          list.sort((a, b) => a.date === b.date ? a.created_at < b.created_at ? 1 : -1 : a.date < b.date ? 1 : -1);
          const limit = Math.min(1e3, Math.max(1, parseInt(q.limit, 10) || 20));
          const page2 = Math.max(1, parseInt(q.page, 10) || 1);
          const total = list.length;
          send(res, { data: list.slice((page2 - 1) * limit, page2 * limit).map(withCategory), total, page: page2, limit, totalPages: Math.max(1, Math.ceil(total / limit)) });
        });
        r.post("/transactions", auth, wrap((req, res) => {
          const { value, error } = txnInput(req.body || {});
          if (error) return fail(res, 400, error);
          send(res, withCategory(db.transactions.insert({ user_id: req.user.id, ...value, source: "manual" })), 201);
        }));
        r.post("/transactions/bulk", auth, wrap((req, res) => {
          const rows = Array.isArray(req.body?.transactions) ? req.body.transactions.slice(0, 5e3) : [];
          let imported = 0;
          const errors = [];
          rows.forEach((row, i) => {
            const cat = db.categories.byId(row.category_id);
            const type = row.type || (cat && cat.type !== "BOTH" ? cat.type : "EXPENSE");
            const { value, error } = txnInput({ ...row, type });
            if (error) return errors.push({ row: i + 1, error });
            db.transactions.insert({ user_id: req.user.id, ...value, source: "import" });
            imported++;
          });
          send(res, { imported, skipped: rows.length - imported, errors: errors.slice(0, 50) }, 201);
        }));
        r.put("/transactions/:id", auth, wrap((req, res) => {
          const t = ownedOr404("transactions", req, res, "Transaction");
          if (!t) return;
          const { value, error } = txnInput(req.body || {}, t);
          if (error) return fail(res, 400, error);
          send(res, withCategory(db.transactions.update(t, value)));
        }));
        r.delete("/transactions/:id", auth, wrap((req, res) => {
          const t = ownedOr404("transactions", req, res, "Transaction");
          if (!t) return;
          db.transactions.remove((x) => x.id === t.id);
          send(res, { id: t.id });
        }));
        r.get("/budgets", auth, (req, res) => {
          const month = req.query.month || I.monthKey(/* @__PURE__ */ new Date());
          const txns = mine("transactions", req.user.id);
          send(res, mine("budgets", req.user.id).filter((b) => b.month === month).map((b) => {
            const spent = I.sum(txns.filter((t) => t.type === "EXPENSE" && t.category_id === b.category_id && t.date.startsWith(month)));
            return { ...withCategory(b), spent, remaining: I.money(b.amount - spent) };
          }));
        });
        r.post("/budgets", auth, wrap((req, res) => {
          const { category_id, amount, month } = req.body || {};
          if (!categoryFor(category_id, "EXPENSE")) return fail(res, 400, "Please choose an expense category");
          if (!positive(amount)) return fail(res, 400, "Amount must be positive");
          if (!/^\d{4}-\d{2}$/.test(String(month || ""))) return fail(res, 400, "Month must look like 2026-12");
          const existing = db.budgets.findOne((b2) => b2.user_id === req.user.id && b2.category_id === category_id && b2.month === month);
          const b = existing ? db.budgets.update(existing, { amount: I.money(amount) }) : db.budgets.insert({ user_id: req.user.id, category_id, amount: I.money(amount), month });
          send(res, withCategory(b), existing ? 200 : 201);
        }));
        r.delete("/budgets/:id", auth, wrap((req, res) => {
          const b = ownedOr404("budgets", req, res, "Budget");
          if (!b) return;
          db.budgets.remove((x) => x.id === b.id);
          send(res, { id: b.id });
        }));
        const goalView = (g) => {
          const done = g.current_amount >= g.target_amount;
          return { ...g, progress: Math.min(100, Math.round(g.current_amount / g.target_amount * 100)), is_completed: done, status: done ? "COMPLETED" : "ACTIVE" };
        };
        r.get("/goals", auth, (req, res) => send(res, mine("goals", req.user.id).map(goalView)));
        r.post("/goals", auth, wrap((req, res) => {
          const { name, target_amount, current_amount = 0, deadline } = req.body || {};
          if (!name || !String(name).trim()) return fail(res, 400, "Goal name is required");
          if (!positive(target_amount)) return fail(res, 400, "Target must be positive");
          if (deadline && !isDate(deadline)) return fail(res, 400, "Invalid deadline");
          const g = db.goals.insert({ user_id: req.user.id, name: String(name).trim(), target_amount: I.money(target_amount), current_amount: I.money(Math.max(0, Number(current_amount) || 0)), deadline: deadline || null });
          send(res, goalView(g), 201);
        }));
        r.post("/goals/:id/contribute", auth, wrap((req, res) => {
          const g = ownedOr404("goals", req, res, "Goal");
          if (!g) return;
          if (!positive(req.body?.amount)) return fail(res, 400, "Amount must be positive");
          send(res, goalView(db.goals.update(g, { current_amount: I.money(g.current_amount + Number(req.body.amount)) })));
        }));
        r.put("/goals/:id", auth, wrap((req, res) => {
          const g = ownedOr404("goals", req, res, "Goal");
          if (!g) return;
          const b = req.body || {};
          const patch = {};
          if (typeof b.name === "string" && b.name.trim()) patch.name = b.name.trim();
          if (positive(b.target_amount)) patch.target_amount = I.money(b.target_amount);
          if (b.deadline === null || isDate(b.deadline)) patch.deadline = b.deadline;
          send(res, goalView(db.goals.update(g, patch)));
        }));
        r.delete("/goals/:id", auth, wrap((req, res) => {
          const g = ownedOr404("goals", req, res, "Goal");
          if (!g) return;
          db.goals.remove((x) => x.id === g.id);
          send(res, { id: g.id });
        }));
        const ctx = (u) => ({
          txns: mine("transactions", u.id),
          budgets: mine("budgets", u.id),
          goals: mine("goals", u.id),
          recurring: mine("recurring", u.id),
          netWorth: mine("net_worth", u.id)
        });
        const cats = () => db.categories.all();
        r.get("/habits/health-score", auth, (req, res) => {
          const c = ctx(req.user);
          send(res, I.healthScore(c.txns, c.budgets, req.user.daily_spend_limit));
        });
        r.get("/habits/personality", auth, (req, res) => send(res, I.personality(ctx(req.user).txns)));
        r.get("/habits/streaks", auth, (req, res) => send(res, I.streaks(ctx(req.user).txns, req.user.daily_spend_limit)));
        r.get("/habits/tips", auth, (req, res) => {
          const c = ctx(req.user);
          send(res, I.tips(c.txns, cats(), c.budgets, c.goals, req.user.daily_spend_limit));
        });
        r.put("/habits/daily-limit", auth, wrap((req, res) => {
          const v = req.body?.daily_spend_limit;
          if (!Number.isFinite(Number(v)) || Number(v) < 0) return fail(res, 400, "Daily limit must be zero or more");
          send(res, pubUser(db.users.update(req.user, { daily_spend_limit: I.money(v) })));
        }));
        r.get("/analytics/cashflow", auth, (req, res) => send(res, I.cashflow(ctx(req.user).txns, parseInt(req.query.months, 10) || 12)));
        r.get("/analytics/category-breakdown", auth, (req, res) => send(res, I.categoryBreakdown(ctx(req.user).txns, cats(), req.query.month || I.monthKey(/* @__PURE__ */ new Date()))));
        r.get("/analytics/trends", auth, (req, res) => send(res, I.trends(ctx(req.user).txns, cats())));
        r.get("/analytics/heatmap", auth, (req, res) => send(res, I.heatmap(ctx(req.user).txns)));
        r.get("/badges", auth, (req, res) => {
          const c = ctx(req.user);
          const earned = { ...req.user.badges || {} };
          let changed = false;
          const list = I.BADGES.map(({ check, ...b }) => {
            const has = check(c);
            if (has && !earned[b.id]) earned[b.id] = (/* @__PURE__ */ new Date()).toISOString(), changed = true;
            return { ...b, earned: has, earned_at: has ? earned[b.id] : null };
          });
          if (changed) db.users.update(req.user, { badges: earned });
          send(res, list);
        });
        r.get("/recurring", auth, (req, res) => send(res, mine("recurring", req.user.id).map(withCategory)));
        const recurringInput = (b, existing = {}) => {
          const out = {};
          const type = b.type ?? existing.type;
          if (!["INCOME", "EXPENSE"].includes(type)) return { error: "Type must be INCOME or EXPENSE" };
          out.type = type;
          if ("description" in b || !existing.id) out.description = String(b.description || "").trim();
          if (!out.description && !existing.description) return { error: "Description is required" };
          if ("amount" in b || !existing.id) {
            if (!positive(b.amount)) return { error: "Amount must be positive" };
            out.amount = I.money(b.amount);
          }
          if ("category_id" in b || !existing.id) {
            if (!categoryFor(b.category_id, type)) return { error: "Please choose a valid category" };
            out.category_id = b.category_id;
          }
          if ("frequency" in b || !existing.id) {
            if (!FREQUENCIES.includes(b.frequency)) return { error: "Invalid frequency" };
            out.frequency = b.frequency;
          }
          if ("next_run_date" in b || !existing.id) {
            if (!isDate(b.next_run_date)) return { error: "Invalid next run date" };
            out.next_run_date = new Date(b.next_run_date).toISOString();
          }
          if (typeof b.is_active === "boolean") out.is_active = b.is_active;
          return { value: out };
        };
        r.post("/recurring", auth, wrap((req, res) => {
          const { value, error } = recurringInput(req.body || {});
          if (error) return fail(res, 400, error);
          const rec = db.recurring.insert({ user_id: req.user.id, is_active: true, ...value });
          runRecurring2(db);
          send(res, withCategory(rec), 201);
        }));
        r.put("/recurring/:id", auth, wrap((req, res) => {
          const rec = ownedOr404("recurring", req, res, "Recurring transaction");
          if (!rec) return;
          const { value, error } = recurringInput(req.body || {}, rec);
          if (error) return fail(res, 400, error);
          send(res, withCategory(db.recurring.update(rec, value)));
        }));
        r.delete("/recurring/:id", auth, wrap((req, res) => {
          const rec = ownedOr404("recurring", req, res, "Recurring transaction");
          if (!rec) return;
          db.recurring.remove((x) => x.id === rec.id);
          send(res, { id: rec.id });
        }));
        const netWorthInput = (b) => {
          if (!["ASSET", "LIABILITY"].includes(b.type)) return { error: "Type must be ASSET or LIABILITY" };
          if (!b.name || !String(b.name).trim()) return { error: "Name is required" };
          const allowed = b.type === "ASSET" ? ASSET_CATEGORIES : LIABILITY_CATEGORIES;
          if (!allowed.includes(b.category)) return { error: "Invalid category" };
          if (!positive(b.value)) return { error: "Value must be positive" };
          return { value: { type: b.type, name: String(b.name).trim(), category: b.category, value: I.money(b.value) } };
        };
        r.get("/net-worth", auth, (req, res) => {
          const items = mine("net_worth", req.user.id).sort((a, b) => b.value - a.value);
          const totalAssets = I.money(items.filter((i) => i.type === "ASSET").reduce((n, i) => n + i.value, 0));
          const totalLiabilities = I.money(items.filter((i) => i.type === "LIABILITY").reduce((n, i) => n + i.value, 0));
          send(res, { items, totalAssets, totalLiabilities, netWorth: I.money(totalAssets - totalLiabilities) });
        });
        r.post("/net-worth", auth, wrap((req, res) => {
          const { value, error } = netWorthInput(req.body || {});
          if (error) return fail(res, 400, error);
          send(res, db.net_worth.insert({ user_id: req.user.id, ...value }), 201);
        }));
        r.put("/net-worth/:id", auth, wrap((req, res) => {
          const item = ownedOr404("net_worth", req, res, "Item");
          if (!item) return;
          const { value, error } = netWorthInput({ ...item, ...req.body || {} });
          if (error) return fail(res, 400, error);
          send(res, db.net_worth.update(item, value));
        }));
        r.delete("/net-worth/:id", auth, wrap((req, res) => {
          const item = ownedOr404("net_worth", req, res, "Item");
          if (!item) return;
          db.net_worth.remove((x) => x.id === item.id);
          send(res, { id: item.id });
        }));
        r.get("/admin/stats", auth, adminOnly, (_req, res) => {
          const users = db.users.find((u) => u.role !== "admin");
          const txns = db.transactions.all();
          const since = Date.now() - 30 * 864e5;
          const has = (coll) => new Set(db[coll].all().map((x) => x.user_id));
          const withTxn = has("transactions");
          const withBudget = has("budgets");
          const withGoal = has("goals");
          const counts = /* @__PURE__ */ new Map();
          for (const t of txns) counts.set(t.category_id, (counts.get(t.category_id) || 0) + 1);
          send(res, {
            totalUsers: users.length,
            totalTransactions: txns.length,
            activeUsers: new Set(txns.filter((t) => new Date(t.created_at).getTime() >= since).map((t) => t.user_id)).size,
            totalRevenue: I.sum(txns.filter((t) => t.type === "INCOME")),
            userFunnel: [
              { stage: "Signed up", count: users.length },
              { stage: "Added a transaction", count: users.filter((u) => withTxn.has(u.id)).length },
              { stage: "Created a budget", count: users.filter((u) => withBudget.has(u.id)).length },
              { stage: "Set a savings goal", count: users.filter((u) => withGoal.has(u.id)).length }
            ],
            popularCategories: [...counts.entries()].map(([id, count]) => ({ category: `${catLite(id)?.icon || ""} ${catLite(id)?.name || "Other"}`.trim(), count })).sort((a, b) => b.count - a.count)
          });
        });
        r.get("/health", (_req, res) => send(res, { status: "ok", app: "finora" }));
        r.use((req, res) => fail(res, 404, `Route not found: ${req.method} ${req.originalUrl}`));
        r.use((err, _req, res, _next) => {
          if (err.type === "entity.parse.failed") return fail(res, 400, "Invalid JSON");
          console.error(err);
          fail(res, 500, "Server error");
        });
        return r;
      };
      function runRecurring2(db) {
        const now = /* @__PURE__ */ new Date();
        let created = 0;
        for (const rec of db.recurring.all()) {
          if (!rec.is_active) continue;
          let next = new Date(rec.next_run_date);
          let guard = 0;
          while (next <= now && guard++ < 400) {
            db.transactions.insert({ user_id: rec.user_id, type: rec.type, amount: rec.amount, category_id: rec.category_id, date: next.toISOString().slice(0, 10), description: rec.description, source: "recurring", recurring_id: rec.id });
            created++;
            next = advance(next, rec.frequency);
          }
          if (guard) db.recurring.update(rec, { next_run_date: next.toISOString(), last_run_at: now.toISOString() });
        }
        return created;
      }
      function advance(d, frequency) {
        const n = new Date(d);
        if (frequency === "DAILY") n.setUTCDate(n.getUTCDate() + 1);
        else if (frequency === "WEEKLY") n.setUTCDate(n.getUTCDate() + 7);
        else if (frequency === "BIWEEKLY") n.setUTCDate(n.getUTCDate() + 14);
        else if (frequency === "YEARLY") n.setUTCFullYear(n.getUTCFullYear() + 1);
        else n.setUTCMonth(n.getUTCMonth() + 1);
        return n;
      }
      module.exports.runRecurring = runRecurring2;
      module.exports.advance = advance;
    }
  });

  // server/seed.js
  var require_seed = __commonJS({
    "server/seed.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var { hashPassword } = require_security();
      var CATEGORIES = [
        ["Salary", "\u{1F4BC}", "INCOME"],
        ["Freelance", "\u{1F4BB}", "INCOME"],
        ["Investments", "\u{1F4C8}", "INCOME"],
        ["Gifts", "\u{1F381}", "BOTH"],
        ["Food & Dining", "\u{1F354}", "EXPENSE"],
        ["Groceries", "\u{1F6D2}", "EXPENSE"],
        ["Transport", "\u{1F697}", "EXPENSE"],
        ["Rent & Housing", "\u{1F3E0}", "EXPENSE"],
        ["Utilities", "\u{1F4A1}", "EXPENSE"],
        ["Shopping", "\u{1F6CD}\uFE0F", "EXPENSE"],
        ["Entertainment", "\u{1F3AC}", "EXPENSE"],
        ["Health", "\u{1F48A}", "EXPENSE"],
        ["Education", "\u{1F4DA}", "EXPENSE"],
        ["Travel", "\u2708\uFE0F", "EXPENSE"],
        ["Subscriptions", "\u{1F4F1}", "EXPENSE"],
        ["Other", "\u{1F4E6}", "BOTH"]
      ];
      function rng(seed2) {
        let s = seed2;
        return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
      }
      module.exports = function seed2(db) {
        for (const c of ["users", "categories", "transactions", "budgets", "goals", "recurring", "net_worth"]) db[c].remove(() => true);
        const cat = {};
        for (const [name, icon, type] of CATEGORIES) cat[name] = db.categories.insert({ name, icon, type, user_id: null }).id;
        const user = (email, password, display_name, role, daysAgo) => db.users.insert({ email, password: hashPassword(password), display_name, role, daily_spend_limit: 60, is_active: true, badges: {}, created_at: new Date(Date.now() - daysAgo * 864e5).toISOString() });
        const demo = user("tameem@finora.dev", "demo123", "Tameem Khan", "user", 190);
        user("admin@finora.dev", "admin123", "Finora Admin", "admin", 200);
        const today = /* @__PURE__ */ new Date();
        const iso = (d) => d.toISOString().slice(0, 10);
        const txn = (u, type, amount, category, date, description, created_at) => db.transactions.insert({ user_id: u.id, type, amount: Math.round(amount * 100) / 100, category_id: cat[category], date: iso(date), description, source: "manual", created_at: created_at || `${iso(date)}T12:00:00.000Z` });
        const rand = rng(42);
        const start = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - 5, 1));
        const spends = [
          ["Food & Dining", 0.45, 6, 28, ["Lunch with team", "Coffee", "Pizza night", "Dinner out", "Breakfast"]],
          ["Groceries", 0.25, 20, 65, ["Weekly groceries", "Supermarket", "Fresh produce"]],
          ["Transport", 0.35, 3, 18, ["Metro card top-up", "Cab to office", "Fuel"]],
          ["Shopping", 0.07, 25, 120, ["New headphones", "Clothes", "Books order"]],
          ["Entertainment", 0.08, 10, 40, ["Movie tickets", "Concert", "Game purchase"]],
          ["Health", 0.03, 15, 60, ["Pharmacy", "Gym day pass"]]
        ];
        const recent = (d) => (today - d) / 864e5 < 2;
        const bill = (amount, category, d, note) => {
          const early = new Date(today.getTime() - 2 * 864e5);
          const moveIt = recent(d) && early.getUTCMonth() === d.getUTCMonth();
          txn(demo, "EXPENSE", amount, category, moveIt ? early : d, note);
        };
        for (let d = new Date(start); d <= today; d = new Date(d.getTime() + 864e5)) {
          const dom = d.getUTCDate();
          if (dom === 1) {
            txn(demo, "INCOME", 4200, "Salary", d, "Monthly salary");
            bill(1100, "Rent & Housing", d, "Apartment rent");
          }
          if (dom === 5) bill(85 + rand() * 30, "Utilities", d, "Electricity & internet");
          if (dom === 8) bill(15.99, "Subscriptions", d, "Music + video streaming");
          if (dom === 15 && rand() < 0.7) txn(demo, "INCOME", 300 + rand() * 600, "Freelance", d, "Freelance API project");
          if (dom === 20) bill(49, "Education", d, "Online course");
          if (dom === 25 && rand() < 0.5) txn(demo, "INCOME", 40 + rand() * 80, "Investments", d, "Dividend payout");
          if (recent(d)) continue;
          for (const [category, p, lo, hi, notes] of spends)
            if (rand() < p) txn(demo, "EXPENSE", lo + rand() * (hi - lo), category, d, notes[Math.floor(rand() * notes.length)]);
        }
        const trip = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - 2, 12));
        txn(demo, "EXPENSE", 640, "Travel", trip, "Weekend trip to Goa");
        txn(demo, "INCOME", 150, "Gifts", new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - 1, 18)), "Birthday gift");
        const month = (offset) => new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + offset, 1)).toISOString().slice(0, 7);
        for (const m of [month(-1), month(0)])
          for (const [category, amount] of [["Food & Dining", 220], ["Groceries", 260], ["Transport", 120], ["Shopping", 150], ["Entertainment", 80]])
            db.budgets.insert({ user_id: demo.id, category_id: cat[category], amount, month: m });
        const inDays = (n) => iso(new Date(Date.now() + n * 864e5));
        db.goals.insert({ user_id: demo.id, name: "Emergency fund", target_amount: 5e3, current_amount: 3150, deadline: inDays(150) });
        db.goals.insert({ user_id: demo.id, name: "New laptop", target_amount: 1400, current_amount: 1400, deadline: inDays(-10) });
        db.goals.insert({ user_id: demo.id, name: "Japan trip", target_amount: 3e3, current_amount: 650, deadline: inDays(300) });
        const firstOfNext = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 1, 9)).toISOString();
        db.recurring.insert({ user_id: demo.id, type: "INCOME", description: "Monthly salary", amount: 4200, category_id: cat.Salary, frequency: "MONTHLY", next_run_date: firstOfNext, is_active: true });
        db.recurring.insert({ user_id: demo.id, type: "EXPENSE", description: "Apartment rent", amount: 1100, category_id: cat["Rent & Housing"], frequency: "MONTHLY", next_run_date: firstOfNext, is_active: true });
        db.recurring.insert({ user_id: demo.id, type: "EXPENSE", description: "Gym membership", amount: 30, category_id: cat.Health, frequency: "MONTHLY", next_run_date: firstOfNext, is_active: false });
        for (const [type, name, category, value] of [
          ["ASSET", "Savings account", "Cash & Bank", 6200],
          ["ASSET", "Index fund", "Investments", 4800],
          ["ASSET", "Retirement fund", "Retirement", 2100],
          ["ASSET", "Bike", "Vehicle", 900],
          ["LIABILITY", "Credit card", "Credit Card", 420],
          ["LIABILITY", "Education loan", "Student Loan", 3500]
        ]) db.net_worth.insert({ user_id: demo.id, type, name, category, value });
        const r2 = rng(7);
        ["Aisha Patel", "Rahul Nair", "Sneha Gupta", "Dev Malhotra", "Zara Khan"].forEach((name, i) => {
          const u = user(`${name.split(" ")[0].toLowerCase()}@finora.dev`, "demo123", name, "user", 20 + i * 15);
          if (i === 4) return;
          for (let k = 0; k < 8 + i * 3; k++) {
            const d = new Date(Date.now() - Math.floor(r2() * 40) * 864e5);
            const [category] = spends[Math.floor(r2() * spends.length)];
            txn(u, "EXPENSE", 5 + r2() * 60, category, d, "Expense");
          }
          txn(u, "INCOME", 2500 + i * 300, "Salary", new Date(Date.now() - 10 * 864e5), "Salary");
          if (i < 3) db.budgets.insert({ user_id: u.id, category_id: cat["Food & Dining"], amount: 200, month: month(0) });
          if (i < 2) db.goals.insert({ user_id: u.id, name: "Savings", target_amount: 2e3, current_amount: 300, deadline: null });
        });
      };
    }
  });

  // demo/offline.js
  var require_offline = __commonJS({
    "demo/offline.js"(exports, module) {
      init_define_PRECACHE();
      init_process();
      var FILES = define_PRECACHE_default;
      var CACHE = `demo-${"978c264f471c"}`;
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
  var { runRecurring } = require_api();
  var seed = require_seed();
  var offline = require_offline();
  var BASE = new URL(self.registration.scope).pathname.replace(/\/$/, "");
  var COLLECTIONS = ["users", "categories", "transactions", "budgets", "goals", "recurring", "net_worth"];
  var app = null;
  var { fromCache, page } = offline(BASE);
  async function boot() {
    await fs.__load("finora-demo");
    const db = createDb("/data/db.json", COLLECTIONS);
    if (db.users.count() === 0) {
      seed(db);
      db.flush();
    }
    runRecurring(db);
    app = { router: createApi({ db, secret: loadSecret("/data") }), db };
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
    try {
      const text = await request.text();
      req.body = text ? JSON.parse(text) : {};
    } catch {
      return new Response(JSON.stringify({ success: false, message: "Invalid JSON" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    const res = express.createResponse(BASE);
    const response = await app.router.handle(req, res);
    fs.__persist();
    return response;
  }
  self.addEventListener("fetch", (e) => {
    const url = new URL(e.request.url);
    if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE + "/")) return;
    const p = url.pathname;
    if (p.startsWith(BASE + "/api/")) return e.respondWith(handleApi(e.request, url));
    if (e.request.method !== "GET" || p === BASE + "/sw.js") return;
    if (e.request.mode === "navigate" && !/\.[a-z0-9]+$/i.test(p)) return e.respondWith(page());
    e.respondWith(fromCache(e.request));
  });
  self.addEventListener("message", (e) => {
    const m = e.data || {};
    e.waitUntil(
      (async () => {
        if (m.type === "claim") return self.clients.claim();
        if (m.type === "reset") {
          await reset();
          if (e.source) e.source.postMessage({ type: "reset:done" });
        }
      })()
    );
  });
})();
