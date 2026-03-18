export type YearValue = 1 | 2 | 3 | 4
export type GenderValue = 'male' | 'female'

export interface SalamiInput {
  cgpa: number
  year: YearValue
  gender: GenderValue
}

export function calculateSalami({ cgpa, year, gender }: SalamiInput): number {
  let salami: number
  const isPerfectCgpa = cgpa >= 4

  if (cgpa < 3) {
    salami = cgpa / 3
  } else if (cgpa < 4) {
    const base = ((cgpa - 3) ** 1.5) * 15 + 3
    const year_bonus = (5 - year) * 1.5
    salami = base + year_bonus
  } else {
    salami = 30 + (5 - year) * 5
  }

  if (!isPerfectCgpa) {
    salami += gender === 'male' ? -2 : 2
  }

  return Math.max(0, Math.round(salami))
}

export function getSalamiMessage(salami: number): string {
  if (salami < 1) {
    return 'Bro… focus on studies first 📚'
  }

  if (salami < 10) {
    return 'Not bad, keep improving 😌'
  }

  if (salami <= 20) {
    return 'Solid performance, respect 😎'
  }

  if (salami >= 100) {
    return 'LEGEND. CGPA 4 detected 👑'
  }

  return 'Mashallah, strong effort this semester ✨'
}

export function validateInput(name: string, cgpaText: string, yearText: string, genderText: string): string[] {
  const errors: string[] = []

  if (!name.trim()) {
    errors.push('Please enter a name.')
  }

  if (!cgpaText.trim()) {
    errors.push('Please enter CGPA.')
  }

  const cgpa = Number(cgpaText)
  if (cgpaText.trim() && Number.isNaN(cgpa)) {
    errors.push('CGPA must be a valid number.')
  } else if (cgpa < 0 || cgpa > 4) {
    errors.push('CGPA must be between 0.00 and 4.00.')
  }

  const year = Number(yearText)
  if (!Number.isInteger(year) || year < 1 || year > 4) {
    errors.push('Year must be between 1 and 4.')
  }

  if (genderText !== 'male' && genderText !== 'female') {
    errors.push('Gender must be male or female.')
  }

  return errors
}
