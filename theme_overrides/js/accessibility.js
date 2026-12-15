const HR = [...document.querySelectorAll('hr')];

HR.forEach(hr => {
  hr.ariaHidden = true;
});