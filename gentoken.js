var jwt = require("jsonwebtoken");
private_key='-----BEGIN EC PRIVATE KEY-----\nREDACTED\nREDACTED\nREDACTED\n-----END EC PRIVATE KEY-----\n';
claims = {
    'name': 'John Doe',
    'given_name': 'John',
    'family_name': 'Doe',
    'email': 'john.doe@example.com',
    'sub': 'john.doe',
    'exp': Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 5,
    'iat': Math.floor(Date.now() / 1000)
}
token=jwt.sign(claims, private_key, {algorithm: "ES256"});
console.log(token)