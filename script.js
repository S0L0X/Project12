const firstName = "Zauri";
const lastName = "Nikoladze";
let age = 20; 
const email = "zaurinikoladze@example.com";
const phone = "+995555123456";
const isAdult = age >= 18; 

console.log("სახელი:", firstName);
console.log("გვარი:", lastName);
console.log("ასაკი:", age);
console.log("იმეილი:", email);
console.log("%cტელ. ნომერი: " + phone, "color: red;");
console.log("%cვარ სრულწლოვანი?: " + isAdult, "color: orange;");

age = age + 1;
console.log("შემდეგ წელს ჩემი ასაკი იქნება:", age);