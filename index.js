console.log(document)
document.writeln("I am Fizza")

const paraRef = document.querySelector("#para");
console.log(paraRef)

paraRef.innerHTML="I'm learning DOM "

const aboutref = document.querySelector("#about");
console.log

aboutref.innerHTML="We're working on 100+ product"

function changebg(){
    alert("Bg Changed");
}
function calculatePercentage() {
  const ObtRef = document.querySelector("#ObtMarks");
  const TotalRef = document.querySelector("#TotalMarks");
  const ObtMarks = Number(ObtRef.value);
  const TotalMarks = Number(TotalRef.value);
  const calculatePercentage = (ObtMarks / TotalMarks) * 100;
  console.log(calculatePercentage)
      const resultDiv=document.querySelector("#result")
      resultDiv.innerHTML=`Your Calculated Percentage is ${calculatePercentage}%`
}
function calculateBMI() {
  const weightRef = document.querySelector("#weight");
  const heightRef = document.querySelector("#height");

  const weight = Number(weightRef.value);
  const height = Number(heightRef.value);

  const calculateBMI = weight / (height * height);

  const resultDiv = document.querySelector("#result");

   resultDiv.innerHTML=`Your Calculated BMI is ${calculateBMI}`
}
function calculateBMI() {
  const weightRef = document.querySelector("#weight");
  const heightRef = document.querySelector("#height");

  const weight = Number(weightRef.value);
  const height = Number(heightRef.value);

  const calculateBMI = (weight / (height * height));

  const resultDiv = document.querySelector("#result");

  // --- IF-ELSE STATEMENTS WITH LOGICAL OPERATORS ---
  if (calculateBMI < 18.5) {
      resultDiv.innerHTML = `Your Calculated BMI is ${calculateBMI} (Underweight)`;
  }
  else if (calculateBMI >= 18.5 && calculateBMI <= 24.9) {
      resultDiv.innerHTML = `Your Calculated BMI is ${calculateBMI} (Normal)`;
  }
  else if (calculateBMI >= 25.0 && calculateBMI <= 29.9) {
      resultDiv.innerHTML = `Your Calculated BMI is ${calculateBMI} (Overweight)`;
  }
  else if (calculateBMI >= 30.0 && calculateBMI <= 34.9) {
      resultDiv.innerHTML = `Your Calculated BMI is ${calculateBMI} (Obese)`;
  }
  else if (calculateBMI >= 35.0) {
      resultDiv.innerHTML = `Your Calculated BMI is ${calculateBMI} (Extremely Obese)`;
  }
}
