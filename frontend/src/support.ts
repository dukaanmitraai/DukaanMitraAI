export const SUPPORT_EMAIL = 'dukaanmitraai@gmail.com'
export const SUPPORT_SUBJECT = 'DukaanMitraAI Support'

/** HTTPS compose works without a configured mailto handler; no message is sent automatically. */
export const supportGmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to='
  + encodeURIComponent(SUPPORT_EMAIL)
  + '&su=' + encodeURIComponent(SUPPORT_SUBJECT)

export const supportMailtoUrl = 'mailto:' + SUPPORT_EMAIL + '?subject=' + encodeURIComponent(SUPPORT_SUBJECT)
