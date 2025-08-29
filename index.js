
const express = require("express");
const app = express();

app.use(express.json());


const fullName = "vatsal_arora"; 
const dob = "30102004"; 
const email = "vatsal@xyz.com";
const rollNumber = "22BHI10074";


app.post("/bfhl", (req, res) => {
  try {
    const body = req.body;

    if (!body || !body.data || !Array.isArray(body.data)) {
      return res.status(200).json({
        is_success: false,
        user_id: fullName + "_" + dob,
        email: email,
        roll_number: rollNumber,
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: "0",
        concat_string: ""
      });
    }

    const data = body.data;

    let oddNumbers = [];
    let evenNumbers = [];
    let alphabets = [];
    let specials = [];
    let sum = 0;

   
    let alphaChars = [];

    data.forEach(item => {
      let str = String(item);

      
      if (!isNaN(str)) {
        let num = parseInt(str);
        if (num % 2 === 0) {
          evenNumbers.push(str);
        } else {
          oddNumbers.push(str);
        }
        sum += num;
      }
      
      else if (/^[a-zA-Z]+$/.test(str)) {
        alphabets.push(str.toUpperCase());
        
        str.split("").forEach(ch => {
          if (/[a-zA-Z]/.test(ch)) {
            alphaChars.push(ch);
          }
        });
      }
      
      else {
        str.split("").forEach(ch => {
          if (!/[a-zA-Z0-9]/.test(ch)) {
            specials.push(ch);
          }
          if (/[a-zA-Z]/.test(ch)) {
            alphaChars.push(ch);
          }
        });
      }
    });

    alphaChars = alphaChars.reverse();
    let concatStr = "";
    for (let i = 0; i < alphaChars.length; i++) {
      if (i % 2 === 0) {
        concatStr += alphaChars[i].toUpperCase();
      } else {
        concatStr += alphaChars[i].toLowerCase();
      }
    }

    res.json({
      is_success: true,
      user_id: fullName + "_" + dob,
      email: email,
      roll_number: rollNumber,
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specials,
      sum: String(sum),
      concat_string: concatStr
    });
  } catch (e) {
    res.json({
      is_success: false,
      user_id: fullName + "_" + dob,
      email: email,
      roll_number: rollNumber,
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: "0",
      concat_string: ""
    });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});
