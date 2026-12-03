/* jshint browser: true, esversion: 6 */
/* global NA, System, Vue, VueRouter */
var base = document.getElementsByTagName("base")[0].href;

function absolute(path) {
	return new URL(path, base).href;
}

function loadText(path) {
	return fetch(absolute(path)).then(function (response) {
		if (!response.ok) {
			throw new Error("HTTP " + response.status + " for " + path);
		}
		return response.text();
	});
}

function loadJson(path) {
	return loadText(path).then(function (text) {
		return JSON.parse(text);
	});
}

function toRoutePath(url) {
	if (url === "/*" || url === "*") {
		return "/:pathMatch(.*)*";
	}
	return url;
}

Promise.all([
	loadJson("variations/common.json"),
	System.import(absolute("views-models/app.js")),
	loadText("views-models/app.htm"),
	loadJson("routes.json")
]).then(function (files) {
	var routes = [],
		common = files[0],
		template = files[2],
		webconfig = {
			routes: files[3]
		},
		keys = Object.keys(webconfig.routes),
		router, app;

	keys.forEach(function (key) {
		var route = {},
			name = key.split("_")[0];

		route.path = toRoutePath(webconfig.routes[key].url);
		route.component = function () {
			return Promise.all([
				System.import(absolute("views-models/" + name + ".js")),
				loadJson("variations/" + name + ".json"),
				loadText("views-models/" + name + ".htm")
			]).then(function (parts) {
				return window.helloVue[name](parts[1], parts[2]);
			});
		};
		routes.push(route);
	});

	router = VueRouter.createRouter({
		history: VueRouter.createWebHistory("/"),
		routes: routes
	});

	app = Vue.createSSRApp(window.helloVue.app(common, template, webconfig));
	app.config.compilerOptions.whitespace = "preserve";
	app.use(router);

	router.isReady().then(function () {
		var vm = app.mount(".layout");

		vm.me.description = common.phrase;

		NA.socket.emit("app--init");
		NA.socket.on("app--init", function (session, sessionID) {
			vm.me.session = session;
			vm.me.sessionID = sessionID;
		});
		NA.socket.on("app--change-description", function (description) {
			vm.me.description = description;
		});
	});
}).catch(function (error) {
	console.error(error);
});
