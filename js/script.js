const errorMessage = document.querySelectorAll('.error-message');
console.log(errorMessage);
const form = document.querySelector('form');
console.log(errorMessage);
console.log(form);
const firstNameInput = document.getElementById('fname');
const lastNameInput = document.getElementById('lname');
const emailInput = document.getElementById('email');
console.log(firstNameInput, lastNameInput, emailInput);
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log(emailRegex);
const general = document.getElementById('general')
const support = document.getElementById('support')
console.log(general, support);
const queryInputs = document.querySelector('input[name="query"]:checked');
console.log(queryInputs);
const messageTextArea = document.querySelector('#textarea');
console.log(messageTextArea);
const consentBox = document.getElementById('consent-rad');
console.log(consentBox);
const btnSubmit = document.querySelector('.submit-btn');
console.log(btnSubmit);
const successMessage = document.querySelector('.success-message')
console.log(successMessage);

btnSubmit.addEventListener("click", function(event) {
    event.preventDefault();
  if(!firstNameInput.value.trim()) {
    errorMessage[0].classList.remove('hidden')
    firstNameInput.classList.add('error-box')
    console.log('First name is required');
  } else {
    errorMessage[0].classList.add('hidden');
  }

  if(!lastNameInput.value.trim()) {
    errorMessage[1].classList.remove('hidden')
    lastNameInput.classList.add('error-box')
    console.log('Last name is required')
    
  } else {
    errorMessage[1].classList.add('hidden');
  }

  if(!emailRegex.test(emailInput.value.trim())) {
    errorMessage[2].classList.remove('hidden')
    emailInput.classList.add('error-box')
    console.log('Valid Email Address is required')
  } else {
    errorMessage[2].classList.add('hidden');
  }

  if(!general.checked && !support.checked) {
    errorMessage[3].classList.remove('hidden')
    console.log('Please select a query type')
  } else {
    errorMessage[3].classList.add('hidden')
    console.log('it has been approved')
  }

  if(!messageTextArea.value) {
    errorMessage[4].classList.remove('hidden')
    console.log('Input some messages')
    messageTextArea.classList.add('error-box')
  } else {
    errorMessage[4].classList.add('hidden');

  if(!consentBox.checked) {
    errorMessage[5].classList.remove('hidden')
    console.log('Please click the radio button')
  } else {
    errorMessage[5].classList.add('hidden');
  }
}

 
if(firstNameInput.value.trim() && lastNameInput.value.trim() && emailRegex.test(emailInput.value.trim()) && (general.checked || support.checked) && messageTextArea.value && consentBox.checked) {
 successMessage.classList.remove('hidden')
}
}
);
