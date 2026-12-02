var jwt = require("jsonwebtoken");
var fs = require("fs");

// Private key is no longer stored in the repo.
// Provide it via PRIVATE_KEY (PEM string) or PRIVATE_KEY_PATH (path to a .pem file).
var private_key = process.env.PRIVATE_KEY
    ? process.env.PRIVATE_KEY.replace(/\\n/g, "\n")
    : process.env.PRIVATE_KEY_PATH
        ? fs.readFileSync(process.env.PRIVATE_KEY_PATH, "utf8")
        : null;

if (!private_key) {
    console.error("Set PRIVATE_KEY or PRIVATE_KEY_PATH before running gentoken.js");
    process.exit(1);
}

claims = {
    'name': 'Jane Doe',
    'given_name': 'Jane',
    'family_name': 'Doe',
    'email': 'jane.doe@example.com',
    'sub': 'jane.doe',
    'exp': Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 5,
    'iat': Math.floor(Date.now() / 1000)
}
token=jwt.sign(claims, private_key, {algorithm: "ES256"});
console.log(token)
