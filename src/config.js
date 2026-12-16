const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const SITE_CONFIG = {
  name: 'REDLAMP',
  tagline: 'Creative Incubator • Digital Media Engine • Social Enterprise',
  contact: {
    whatsapp: '260977745567',
    emails: ['mellorison@gmail.com', 'mrchilunjikamoses@gmail.com'],
  },
  socials: {
    youtube: 'https://youtube.com/@RedlampSessions',
    instagram: 'https://instagram.com/redlamp_agency',
    // facebook: '',
  },
  booking: {
    availableDays: [6, 0], // Saturday, Sunday (0 = Sunday … 6 = Saturday)
    hours: {
      start: 10,
      end: 21
    }
  }
}

// e.g. 'Saturdays and Sundays'
export const availableDaysText = () => {
  const names = SITE_CONFIG.booking.availableDays.map(d => DAY_NAMES[d] + 's')
  return names.length > 1
    ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]
    : names[0] || ''
}
