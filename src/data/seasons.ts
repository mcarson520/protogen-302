export const seasonsData = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const,
  monthsFull: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const,

  // Share of drinks that are iced (pale to forest gradient)
  icedDrinksShare: [62, 60, 66, 72, 78, 85, 86, 87, 84, 76, 68, 62] as const,

  // Pastry sales (100 = average month, FDF0E8 to brick gradient)
  pastrySales: [108, 109, 110, 106, 100, 88, 86, 85, 87, 98, 108, 115] as const,

  // Season definitions
  seasons: [
    { name: 'Tourist', months: [0, 1, 2, 3, 11] },
    { name: 'Heat', months: [5, 6, 7, 8] },
    { name: 'Storm', months: [5, 6, 7, 8, 9, 10] },
  ],

  _note: 'Invented data for Matchita seasonal patterns'
} as const

