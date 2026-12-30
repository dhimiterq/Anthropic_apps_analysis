(function (exports, require, module, __filename, __dirname) { "use strict";try{(function(){var e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:{},t="Error\n      at x ("+__filename+":1:1)";t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="e8dbad52-aee6-487b-8ef7-1ff15f9f15e6",e._sentryDebugIdIdentifier="sentry-dbid-e8dbad52-aee6-487b-8ef7-1ff15f9f15e6")})()}catch{}const e=require("./index.chunk-f5nm5rfn.js"),t=require("./index.chunk-5xh687h2.js");let n=require("node:path");n=e.a(n);let r=require("node:url"),i=require("electron"),a=require("node:crypto");var o=`<!doctype html>
<html lang="en">
<meta charset="UTF-8" />
<title>Page Blocked</title>
<style>
  body { background: #fff; color: #383838; box-sizing: border-box; margin: 0; padding: 20px; min-height: 100vh; display: flex; justify-content: center; align-items: center; }
  @media (prefers-color-scheme: dark) { body { background: #191919; color: #c2c2c2; } }
  p { font: 16px/140% -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; letter-spacing: -0.48px; text-align: center; margin: 0; max-width: 600px; }
</style>
<p>The content on this page isn't available<br />when Claude is active.<br />Claude cannot access this site.</p>
`,s=`<!doctype html>
<meta charset="UTF-8" />
<meta name="color-scheme" content="light dark" />
<script>
  if (!location.hash) location.replace("#" + history.length);
  const folder = [...location.pathname.split("/").at(-2)];
  document.title = "Claude" + String.fromCodePoint(...folder.map((c) => 0xfe00 + (c.charCodeAt(0) % 16)));
<\/script>
`,c="blocked-page",l,u=()=>f("page-blocked.html",o),d=()=>f("blank.html",s);function f(e,o){return t.mjn.with(i.app.getPath("userData"),"appdata",async i=>{await(l??=t.l6(i,c).catch(()=>void 0));let s=n.default.join(c,(0,a.randomUUID)(),e);return await i.mkdir(n.default.dirname(s),{recursive:!0}),await i.writeFileExclusive(s,Buffer.from(o)),(0,r.pathToFileURL)(t.ncn(n.default.join(i.path,s))).href})}exports.blankPageAddress=d,exports.blockedPageAddress=u;
//# sourceMappingURL=index.chunk-fnskq9gh.js.map
}).apply(this,arguments);