export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (pathname === "/mobile") {
      url.pathname = "/mobile.html";
      return env.ASSETS.fetch(new Request(url.toString(), request));
    }

    if (pathname === "/about") {
      url.pathname = "/about.html";
      return env.ASSETS.fetch(new Request(url.toString(), request));
    }

    return env.ASSETS.fetch(request);
  },
};
