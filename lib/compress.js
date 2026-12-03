/*!
 * Response compression middleware.
 * Same defaults as expressjs/compression 1.8 (gzip, deflate, brotli,
 * 1kb threshold, compressible types) without its pinned debug@2.6.9.
 *
 * Derived from compression, MIT License.
 * Copyright(c) 2010 Sencha Inc.
 * Copyright(c) 2011 TJ Holowaychuk
 * Copyright(c) 2014 Jonathan Ong
 * Copyright(c) 2014-2015 Douglas Christopher Wilson
 */

/* jslint node: true */
"use strict";

var Negotiator = require("negotiator"),
	bytes = require("bytes"),
	compressible = require("compressible"),
	destroy = require("destroy"),
	onHeaders = require("on-headers"),
	vary = require("vary"),
	zlib = require("zlib");

var hasBrotliSupport = "createBrotliCompress" in zlib,
	cacheControlNoTransformRegExp = /(?:^|,)\s*?no-transform\s*?(?:,|$)/i,
	SUPPORTED_ENCODING = hasBrotliSupport ? ["br", "gzip", "deflate", "identity"] : ["gzip", "deflate", "identity"],
	PREFERRED_ENCODING = hasBrotliSupport ? ["br", "gzip"] : ["gzip"],
	encodingSupported = ["gzip", "deflate", "identity", "br"];

module.exports = compression;
module.exports.filter = shouldCompress;

function compression(options) {
	var opts = options || {},
		optsBrotli = {},
		filter,
		threshold,
		enforceEncoding;

	if (hasBrotliSupport) {
		Object.assign(optsBrotli, opts.brotli);

		var brotliParams = {};
		brotliParams[zlib.constants.BROTLI_PARAM_QUALITY] = 4;
		optsBrotli.params = Object.assign(brotliParams, optsBrotli.params);
	}

	filter = opts.filter || shouldCompress;
	threshold = bytes.parse(opts.threshold);
	enforceEncoding = opts.enforceEncoding || "identity";

	if (threshold == null) {
		threshold = 1024;
	}

	return function compressionMiddleware(req, res, next) {
		var ended = false,
			length,
			listeners = [],
			stream,
			closed = false,
			_end = res.end,
			_on = res.on,
			_write = res.write;

		res.flush = function flush() {
			if (stream) {
				stream.flush();
			}
		};

		res.write = function write(chunk, encoding) {
			if (ended) {
				return false;
			}

			if (!headersSent(res)) {
				this.writeHead(this.statusCode);
			}

			return stream
				? stream.write(toBuffer(chunk, encoding))
				: _write.call(this, chunk, encoding);
		};

		res.end = function end(chunk, encoding) {
			if (ended) {
				return false;
			}

			if (!headersSent(res)) {
				if (!this.getHeader("Content-Length")) {
					length = chunkLength(chunk, encoding);
				}

				this.writeHead(this.statusCode);
			}

			if (!stream) {
				return _end.call(this, chunk, encoding);
			}

			ended = true;

			return chunk
				? stream.end(toBuffer(chunk, encoding))
				: stream.end();
		};

		res.on = function on(type, listener) {
			if (!listeners || type !== "drain") {
				return _on.call(this, type, listener);
			}

			if (stream) {
				return stream.on(type, listener);
			}

			listeners.push([type, listener]);

			return this;
		};

		function nocompress() {
			addListeners(res, _on, listeners);
			listeners = null;
		}

		_on.call(res, "close", function onResponseClose() {
			closed = true;
			destroy(stream);
		});

		onHeaders(res, function onResponseHeaders() {
			var encoding,
				negotiator,
				method;

			if (!filter(req, res)) {
				nocompress();
				return;
			}

			if (!shouldTransform(req, res)) {
				nocompress();
				return;
			}

			vary(res, "Accept-Encoding");

			if (Number(res.getHeader("Content-Length")) < threshold || length < threshold) {
				nocompress();
				return;
			}

			encoding = res.getHeader("Content-Encoding") || "identity";

			if (encoding !== "identity") {
				nocompress();
				return;
			}

			if (req.method === "HEAD") {
				nocompress();
				return;
			}

			negotiator = new Negotiator(req);
			method = negotiator.encoding(SUPPORTED_ENCODING, PREFERRED_ENCODING);

			if (!req.headers["accept-encoding"] && encodingSupported.indexOf(enforceEncoding) !== -1) {
				method = enforceEncoding;
			}

			if (!method || method === "identity") {
				nocompress();
				return;
			}

			stream = method === "gzip"
				? zlib.createGzip(opts)
				: method === "br"
					? zlib.createBrotliCompress(optsBrotli)
					: zlib.createDeflate(opts);

			if (closed) {
				destroy(stream);
				stream = null;
				return;
			}

			addListeners(stream, stream.on, listeners);

			res.setHeader("Content-Encoding", method);
			res.removeHeader("Content-Length");

			stream.on("data", function onStreamData(chunk) {
				if (_write.call(res, chunk) === false) {
					stream.pause();
				}
			});

			stream.on("end", function onStreamEnd() {
				_end.call(res);
			});

			_on.call(res, "drain", function onResponseDrain() {
				stream.resume();
			});
		});

		next();
	};
}

function addListeners(stream, on, listeners) {
	var i;

	for (i = 0; i < listeners.length; i++) {
		on.apply(stream, listeners[i]);
	}
}

function chunkLength(chunk, encoding) {
	if (!chunk) {
		return 0;
	}

	return Buffer.isBuffer(chunk)
		? chunk.length
		: Buffer.byteLength(chunk, encoding);
}

function shouldCompress(req, res) {
	var type = res.getHeader("Content-Type");

	if (type === undefined || !compressible(type)) {
		return false;
	}

	return true;
}

function shouldTransform(req, res) {
	var cacheControl = res.getHeader("Cache-Control");

	return !cacheControl ||
		!cacheControlNoTransformRegExp.test(cacheControl);
}

function toBuffer(chunk, encoding) {
	return Buffer.isBuffer(chunk)
		? chunk
		: Buffer.from(chunk, encoding);
}

function headersSent(res) {
	return typeof res.headersSent !== "boolean"
		? Boolean(res._header)
		: res.headersSent;
}
