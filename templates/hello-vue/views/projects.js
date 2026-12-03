/* jshint node: true */
/* global Vue */
(function (root, factory) {
	var create = factory();

	if (typeof module === "object" && module.exports) {
		module.exports = create;
	} else {
		root.helloVue = root.helloVue || {};
		root.helloVue.projects = create;
	}
}(typeof self !== "undefined" ? self : this, function () {
	return function (specific, template) {
		return {
			props: ["common", "me"],
			setup: function () {
				var meta = specific.meta;

				Vue.onMounted(function () {
					document.title = meta.title;
				});

				return {
					meta: meta,
					specific: specific.projects
				};
			},
			template: template
		};
	};
}));
