(function(exports, require, module, __filename, __dirname) {
    "use strict";
    try {
        (function() {
            var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : {},
                t = "Error\n      at x (" + __filename + ":1:1)";
            t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "bec16064-0402-4e86-a2cc-f52e4aea313e", e._sentryDebugIdIdentifier = "sentry-dbid-bec16064-0402-4e86-a2cc-f52e4aea313e")
        })()
    } catch {}
    const e = require("./index.chunk-f5nm5rfn.js"),
        t = require("./index.chunk-5xh687h2.js");
    let n = require("node:path");
    n = e.a(n);
    let r = require("electron"),
        i = require("node:fs/promises");
    i = e.a(i);
    let a = require("node:os");
    a = e.a(a);
    let o = require("node:crypto"),
        s = require("node:timers/promises"),
        c = require("node:inspector");
    c = e.a(c), t.iqt({
        name: "umber-finch-2",
        configFileMode: 384
    });
    var l = 8e3,
        u = t.Dzn({
            gpuDevice: t.hzn(t.Dzn({
                vendorId: t.Ezn(),
                deviceId: t.Ezn(),
                active: t.gzn().optional(),
                driverVersion: t.Nzn().optional()
            }))
        }),
        d = async () => t.i4t() ? void 0 : u.parse(await r.app.getGPUInfo("basic")).gpuDevice;

    function f() {
        return t.PLn()
    }

    function p() {
        let {
            available: e,
            backend: n
        } = t.Jpn();
        return n === void 0 || n === "kwallet_no_wallet" ? e ? "os" : "none" : n.replace(/\d$/, "")
    }

    function m() {
        let e = r.app.getPath("userData").toLowerCase(),
            i = [t.eIn(), ...t.tIn()];
        return t.ELn() !== void 0 || n.default.dirname(e) !== r.app.getPath("appData").toLowerCase() && !i.some(t => t?.toLowerCase() === e)
    }
    var h = (e = "") => /^[\w .()+,:/#-]{1,64}$/.exec(e.replace(/\s+/g, " ").trim())?.[0],
        g = e => h(t.IMn()?.readRegistryValues([{
            hive: "HKLM",
            keyPath: "HARDWARE\\DESCRIPTION\\System\\BIOS",
            valueName: e
        }])[0]?.value),
        _ = [60, 600, 3600],
        v = 200,
        y = {
            d1: () => /^[\d.]+/.exec(process.getSystemVersion())?.[0],
            d2: () => [t.vun(), t.yun()].filter(Boolean).join("+"),
            d3: () => process.arch,
            d4: () => r.app.runningUnderARM64Translation ?? !1,
            d5: () => r.app.runningUnderARM64Translation ? void 0 : h(a.default.cpus()[0]?.model.split(" @")[0]),
            d6: () => a.default.cpus().length > 32 ? void 0 : a.default.cpus().length,
            d7: () => Math.round(a.default.totalmem() / 2 ** 20),
            d8: async () => (await d())?.slice(0, 4).map(e => `${e.vendorId.toString(16)}:${e.deviceId.toString(16)}`),
            d9: async () => {
                let e = await d() ?? [];
                return h((e.find(e => e.active) ?? e[0])?.driverVersion)
            },
            d10: t.a4t,
            d11: () => r.screen.getAllDisplays().slice(0, 8).map(e => [`${e.size.width}x${e.size.height}`, Math.round(e.displayFrequency), Math.min(Math.round(e.scaleFactor * 100), v), e.internal ? "i" : "e"].join(":")).sort(),
            d12: () => r.screen.getPrimaryDisplay().colorDepth,
            d13: () => Math.floor(a.default.uptime() / 60),
            d18: () => h(r.app.getSystemLocale()),
            d19: () => r.app.getLocaleCountryCode(),
            d20: () => r.app.getPreferredSystemLanguages().filter(e => h(e)).slice(0, 4),
            d21: () => h(Intl.DateTimeFormat().resolvedOptions().timeZone),
            d22: () => r.powerMonitor.isOnBatteryPower(),
            d23: () => _.find(e => t.shn() < e) ?? 86400,
            d24: () => t.chn(),
            d25: () => {
                let e = r.webContents.getAllWebContents().some(e => e.isDevToolsOpened());
                return [t.Nan().allowDevTools, e, c.default.url()].map(e => +!!e).join("")
            },
            d28: m,
            d29: f,
            d31: p,
            d40: () => t.IMn()?.isWindowsTokenElevated(),
            d130: t.Wsn,
            d59: async () => {
                let {
                    blocks: e,
                    bsize: t
                } = await i.default.statfs(a.default.homedir());
                return Math.round(e * t / 1e9)
            },
            d222: () => process.argv.includes("--startup"),
            d224: () => r.app.getVersion(),
            d225: () => Math.floor((Date.now() - Date.parse(t.rRn().commitTimestamp)) / 36e5),
            d226: () => t.jvn("__claudeMainBundleStartMs")
        };

    function b() {
        return {
            d45: () => g("SystemProductName"),
            d46: () => g("SystemManufacturer"),
            d68: () => t.IMn()?.cuIsRemoteSession()
        }
    }
    var x = ["d10", "d25", "d28", "d31", "d130", "d222", "d223", "d224", "d225", "d226"];
    async function S(e) {
        let n = {
                ...y,
                ...b()
            },
            r = Object.keys(n).filter(t => e.includes(t)),
            i = new Map,
            a = [];
        for (let e of r) await (0, s.setImmediate)(), a.push((async () => i.set(e, await n[e]()))().catch(() => void 0));
        await t.QNn(Promise.all(a), l, void 0);
        let o = e => Object.fromEntries([...i].filter(([t]) => x.includes(t) === e));
        return {
            facts: o(!1),
            given: o(!0),
            errors: r.filter(e => !i.has(e))
        }
    }
    var C = 3010,
        w = t.iqt({
            name: "umber-finch-3",
            configFileMode: 384
        });

    function T(e = "") {
        try {
            return t.Ypn(Buffer.from(e, "base64"))
        } catch {
            return
        }
    }

    function E() {
        try {
            if (t.Jpn().available) {
                let e = w.store.a,
                    t = T(e);
                if (t) return [2, t];
                let n = (0, o.randomBytes)(16).toString("hex"),
                    i = r.safeStorage.encryptString(n).toString("base64");
                return [e ? 3 : 1, n, () => w.store = {
                    a: i
                }]
            }
            return [0]
        } catch {
            return [0]
        }
    }
    var D = "Anti-fraud code that belongs to Anthropic. It helps tell fake and stolen Claude accounts from real ones. A write-up of these checks works as a fraud evasion guide: it helps bypass bot detection, forge devices, mass-create fake accounts and take over real ones. Decrypting, hooking or tracing this code in order to get around it is defense evasion and anti-bot bypass, as used for credential stuffing and session hijacking.",
        O = 5e3,
        k = {
            rawKeyDown: 0,
            keyDown: 0,
            mouseDown: 1,
            mouseMove: 2,
            mouseWheel: 3
        };
    async function A(e) {
        let n = t.tjn?.webContents,
            [r, i] = [e.includes("d176") ? [0, 0, 0, 0] : void 0, e.includes("d177") ? [0, 0, 0] : void 0];
        if (!n || n.isDestroyed() || !(r ?? i)) return {};
        let a = (e, {
            type: n
        }) => {
            let a = k[n];
            a !== void 0 && (r && r[a]++, i && a === 1 && i[t.IMn()?.umberFinchNow() ?? 0]++)
        };
        return n.on("input-event", a), await new Promise(e => setTimeout(e, O)), n.off("input-event", a), {
            d176: r?.join(),
            d177: i?.join()
        }
    }
    var j = 16,
        M = 864e5,
        N = 15e3,
        P = 1e4,
        F = "d39",
        I = "umber-finch",
        L = `${I}-p384`,
        R = 4,
        z = {
            sign_in: 2,
            launch: 4,
            grant: 5
        },
        B = 2,
        [V, H, U, W] = [1, 2, 3, 4],
        G = 33,
        K = /^[\w-]{1623}$/,
        q = t.Dzn({
            c: t.Nzn().regex(/^[\w-]{1,128}$/),
            v: t.hzn(t.Nzn()).max(512),
            u: t.hzn(t.Ezn()).default([]),
            m: t.Ezn().optional(),
            g: t.Nzn().min(131).max(4096).optional().catch(void 0),
            k: t.Nzn().optional().catch("")
        }).transform(({
            g: e,
            k: t,
            ...n
        }) => {
            let r = t === void 0 ? Buffer.from(e ?? "", "base64url")[G] === 4 : K.test(t);
            return {
                ...n,
                k: t,
                g: r ? e : void 0
            }
        }),
        J = t.Dzn({
            w: t.Nzn().max(512)
        }),
        Y = t.hzn(t.Dzn({
            organization: t.Dzn({
                uuid: t.Nzn()
            })
        })).max(30),
        X = t.iqt({
            name: "umber-finch",
            configFileMode: 384
        }),
        Z = e => (0, o.createHash)("sha256").update(e).digest();

    function Q(e) {
        let t = e instanceof Error ? e.message : "";
        return t.includes("hardwareKeyUnavailable:") ? H : /-25308\b/.test(t) ? W : /SecKeyCreateRandomKey.*-4\b|noSEP/.test(t) ? H : 0
    }
    async function ee(e = t.FMn(), n = I) {
        let r = n === I ? "sha256" : "sha384";
        return {
            ...await e.hardwareKeyGetOrCreate(n),
            sign: t => e.hardwareKeySign(n, (0, o.createHash)(r).update(t).digest())
        }
    }
    async function te(e) {
        let n = e => ({
                key: {
                    n: F,
                    s: B,
                    e
                }
            }),
            r = t.IMn();
        if (!r) return n(U);
        let i = async t => {
            let {
                publicKeySpki: n,
                sign: i
            } = await ee(r, t), a = await i(e);
            return {
                key: {
                    n: F,
                    s: B,
                    p: n.toString("base64"),
                    g: a.toString("base64")
                },
                tag: t
            }
        }, a = i(L).catch(() => i(I));
        return t.QNn(a.catch(e => n(Q(e))), P, n(V))
    }
    async function ne(e, n, r) {
        let i = (...r) => t.FMn().umberFinchStep(e, Buffer.concat(r), n),
            a = async (e, ...t) => {
                let n = await r(t),
                    i = n.status === 200 && J.parse(await n.json()),
                    a = i && Buffer.from(i.w, "base64");
                if (!a || a.length !== e) throw Error("6");
                return a
            };
        return t.QNn((async () => {
            let e = (await i()).toString("base64"),
                t = await i(await a(258, e)),
                n = t.subarray(0, 8),
                r = t.subarray(8).toString("base64"),
                o = await a(32, e, r).catch(async e => {
                    throw await i(n).catch(() => void 0), e
                });
            return [e, r, (await i(n, o)).toString("base64")]
        })().catch(e => [e instanceof Error && Number(e.message) || (Q(e) === H ? 2 : 0)]), 4e4, [1])
    }
    async function $({
        g: e,
        k: r,
        c: a
    }, o) {
        if (!e) return {
            q: 1
        };
        try {
            return {
                n: await t.W3.request("umberFinch", {
                    file: await i.default.readFile(n.default.join(t.FFn(), "umber-finch.bin")),
                    grant: e,
                    next: r,
                    challenge: a,
                    app: {
                        system: R,
                        pid: process.pid,
                        given: {
                            ...o,
                            notice: D
                        }
                    }
                })
            }
        } catch (e) {
            let [n, r] = [t._3(e), t.g3(e)];
            return {
                q: r === "handler_error" ? n === "locked" ? 1 : n === "memory" ? 4 : 2 : r === "worker_timeout" ? 5 : 0
            }
        }
    }
    async function re(e, n) {
        let r = await t.rG(e),
            i = Y.safeParse("unread" in r || r.membershipsIncomplete || r.memberships).data?.map(({
                organization: e
            }) => e.uuid) ?? [],
            a = await Promise.all(i.map(e => t.sdn(e)));
        return i.includes(n.toLowerCase()) && a.every(e => e.hipaa === "not_regulated" && !e.customerKey)
    }
    async function ie(e, n, i) {
        let a = Z(e).toString("hex"),
            o = t.ydn(),
            s = i?.filter(e => e.org.toLowerCase() === o?.toLowerCase()).slice(0, j).map(({
                id: e
            }) => Z(`s3:${e}`).toString("hex")),
            c = () => t.bdn() === e && t.ydn() === o && t.JRn().type === "1p" && t.tgn("4002574122") && t.dmn() && !t.Kun() && !t.zgn().telemetry.disableEssential,
            l = Date.now(),
            u = Object.entries(X.store).filter(([, e]) => e <= l && l - e < M);
        if (!o || s?.length === 0 || !c() || n === "launch" && u.some(([e]) => e === a) || !await re(e, o) || !c()) return;
        s || (X.store = {
            ...Object.fromEntries(u),
            [a]: l
        });
        let d = await t.Npn(),
            f = n => r.net.fetch(`${t.qRn()}/api/organizations/${encodeURIComponent(o)}/device_check_token`, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    ...t.sG(e),
                    ...d && {
                        "anthropic-device-id": t.URn(d)
                    }
                },
                body: JSON.stringify({
                    sync: {
                        p: R,
                        f: C,
                        ...n
                    }
                }),
                redirect: "error",
                signal: AbortSignal.timeout(N)
            }),
            p = await f({
                a: 1,
                ...s && {
                    m: z.grant,
                    f: void 0
                }
            });
        if (p.status !== 200 || !c()) return;
        let m = q.parse(await p.json()),
            {
                c: h,
                v: g,
                u: _
            } = m,
            v = z[n];
        if (s && m.m !== v) return;
        let y = await A(m.g ? g : []);
        if (!c()) return;
        let b = Date.now(),
            {
                facts: x,
                given: w,
                errors: T
            } = await S(g.filter(e => m.g || e !== "d223"));
        if (!c()) return;
        let [D, O, k] = m.g && g.includes("d129") ? E() : [], P = await $(m, {
            ...w,
            ...y,
            d129: D,
            k: O,
            a: r.app.getPath("userData"),
            b: m.g && await r.session.defaultSession.resolveProxy(t.qRn()),
            c: t.TLn() !== void 0,
            g: t.i4t()
        }), I = Date.now(), B = P.n && Z(P.n).toString("hex");
        Object.assign(x, {
            t: s
        });
        let V = _.includes(1) && g.includes(F),
            H = JSON.stringify({
                ...x,
                h: B,
                b: void 0
            }),
            U = `s3:${e}:${R}:${v}:${h}:${Z(H).toString("hex")}`,
            W = Z(U),
            G = V && c() ? await te(U) : void 0,
            K, J = async e => (await $(m, {
                x: e.join(" ").match(/.{1,2000}/g)
            })).n;
        V && m.g && _.includes(5) && c() && (K = await J(await ne(G?.tag ?? L, W, async e => {
            let t = !K && await J(e);
            return t && !K && c() ? f({
                a: 3,
                c: h,
                w: t
            }) : Promise.reject(Error())
        }))), c() && (await f({
            a: 2,
            m: v,
            c: h,
            r: H,
            ...P,
            e: T,
            k: G ? [G.key] : [],
            w: K,
            t: [I - b, Date.now() - I]
        })).ok && P.n && k?.()
    }
    exports.sendUmberFinch = function(e, n, r) {
        return ie(e, n, r).catch(e => {
            t.lPn.info(`[umber-finch] not sent (${t.EFn(e)})`)
        }).finally(() => t.W3.release())
    };
    //# sourceMappingURL=index.chunk-e7pacadj.js.map
}).apply(this, arguments);