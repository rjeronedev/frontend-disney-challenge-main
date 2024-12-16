/**
 * Formats a given date into the format 'Month DaySuffix, Year'.
 * @param {string | Date} dateInput - The date input (string in 'YYYY-MM-DD' format or Date object).
 * @returns {string} - The formatted date in 'Month DaySuffix, Year' format.
 */
export function formatDate(dateInput: string | Date): string {
  const date = new Date(dateInput);
  const months = [
      'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 
      'September', 'October', 'November', 'December'
  ];

  function getDaySuffix(day: number): string {
      if (day >= 11 && day <= 13) return day + 'th';
      switch (day % 10) {
          case 1: return day + 'st';
          case 2: return day + 'nd';
          case 3: return day + 'rd';
          default: return day + 'th';
      }
  }

  const monthName = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  return `${monthName} ${getDaySuffix(day)}, ${year}`;
}

/**
* Calculates the age based on a given birthday in 'YYYY-MM-DD' format.
* @param {string} birthday - The birthday in 'YYYY-MM-DD' format.
* @returns {number} - The calculated age.
*/
export function calculateAge(birthday: string): number {
  const birthDate = new Date(birthday);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();
  const dayDifference = today.getDate() - birthDate.getDate();

  if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age--;
  }

  return age;
}
