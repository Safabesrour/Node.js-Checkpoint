import generator from "generate-password"
function createRandomPassowords () {
var password = generator.generate({
	length: 10,
	numbers: true
});

console.log(password);
}
createRandomPassowords (); 