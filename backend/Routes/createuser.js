const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const jwtSecret="Ifyouwantodecrptitfirstknowtheencryptifyoucantthenhehaha"

router.post(
  "/createuser",
  [
    body("email").isEmail(),
    body("password", "invalid password").isLength({ min: 5 }),
    body("name").isLength({ min: 2 }),
    body("phone").isMobilePhone(),
    body("location").notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

   const salt = await bcrypt.genSalt(10);
   let secpassword= await bcrypt.hash(req.body.password,salt)
    try {
      await User.create({
        name: req.body.name,
        password: secpassword,
        email: req.body.email,
        phone: req.body.phone,
        location: req.body.location,
      });

      res.json({ success: true });
    } catch (error) {
      console.log(error);
      res.json({ success: false });
    }
  }
);

router.post("/loginuser", [
    body("email").isEmail(),
    body("password", "invalid password").isLength({ min: 5 }),
  ], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
  
    let { email, password } = req.body;
    try {
      let userdata = await User.findOne({ email: email });
      if (!userdata) {
        return res.status(400).json({ success: false, error: "User not found" });
      }
      
      let isMatch = await bcrypt.compare(password, userdata.password);
      if (!isMatch) { // In production, use bcrypt.compare()
        return res.status(400).json({ success: false, error: "Try logging with correct credentials here" });
      }

      const data={
        user:{
            id:userdata.id
      }
    }
       const authToken=jwt.sign(data,jwtSecret)
        return res.json({ success: true, authToken:authToken });
      
    } catch (error) {
      console.log(error);
      res.status(500).json({ success: false, error: "Server error" });
    }
  });
  
  module.exports = router;