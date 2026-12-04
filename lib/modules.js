/*------------------------------------*\
	NODE MODULES
\*------------------------------------*/
/* jslint node: true */

/**
 * Require all native modules from Node.js API required by NodeAtlas and set them into `NA#modules`.
 * @public
 * @function initNodeModules
 * @memberOf NA#
 * @this NA
 */
exports.initNodeModules = function () {
	var NA = this;

	/**
	 * All node.js native modules required by NodeAtlas.
	 * @namespace modules
	 * @type {Object}
	 * @alias modules
	 * @memberOf NA#
	 */
	NA.modules = {};

	/**
	 * Allow you to manage read/write on files.
	 * @alias fs
	 * @type {Object}
	 * @memberOf NA#modules
	 * @see {@link http://nodejs.org/api/fs.html File System}
	 */
	NA.modules.fs = require("fs");

	/**
	 * Allow you to use many features of the HTTP protocol.
	 * @alias http
	 * @type {Object}
	 * @memberOf NA#modules
	 * @see {@link http://nodejs.org/api/http.html HTTP}
	 */
	NA.modules.http = require("http");

	/**
	 * Allow you to use many features of the HTTPS protocol.
	 * @alias https
	 * @type {Object}
	 * @memberOf NA#modules
	 * @see {@link http://nodejs.org/api/https.html HTTPS}
	 */
	NA.modules.https = require("https");

	/**
	 * Allow you to handle and to transform url paths.
	 * @alias url
	 * @type {Object}
	 * @memberOf NA#modules
	 * @see {@link http://nodejs.org/api/url.html URL}
	 */
	NA.modules.url = require("url");

	/**
	 * Allow you to handle and to transform file paths.
	 * @alias path
	 * @type {Object}
	 * @memberOf NA#modules
	 * @see {@link http://nodejs.org/api/path.html Path}
	 */
	NA.modules.path = require("path");
};

/**
 * Load all NPM modules to run a Web Server.
 * @private
 * @function loadServerModules
 * @memberOf NA~
 * @param {NA} NA NodeAtlas instance.
 */
function loadServerModules(NA) {

	/**
	 * An advanced web server.
	 * @function express
	 * @memberOf NA#modules
	 * @external express
	 * @see {@link http://expressjs.com/ Express.js}
	 */
	NA.modules.express = require("express");

	/**
	 * Parse HTML for POST methods.
	 * @function bodyParser
	 * @memberOf NA#modules
	 * @external body-parser
	 * @see {@link https://github.com/expressjs/body-parser body-parser}
	 */
	NA.modules.bodyParser = require("body-parser");

	/**
	 * Manage session of the server.
	 * @function express-session
	 * @memberOf NA#modules
	 * @external express-session
	 * @see {@link https://github.com/expressjs/session express-session}
	 */
	NA.modules.session = require("express-session");

	/**
	 * Parse Cookies for keep connection.
	 * @function cookieParser
	 * @memberOf NA#modules
	 * @external cookie-parser
	 * @see {@link https://github.com/expressjs/cookie-parser cookie-parser}
	 */
	NA.modules.cookieParser = require("cookie-parser");

	/**
	 * Compress code before send it to the client.
	 * Gzip, deflate and brotli, with the same defaults as the Express compression middleware.
	 * @function compress
	 * @memberOf NA#modules
	 */
	NA.modules.compress = require("./vendor/compress");

	/**
	 * A command tool for run NodeAtlas as CLI.
	 * @alias commander
	 * @type {Object}
	 * @memberOf NA#modules
	 * @external commander
	 * @see {@link https://github.com/tj/commander.js commander.js}
	 */
	NA.modules.commander = require("commander");

	/**
	 * node.js realtime framework server.
	 * @function socketio
	 * @memberOf NA#modules
	 * @external socketio
	 * @see {@link https://www.npmjs.org/package/socket.io Socket.io}
	 */
	NA.modules.socketio = require("socket.io");
}

/**
 * Load all NPM modules for manipulate HTML render.
 * @private
 * @function loadHtmlModules
 * @memberOf NA~
 * @param {NA} NA NodeAtlas instance.
 */
function loadHtmlModules(NA) {

	var ejs = require("ejs"),
		compile = ejs.compile;

	/* EJS 3 dropped `<? include file ?>`. Keep compiling that 2.0 form. */
	function keepLegacyEjsIncludes(source) {
		return source.replace(/<\?(?![-+=])\s*include\s+([^\s?]+)(?:\s+([^?]*?))?\s*\?>/g, function (match, file, args) {
			var extra = args && args.trim() ? ", " + args.trim() : "";

			return "<?- include('" + file.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'" + extra + ") ?>";
		});
	}

	ejs.compile = function (template, options) {
		if (typeof template === "string") {
			template = keepLegacyEjsIncludes(template);
		}

		return compile.call(this, template, options);
	};

	/**
	 * EJS cleans the HTML out of your JavaScript with client side templates.
	 * @alias ejs
	 * @type {Object}
	 * @memberOf NA#modules
	 * @external ejs
	 * @see {@link http://www.embeddedjs.com/ EJS}
	 */
	NA.modules.ejs = ejs;

	/**
	 * A clean, whitespace-sensitive template language for writing HTML.
	 * @alias pug
	 * @type {Object}
	 * @memberOf NA#modules
	 * @external pug
	 * @see {@link https://pugjs.org/ PUG}
	 */
	NA.modules.pug = require("pug");

	/**
	 * jsdom is a pure-JavaScript implementation of many web standards, notably the WHATWG DOM and HTML Standards, for use with Node.js.
	 * @alias jsdom
	 * @type {Object}
	 * @memberOf NA#modules
	 * @external jsdom
	 * @see {@link https://www.npmjs.com/package/jsdom jsdom}
	 */
	NA.modules.jsdom = require("jsdom");
}

/**
 * Load all NPM modules to enhance NodeAtlas.
 * @private
 * @function loadUtilsModules
 * @memberOf NA~
 * @param {NA} NA NodeAtlas instance.
 */
function loadUtilsModules(NA) {

	/**
	 * Higher-order functions and common patterns for asynchronous code.
	 * @alias async
	 * @type {Object}
	 * @memberOf NA#modules
	 * @external async
	 * @see {@link https://www.npmjs.com/package/async async}
	 */
	NA.modules.async = require("async");

	/**
	 * An implementation of heritage.
	 * @function extend
	 * @memberOf NA#modules
	 * @external extend
	 * @see {@link https://www.npmjs.org/package/extend extend}
	 */
	NA.modules.extend = require("extend");

	/**
	 * Open a file or url in the user's preferred application.
	 * @function opn
	 * @memberOf NA#modules
	 * @external opn
	 * @see {@link https://www.npmjs.com/package/opn opn}
	 */
	NA.modules.opn = require("opn");

	/**
	 * Make all directories in a path, like mkdir -p.
	 * @function mkpath
	 * @memberOf NA#modules
	 * @external mkpath
	 * @see {@link https://www.npmjs.org/package/mkpath mkpath}
	 */
	NA.modules.mkpath = require("mkpath");

	/**
	 * Easy used "copy-dir" method, even use a filter, copy a file or directory to another path.
	 * @function copyDir
	 * @memberOf NA#modules
	 * @external copy-dir
	 * @see {@link https://www.npmjs.com/package/copy-dir}
	 */
	NA.modules.copyDir = require("copy-dir");
}

/**
 * Load all NPM modules for preprocessing, minification, obfuscation and optimization.
 * @private
 * @function loadOptimizationsModules
 * @memberOf NA~
 * @param {NA} NA NodeAtlas instance.
 */
 function loadOptimizationsModules(NA) {

	/**
	 * Transform CSS with plugins.
	 * @function postcss
	 * @memberOf NA#modules
	 * @external postcss
	 * @see {@link https://www.npmjs.com/package/postcss postcss}
	 */
	NA.modules.postcss = require("postcss");

	/**
	 * Add vendor prefixes to CSS rules.
	 * @function autoprefixer
	 * @memberOf NA#modules
	 * @external autoprefixer
	 * @see {@link https://www.npmjs.com/package/autoprefixer autoprefixer}
	 */
	NA.modules.autoprefixer = require("autoprefixer");

	/**
	 * Parse CSS into the stylesheet shape used by CSS injection.
	 * Only top-level style rules are kept, as `css-parse` did.
	 * @function cssParse
	 * @memberOf NA#modules
	 * @param {string} css CSS text.
	 * @returns {{stylesheet: {rules: Array.<Object>}}} Parsed rules.
	 */
	NA.modules.cssParse = function (css) {
		var postcss = NA.modules.postcss,
			root = postcss.parse(css),
			rules = [];

		root.each(function (node) {
			var declarations;

			if (node.type !== "rule") {
				return;
			}

			declarations = [];
			node.each(function (child) {
				if (child.type !== "decl") {
					return;
				}

				declarations.push({
					type: "declaration",
					property: child.prop,
					value: child.important ? child.value + " !important" : child.value
				});
			});

			rules.push({
				type: "rule",
				selectors: node.selectors.slice(),
				declarations: declarations
			});
		});

		return {
			stylesheet: {
				rules: rules
			}
		};
	};

	/**
	 * A fast, efficient, and well tested CSS minifier for node.js.
	 * @function cleanCss
	 * @memberOf NA#modules
	 * @external clean-css
	 * @see {@link https://github.com/jakubpawlowicz/clean-css clean-css}
	 */
	NA.modules.cleanCss = require("clean-css");

	/**
	 * JavaScript parser, minifier, compressor and beautifier toolkit.
	 * Loaded from `uglify-js`, which has supported ECMAScript since 3.13.0.
	 * This module replaces `uglify-es`.
	 * @function uglifyJs
	 * @memberOf NA#modules
	 * @external uglify-js
	 * @see {@link https://github.com/mishoo/UglifyJS uglify-js}
	 */
	NA.modules.uglifyJs = require("uglify-js");

	/**
	 * Alias of {@link NA#modules.external:uglify-js uglifyJs}.
	 * Kept so existing `NA.modules.uglifyEs` calls keep working.
	 * @function uglifyEs
	 * @memberOf NA#modules
	 * @see NA#modules.external:uglify-js
	 */
	NA.modules.uglifyEs = NA.modules.uglifyJs;

	/**
	 * Prefix CSS with the current Autoprefixer, without the unmaintained stylus/less plugins.
	 * @private
	 * @param {string} css CSS text.
	 * @returns {string} Prefixed CSS.
	 */
	function prefixCss(css) {
		var postcss = NA.modules.postcss,
			autoprefixer = NA.modules.autoprefixer;

		return postcss([autoprefixer()]).process(String(css)).css;
	}

	/**
	 * Stylus plugin with the same call shape as `autoprefixer-stylus`.
	 * @function prefixStylus
	 * @memberOf NA#modules
	 */
	NA.modules.prefixStylus = function () {
		return function (style) {
			style = this || style;

			var render = style.render;

			style.render = function (callback) {
				return render.call(style, function (err, css) {
					if (err || typeof callback !== "function") {
						if (typeof callback === "function") {
							callback(err);
						}
						return;
					}

					try {
						css = prefixCss(css);
					} catch (error) {
						callback(error);
						return;
					}

					callback(null, css);
				});
			};
		};
	};

	/**
	 * Robust, expressive, and feature-rich CSS superset
	 * @function stylus
	 * @memberOf NA#modules
	 * @external stylus
	 * @see {@link https://www.npmjs.com/package/stylus stylus}
	 */
	NA.modules.stylus = require("stylus");

	function PrefixLess() {}
	PrefixLess.prototype.minVersion = [3, 0, 0];
	PrefixLess.prototype.install = function (less, pluginManager) {
		pluginManager.addPostProcessor({
			process: function (css) {
				return prefixCss(css);
			}
		});
	};

	/**
	 * Less plugin with the same call shape as `less-plugin-autoprefix`.
	 * @function prefixLess
	 * @memberOf NA#modules
	 */
	NA.modules.prefixLess = PrefixLess;

	/**
	 * The dynamic stylesheet language. http://lesscss.org.
	 * @alias less
	 * @type {Object}
	 * @memberOf NA#modules
	 * @external less
	 * @see {@link https://www.npmjs.com/package/less less}
	 */
	NA.modules.less = require("less");
}

/**
 * Require all NPM modules required by NodeAtlas and set them into `NA#modules`.
 * @public
 * @function initNpmModules
 * @memberOf NA#
 * @this NA
 */
exports.initNpmModules = function () {
	var NA = this;

	/* Load all modules. */
	loadServerModules(NA);
	loadHtmlModules(NA);
	loadUtilsModules(NA);
	loadOptimizationsModules(NA);
};