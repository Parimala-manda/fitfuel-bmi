function calculateBMI() {
let height = document.getElementById("height").value;
let weight = document.getElementById("weight").value;
let resultDiv = document.getElementById("result");

if (height === "" || weight === "") {
resultDiv.innerHTML = "Height & Weight rendu ivvu ra";
resultDiv.className = "error";
return;
}

if (height <= 0 || weight <= 0) {
resultDiv.innerHTML = "0 kanna ekkuva numbers ivvu";
resultDiv.className = "error";
return;
}

if (height > 250 || weight > 200) {
resultDiv.innerHTML = "Valid height/weight ivvu. Manushula range lo undali";
resultDiv.className = "error";
return;
}

let heightInMeter = height / 100;
let bmi = weight / (heightInMeter * heightInMeter);
let bmiRounded = bmi.toFixed(1);
let message = "";
let snack1 = "";
let snack2 = "";

if (bmi < 18.5) {
message = `Nee BMI: ${bmiRounded} - Underweight`;
snack1 = "Premium Dry Fruits Mix Rs.199";
snack2 = "Peanut Butter Jar 500g Rs.249";
} else if (bmi >= 18.5 && bmi <= 24.9) {
message = `Nee BMI: ${bmiRounded} - Perfect! Normal range`;
snack1 = "Peanut Protein Bar Rs.99";
snack2 = "Roasted Chana Mix Rs.79";
} else if (bmi >= 25 && bmi <= 29.9) {
message = `Nee BMI: ${bmiRounded} - Overweight`;
snack1 = "Ragi Chips Masala Rs.49";
snack2 = "Baked Soya Sticks Rs.69";
} else {
message = `Nee BMI: ${bmiRounded} - Obese range`;
snack1 = "Green Tea Bags 25pc Rs.99";
snack2 = "Ragi Chips + Green Tea Combo Rs.79";
}

let whatsappNumber = "919123456789";

let link1 = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi FitFuel, Naa BMI ${bmiRounded}. Naku ${snack1} order cheyali`)}`;
let link2 = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi FitFuel, Naa BMI ${bmiRounded}. Naku ${snack2} order cheyali`)}`;

resultDiv.innerHTML = `
${message}<br><br>
<b>Recommended Snacks:</b><br><br>
<a href="${link1}" target="_blank">
<button style="background:#25D366; padding:12px 20px; border:none; border-radius:8px; color:white; font-size:16px; cursor:pointer; width:100%; margin-bottom:10px;">
Order ${snack1}
</button>
</a>
<a href="${link2}" target="_blank">
<button style="background:#128C7E; padding:12px 20px; border:none; border-radius:8px; color:white; font-size:16px; cursor:pointer; width:100%;">
Order ${snack2}
</button>
</a>
`;
resultDiv.className = "success";
}

function showAllProducts() {
let productsDiv = document.getElementById("products");
productsDiv.innerHTML = `
<h3>All FitFuel Snacks:</h3>
<div class="product-card">1. Peanut Protein Bar - Rs.99</div>
<div class="product-card">2. Ragi Chips Masala - Rs.49</div>
<div class="product-card">3. Premium Dry Fruits Mix - Rs.199</div>
<div class="product-card">4. Peanut Butter Jar 500g - Rs.249</div>
<div class="product-card">5. Roasted Chana Mix - Rs.79</div>
<div class="product-card">6. Baked Soya Sticks - Rs.69</div>
<div class="product-card">7. Green Tea Bags 25pc - Rs.99</div>
<div class="product-card">8. Ragi Chips + Green Tea Combo - Rs.79</div>
`;
}
