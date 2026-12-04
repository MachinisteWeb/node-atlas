#!/usr/bin/env node

var NA = require("../lib/node-atlas.js");

if (require.main === module) {
	/* Expose the NA object for isomorphism */
	global.NA = new NA();
	global.NA.start();
}

module.exports = NA;
