/* jshint node: true */
/* global NA, Vue */
(function (root, factory) {
	var create = factory();

	if (typeof module === "object" && module.exports) {
		module.exports = create;
	} else {
		root.helloVue = root.helloVue || {};
		root.helloVue.app = create;
	}
}(typeof self !== "undefined" ? self : this, function () {
	return function (common, template, webconfig) {
		return {
			setup: function () {
				var me = Vue.reactive({});

				function send() {
					NA.socket.emit("app--change-description", me.description);
				}

				return {
					me: me,
					common: common,
					webconfig: webconfig,
					send: send
				};
			},
			template: template
		};
	};
}));
