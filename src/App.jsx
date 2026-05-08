import { useState } from 'react'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState(0)
  const [showMainApp, setShowMainApp] = useState(false)

  const onboardingData = [
    {
      id: 1,
      title: "Добро пожаловать в Flyo ✈️",
      subtitle: "Весь мир развлечений в одном приложении",
      description: "Находи и бронируй рестораны, отели, развлечения и туры по всему миру за пару кликов",
      emoji: "🌍",
      bgColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      id: 2,
      title: "Бронируй всё мгновенно ⚡",
      subtitle: "Без очередей и ожидания",
      description: "Один QR код — мгновенное бронирование. Рестораны, отели, экскурсии — всё в твоих руках",
      emoji: "🎯",
      bgColor: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      id: 3,
      title: "Лучшие цены гарантированы 💰",
      subtitle: "Эксклюзивные предложения",
      description: "Специальные скидки, кэшбэк и бонусы только для пользователей Flyo",
      emoji: "💎",
      bgColor: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      id: 4,
      title: "Готов к приключениям? 🚀",
      subtitle: "Начни исследовать прямо сейчас",
      description: "Миллионы путешественников уже выбрали Flyo. Присоединяйся!",
      emoji: "🎉",
      bgColor: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    }
  ]

  const nextScreen = () => {
    if (currentScreen < onboardingData.length - 1) {
      setCurrentScreen(currentScreen + 1)
    } else {
      setShowMainApp(true)
    }
  }

  const skipOnboarding = () => {
    setShowMainApp(true)
  }

  const goToScreen = (index) => {
    setCurrentScreen(index)
  }

  if (showMainApp) {
    return <MainApp />
  }

  const currentData = onboardingData[currentScreen]

  return (
    <div className="onboarding-container" style={{ background: currentData.bgColor }}>
      {/* Skip Button */}
      <button className="skip-button" onClick={skipOnboarding}>
        Пропустить
      </button>

      {/* Content */}
      <div className="content">
        <div className="emoji-container">
          <span className="emoji">{currentData.emoji}</span>
        </div>

        <h1 className="title">{currentData.title}</h1>
        <h2 className="subtitle">{currentData.subtitle}</h2>
        <p className="description">{currentData.description}</p>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-container">
        {/* Dots Indicator */}
        <div className="dots-container">
          {onboardingData.map((_, index) => (
            <button
              key={index}
              className={`dot ${currentScreen === index ? 'active' : ''}`}
              onClick={() => goToScreen(index)}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="button-container">
          {currentScreen > 0 && (
            <button className="back-button" onClick={() => setCurrentScreen(currentScreen - 1)}>
              Назад
            </button>
          )}

          <button className="next-button" onClick={nextScreen}>
            {currentScreen === onboardingData.length - 1 ? 'Начать' : 'Далее'}
          </button>
        </div>

        {currentScreen === onboardingData.length - 1 && (
          <button className="login-button" onClick={skipOnboarding}>
            Уже есть аккаунт? Войти
          </button>
        )}
      </div>
    </div>
  )
}

function MainApp() {
  const cities = [
    { id: 1, name: 'Valencia', country: 'Spain', restaurants: '2.1K', hotels: '450' },
    { id: 2, name: 'Barcelona', country: 'Spain', restaurants: '3.5K', hotels: '890' },
    { id: 3, name: 'Madrid', country: 'Spain', restaurants: '4.2K', hotels: '1.2K' },
    { id: 4, name: 'Prague', country: 'Czech Republic', restaurants: '1.8K', hotels: '650' },
  ]

  return (
    <div className="main-app">
      <div className="header">
        <h1>🎉 Добро пожаловать в Flyo!</h1>
        <p>Куда отправимся сегодня?</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Поиск городов... 🔍"
          className="search-input"
        />
      </div>

      <h2 className="section-title">Популярные направления</h2>

      <div className="cities-grid">
        {cities.map((city) => (
          <div key={city.id} className="city-card">
            <div className="city-header">
              <h3>{city.name}</h3>
              <span className="country">{city.country}</span>
            </div>
            <div className="city-stats">
              <span>{city.restaurants} ресторанов</span>
              <span>{city.hotels} отелей</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
