/* global System */
var base = document.getElementsByTagName("base")[0].href,
	main = document.getElementById("systemjs").getAttribute("data-main");

System.import(new URL(main, base).href);
