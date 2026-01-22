// Q1
var firstName = prompt("Enter First Name:");
var lastName = prompt("Enter Last Name:");
var fullName = firstName + " " + lastName;
document.write("<b>Q1:</b> Hello " + fullName + "<br><br>");

// Q2
var mobile = prompt("Enter your favorite mobile phone model:");
document.write("<b>Q2:</b> Length of string: " + mobile.length + "<br><br>");

// Q3
var word = "Pakistani";
document.write("<b>Q3:</b> Index of 'n': " + word.indexOf("n") + "<br><br>");

// Q4
var text = "Hello World";
document.write("<b>Q4:</b> Last index of 'l': " + text.lastIndexOf("l") + "<br><br>");

// Q5
document.write("<b>Q5:</b> Character at index 3: " + word.charAt(3) + "<br><br>");

// Q6
var fullName2 = firstName.concat(" ", lastName);
document.write("<b>Q6:</b> Hello " + fullName2 + "<br><br>");

// Q7
var city = "Hyderabad";
document.write("<b>Q7:</b> " + city.replace("Hyder", "Islam") + "<br><br>");

// Q8
var message = "Ali and Sami are best friends. They play cricket and football together.";
document.write("<b>Q8:</b> " + message.replace(/and/g, "&") + "<br><br>");

// Q9
var strNum = "472";
var num = Number(strNum);
document.write("<b>Q9:</b> Value: " + num + " | Type: " + typeof num + "<br><br>");

// Q10
var url = prompt("Enter URL (e.g. www.facebook.com):");
document.write("<b>Q10:</b> Domain: " + url.replace("www.", "") + "<br><br>");

// Q11
var input = prompt("Enter text:");
document.write("<b>Q11:</b> " + input.toUpperCase() + "<br><br>");

// Q12
document.write("<b>Q12:</b> " + input.toLowerCase() + "<br><br>");

// Q13
var words = input.split(" ");
var titleCase = "";
for (var i = 0; i < words.length; i++) {
  titleCase += words[i].charAt(0).toUpperCase() + words[i].slice(1) + " ";
}
document.write("<b>Q13:</b> " + titleCase + "<br><br>");

// Q14
var num2 = 35.36;
document.write("<b>Q14:</b> " + num2.toString().replace(".", "") + "<br><br>");

// Q15
var a = "3";
var b = "3";
var x = a + b;
document.write("<b>Q15:</b> x = " + x + "<br><br>");

// Q16
var y = a - b;
document.write("<b>Q16:</b> y = " + y + "<br><br>");

// Q17
var username = prompt("Enter username:");
for (var i = 0; i < username.length; i++) {
  var code = username.charCodeAt(i);
  if (code === 33 || code === 44 || code === 46 || code === 64) {
    alert("Invalid username!");
    break;
  }
}

// Q18
var items = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("Search item:").toLowerCase();
if (items.indexOf(search) !== -1) {
  document.write("<b>Q18:</b> " + search + " is available<br><br>");
} else {
  document.write("<b>Q18:</b> " + search + " is not available<br><br>");
}

// Q19
var s1 = prompt("Enter first string:");
var s2 = prompt("Enter second string:");
if (s1 > s2) {
  document.write("<b>Q19:</b> " + s1 + " is greater<br><br>");
} else if (s1 < s2) {
  document.write("<b>Q19:</b> " + s2 + " is greater<br><br>");
} else {
  document.write("<b>Q19:</b> Both are equal<br><br>");
}

// Q20
var password = prompt("Enter password:");
if (
  password.length >= 6 &&
  isNaN(password.charAt(0)) &&
  /[a-zA-Z]/.test(password) &&
  /[0-9]/.test(password)
) {
  document.write("<b>Q20:</b> Valid Password<br><br>");
} else {
  document.write("<b>Q20:</b> Invalid Password<br><br>");
}

// Q21
var university = "University of Karachi";
var uniArr = university.split(" ");
document.write("<b>Q21:</b><br>");
for (var i = 0; i < uniArr.length; i++) {
  document.write(uniArr[i] + "<br>");
}
document.write("<br>");

// Q22
var userText = prompt("Enter any text:");
document.write("<b>Q22:</b> Last character: " + userText.charAt(userText.length - 1) + "<br><br>");

// Q23
var sentence = "The quick brown fox jumps over the lazy dog";
var count = sentence.toLowerCase().split("the").length - 1;
document.write("<b>Q23:</b> Occurrences of 'the': " + count + "<br><br>");

// Q24
var str = "Pakistan";
var vowels = 0;
var consonants = 0;
for (var i = 0; i < str.length; i++) {
  if ("aeiouAEIOU".indexOf(str[i]) !== -1) {
    vowels++;
  } else {
    consonants++;
  }
}
document.write("<b>Q24:</b> Vowels: " + vowels + " | Consonants: " + consonants + "<br><br>");
