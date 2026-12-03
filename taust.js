onmessage = function (e) {
  var d = e.data || {};
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{20,}\/exec$/.test(String(d.u)) || typeof d.b !== "string") return;
  fetch(d.u, { method: "POST", body: d.b, headers: { "Content-Type": "text/plain;charset=utf-8" }, redirect: "follow", credentials: "omit", referrerPolicy: "no-referrer" })
    .then(function (r) { return r.text(); }).then(function (t) { postMessage({ i: d.i, t: t }); }).catch(function () { postMessage({ i: d.i, viga: 1 }); });
};
