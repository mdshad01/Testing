const sum = require("./index")

if(sum(2,4) !== 6) {
	throw Error("Test passed");
}

if(sum(3,5) !== 8) {
	throw Error("Test Failed")
}

console.log("success");



