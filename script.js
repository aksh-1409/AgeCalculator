function showDate(){

    
    let day = parseInt(document.querySelector('#day').value);
    let month = parseInt(document.querySelector('#month').value);
    let year = parseInt(document.querySelector('#year').value);

    if(!day || !month || !year){
        alert("Enter a date of birth")
        return;
    }
    document.querySelector('#day').value = null;
    document.querySelector('#month').value = null;
    document.querySelector('#year').value = null;

    let dob = new Date(year, month-1, day);
    let today = new Date();

    if(dob>today){
        alert("Date of birth cannot be in the future");
        return;
    }

let ageYears = today.getFullYear() - dob.getFullYear();
  let ageMonths = today.getMonth() - dob.getMonth();
  let ageDays = today.getDate() - dob.getDate();

  // Adjust days
  if (ageDays < 0) {
    ageMonths--;
    let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    ageDays += prevMonth.getDate();
  }

  // Adjust months
  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

   let responseDiv = document.querySelector('#response');
   responseDiv.innerHTML="";
   responseDiv.innerHTML = `
    <h1> <i style="color:blue ">${ageYears}</i> years</h1>
    <h1><i style="color:blue">${ageMonths}</i> months</h1>
    <h1><i style="color:blue">${ageDays}</i> days</h1>
  `;

   console.log(ageYears + "-" + ageMonths + "-" + ageDays);
}