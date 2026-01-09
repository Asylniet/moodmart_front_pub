export type CategorizedItems<T> = {
  [key: string]: T[]
}

interface HasName {
  name: string
}

export const categorizeByName = <T extends HasName>(items: T[]) => {
  const categorizedItems: CategorizedItems<T> = {}

  items
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((item: T) => {
      const firstChar = item.name[0].toUpperCase()
      const category = /[0-9]/.test(firstChar) ? '0-9' : firstChar
      if (!categorizedItems[category]) {
        categorizedItems[category] = []
      }
      categorizedItems[category].push(item)
    })

  return categorizedItems
}

export const filterItems = <T extends HasName>(
  items: CategorizedItems<T>,
  searchTerm: string,
) => {
  if (!searchTerm) return items

  return Object.keys(items).reduce((acc: CategorizedItems<T>, key) => {
    const filteredItems = items[key].filter((brand) => {
      return brand.name
        .trim()
        .toLowerCase()
        .split(' ')
        .some((word) => {
          return searchTerm
            .trim()
            .toLowerCase()
            .split(' ')
            .some((searchWord) => word.includes(searchWord))
        })
    })

    if (filteredItems.length > 0) {
      acc[key] = filteredItems
    }
    return acc
  }, {})
}

const enAlphabet = [
  '0-9',
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
]

const ruAlphabet = [
  'А',
  'Б',
  'В',
  'Г',
  'Д',
  'Е',
  'Ё',
  'Ж',
  'З',
  'И',
  'Й',
  'К',
  'Л',
  'М',
  'Н',
  'О',
  'П',
  'Р',
  'С',
  'Т',
  'У',
  'Ф',
  'Х',
  'Ц',
  'Ч',
  'Ш',
  'Щ',
  'Ъ',
  'Ы',
  'Ь',
  'Э',
  'Ю',
  'Я',
]

export const initials = [
  { alphabet: enAlphabet, name: 'en' },
  { alphabet: ruAlphabet, name: 'ru' },
] as const
