// One address for the site: https://www.bogentech.no. The proxy in front of
// us terminates TLS, so plain http shows up as x-forwarded-proto: http.
export default defineEventHandler((event) => {
  const host = getRequestHost(event, { xForwardedHost: true }).toLowerCase();
  const proto = getRequestHeader(event, "x-forwarded-proto")?.split(",")[0].trim();
  const apex = host === "bogentech.no" || host.startsWith("bogentech.no:");
  const www = host === "www.bogentech.no" || host.startsWith("www.bogentech.no:");
  if (apex || (www && proto === "http")) {
    return sendRedirect(event, `https://www.bogentech.no${event.path}`, 301);
  }
});
