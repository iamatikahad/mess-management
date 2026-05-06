import { createContext, useState, useContext, useEffect } from 'react'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Bengali and English translations
const resources = {
  en: {
    translation: {
      "dashboard": "Dashboard",
      "meal": "Meal",
      "expense": "Expense",
      "report": "Report",
      "logout": "Logout",
      // Add more translations as needed
    }
  },
  bn: {
    translation: {
      "dashboard": "ড্যাশবোর্ড",
      "meal": "মিল",
      "expense": "খরচ",
      "report": "রিপোর্ট",
      "logout": "লগআউট",
    }
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('language') || 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
})

const LanguageContext = createContext()

export const useLanguage = () => useContext(LanguageContext)

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(i18n.language)

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    setLanguage(lng)
    localStorage.setItem('language', lng)
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}