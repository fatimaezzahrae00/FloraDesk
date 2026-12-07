

export function validateRegex(input, regex) {
  const isValid = regex.test(input.value.trim());
  const error = input.nextElementSibling;

  input.classList.toggle("border-2", !isValid);
  input.classList.toggle("border-red-500", !isValid);

  if (error) {
    error.innerHTML = isValid ? "" : `<i class="fa-regular fa-circle-xmark"></i> Invalid ${input.name}`;
    error.classList.toggle("text-red-500", !isValid);
  }

  return isValid;
}


export function validSelect(select) {
  const isEmpty = select.value === "";
  const error = select.nextElementSibling;

  select.classList.toggle("border-2", isEmpty);
  select.classList.toggle("border-red-500", isEmpty);

  if (error) {
    error.innerHTML = isEmpty ? `<i class="fa-regular fa-circle-xmark"></i> Invalid ${select.name}` : "";
    error.classList.toggle("text-red-500", isEmpty);
  }

  return !isEmpty; 
}

const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]{2,}(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;
const quantityRegex = /^[1-9]\d{0,5}$/;
const priceRegex = /^(?:0|[1-9]\d{0,6})(?:\.\d{1,2})?$/;
const imageRegex =  /^https:\/\/\S+$/i;

export function validateForm(form) {
  const { name, scientificName, quantity, price, image, category, exposition,watering } = form.elements;

  const results = [
    validateRegex(name, nameRegex),   
    validateRegex(scientificName, nameRegex),
    validateRegex(quantity, quantityRegex),
    validateRegex(price, priceRegex),
    validateRegex(image, imageRegex),
    validSelect(category),
    validSelect(watering),
    validSelect(exposition),
  ];


  return results.every(result => result === true);
}