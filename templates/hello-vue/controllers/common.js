/* jshint node: true, esversion: 6 */
function toRoutePath(url) {
	if (url === "/*" || url === "*") {
		return "/:pathMatch(.*)*";
	}
	return url;
}

function requestPath(request) {
	var url = request.originalUrl || request.url || "/";
	var query = url.indexOf("?");

	return query === -1 ? url : url.slice(0, query);
}

var emptyPage = {
	setup: function () {
		return function () {
			return null;
		};
	}
};

exports.changeDom = function (next, locals, request, response) {
	var NA = this,
		Vue = require("vue"),
		VueRouter = require("vue-router"),
		renderToString = require("@vue/server-renderer").renderToString,
		fs = NA.modules.fs,
		path = NA.modules.path,
		view = path.join(NA.serverPath, NA.webconfig.viewsRelativePath, locals.routeParameters.view + ".htm"),
		model = path.join(NA.serverPath, NA.webconfig.viewsRelativePath, locals.routeParameters.view + ".js"),
		appView = path.join(NA.serverPath, NA.webconfig.viewsRelativePath, "app.htm"),
		appModel = path.join(NA.serverPath, NA.webconfig.viewsRelativePath, "app.js"),
		specific = locals.specific;

	global.Vue = Vue;

	fs.readFile(view, "utf-8", function (error, template) {
		var page;

		if (error) {
			throw error;
		}

		page = require(model)(specific, template);
		fs.readFile(appView, "utf-8", function (error, appTemplate) {
			var common = locals.common,
				webconfig = {
					routes: NA.webconfig.routes
				},
				router,
				app;

			if (error) {
				throw error;
			}

			router = VueRouter.createRouter({
				history: VueRouter.createMemoryHistory(),
				routes: Object.keys(NA.webconfig.routes).map(function (key) {
					var item = NA.webconfig.routes[key];

					return {
						path: toRoutePath(item.url),
						component: item.view === locals.routeParameters.view ? page : emptyPage
					};
				})
			});

			app = Vue.createSSRApp(require(appModel)(common, appTemplate, webconfig));
			app.config.compilerOptions.whitespace = "preserve";
			app.use(router);

			router.push(requestPath(request)).then(function () {
				return router.isReady();
			}).then(function () {
				return renderToString(app);
			}).then(function (html) {
				response.end(locals.dom.replace("<!--vue-ssr-outlet-->", html));
			}).catch(function (err) {
				console.error(err);
				if (!response.headersSent) {
					response.statusCode = 500;
				}
				response.end();
			});
		});
	});
};

exports.setSockets = function () {
	var NA = this,
		io = NA.io;

	io.on('connection', function (socket) {
		var session = socket.request.session,
			sessionID = socket.request.sessionID;

		session.touch().save();

		socket.on('app--init', function () {
			socket.emit('app--init', session, sessionID);
		});
		socket.on('app--change-description', function (description) {
			socket.broadcast.emit('app--change-description', description);
		});
	});
};
