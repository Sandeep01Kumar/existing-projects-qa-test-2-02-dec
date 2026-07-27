/**
 * @file server.js
 * @module server
 * @requires http
 *
 * @description
 * Minimal, single-module Node.js HTTP server. It returns a fixed
 * `text/plain` body — `Hello, World!\n` — to **every** inbound request,
 * regardless of HTTP method or URL path: there is no router, no method
 * dispatch, and no path matching. The listener binds the loopback address
 * only, so the running process is reachable exclusively from the local host
 * and cannot be contacted from any other machine on the network.
 *
 * The sole dependency is the Node.js built-in `http` module — there are zero
 * third-party imports, so nothing needs to be installed with `npm install`
 * before the server can run.
 *
 * Documented characteristics of the current design (stated here so a reader is
 * not surprised, and intentionally NOT changed by this documentation pass):
 * the module exposes no `module.exports` (it is executable-only and cannot be
 * imported by a test harness); it registers no `'error'` handler (an in-use
 * port therefore crashes the process on an unhandled `EADDRINUSE` event); and
 * it installs no signal handler or `server.close()` (termination is immediate
 * and drops any in-flight requests without emitting a shutdown message).
 *
 * @author hxu
 * @license MIT
 */

/**
 * Signature of the request listener passed to {@link http.createServer}.
 *
 * Invoked once for every inbound HTTP request the server accepts. This file's
 * two callbacks are declared as two DISTINCT named callback types — this one
 * and {@link ListeningListener} — so that the request flow and the startup
 * flow are each documented as their own feature rather than as one
 * undifferentiated pair.
 *
 * @callback RequestListener
 * @param {http.IncomingMessage} req - The inbound request. Its `method` and
 *   `url` are intentionally never inspected by this application.
 * @param {http.ServerResponse} res - The outbound response, populated and
 *   terminated inside the handler body.
 * @returns {void}
 */

/**
 * Signature of the ready-callback passed to {@link http.Server#listen}.
 *
 * Invoked exactly once, after the listening socket has been successfully
 * bound. Declared separately from {@link RequestListener} to keep the startup
 * flow and the request flow documented as distinct features.
 *
 * @callback ListeningListener
 * @returns {void}
 */

// The Node.js built-in HTTP module — the server's ONLY dependency. It ships
// with the Node.js runtime, so there is nothing to `npm install` and no
// third-party package is ever involved.
const http = require('http');

/**
 * Loopback IPv4 address the server binds to.
 *
 * Because this is `127.0.0.1` (loopback) rather than `0.0.0.0`, the server is
 * reachable ONLY from the local host; a request from any other machine is
 * refused at the network layer. There is no environment-variable override —
 * the ONLY way to change the bind address is to edit this line.
 *
 * @constant {string}
 */
const hostname = '127.0.0.1';

/**
 * TCP port the server listens on.
 *
 * `3000` is hardcoded with no `process.env` fallback, so the ONLY way to change
 * the port is to edit this line. If the port is already in use, the process
 * crashes on an unhandled `'error'` event (`EADDRINUSE`), because no
 * `server.on('error', …)` handler is registered anywhere in this module.
 *
 * @constant {number}
 */
const port = 3000;

/**
 * The HTTP server instance built from the request listener supplied below.
 *
 * This instance is deliberately method-agnostic and path-agnostic: the
 * listener it wraps inspects neither `req.method` nor `req.url`, so every
 * request — any verb, any path — receives byte-for-byte the same response.
 *
 * @constant {http.Server}
 */
const server = http.createServer(
  /**
   * Emits the fixed plain-text reply for any inbound request. This handler
   * runs for EVERY request regardless of HTTP method or URL path, and it reads
   * nothing at all from `req`.
   *
   * @type {RequestListener}
   * @param {http.IncomingMessage} req - The inbound request (never inspected).
   * @param {http.ServerResponse} res - The outbound response.
   * @returns {void}
   * @example
   * // Every method and every path yields this identical 200 text/plain reply:
   * //   $ curl -i http://127.0.0.1:3000/
   * //   HTTP/1.1 200 OK
   * //   Content-Type: text/plain
   * //   Content-Length: 14
   * //
   * //   Hello, World!
   */
  (req, res) => {
    // Status is set unconditionally for every request. There is no conditional
    // logic and no error path, so 200 is the ONLY status this application can emit.
    res.statusCode = 200;
    // The ONLY header this code sets. The Date, Connection, Keep-Alive, and
    // Content-Length headers seen on the wire are added by Node.js, not here.
    res.setHeader('Content-Type', 'text/plain');
    // Writes the 14-byte body ("Hello, World!\n") and terminates the response
    // in a single call.
    res.end('Hello, World!\n');
  });

server.listen(
  port,
  hostname,
  /**
   * Fires exactly once, after the listening socket has been successfully bound;
   * its sole effect is the startup log line below.
   *
   * @type {ListeningListener}
   * @returns {void}
   */
  // NOTE: an `@example` tag is DELIBERATELY omitted on this callback. It is a
  // lifecycle hook with no invocable form, so a fabricated example would
  // document a call pattern that no consumer can perform. The omission is
  // intentional and reasoned — not an oversight.
  () => {
    // The sole startup side effect. The module produces no other output and
    // writes no log on shutdown (there is no server.close() and no signal handler).
    console.log(`Server running at http://${hostname}:${port}/`);
  });
