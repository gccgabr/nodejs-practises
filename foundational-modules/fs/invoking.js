"use strict";

// Adding the promise-based APIs:
//const fs = require("node:fs/promises");

// Adding the callback and sync based APIs:
//const fs = require("node:fs");

/* Promise-based example of operations. */
const { unlink } = require("node:fs/promises");

async function unlinkPath(path) {
	try {
		await unlink(path);
		console.log("Unlinked path.");
	} catch (error) {
		console.error("Unable to unlink path.");
	}
}

unlinkPath("/tmp/hello");


/* Callbar based example of operations. */
const { unlink } = require("node:fs");

unlink("/tmp/hello", (err) => {
	if (err)
		throw err;
	console.log("Unlinked /tmp/hello");
});


/* Synchronous example of operations. */
const { unlinkSync } = require("node:fs");

try {
	unlinkSync("/tmp/hello");
	console.log("Unlinked /tmp/hello");
} catch (err) {
	console.error(err);
}
