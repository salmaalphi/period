function calculateNext() {
  const resultBox = document.getElementById("result");
  const [day, month, year] = document.getElementById("last").value.split("/").map(Number);
  const cycle = +document.getElementById("cycle").value;

  resultBox.textContent = ""; // reset

  if(!day || !month || !year || cycle <= 0) {
    resultBox.textContent = "Enter valid data";
    return;
  }

  if(day < 1 || day > 31 || month < 1 || month > 12 || year < 1900) {
    resultBox.textContent = "Enter a realistic date";
    return;
  }

  const next = new Date(year, month-1, day);
  if(next.getDate() !== day || next.getMonth() !== month-1 || next.getFullYear() !== year) {
    resultBox.textContent = "Invalid date, please correct it";
    return;
  }

  const diff = Math.ceil((next.getTime() + cycle*24*60*60*1000 - new Date().getTime()) / (1000*60*60*24));

  if(diff > 0) {
    resultBox.textContent = `Next period in ${diff} days` + (cycle>30?" (Long cycle, consult doctor if needed)":"");
  } else if(diff === 0) {
    resultBox.textContent = "Your period is today" + (cycle>30?" (Long cycle, monitor health)":"");
  } else {
    resultBox.textContent = "Your period may be late. Consider visiting a hospital" + (cycle>30?" (Long cycle, consult doctor)":"");
  }
}
