const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  const generatedJWT = jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  return generatedJWT;
};

module.exports = { generateToken };
