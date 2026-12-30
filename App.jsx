import { useState, useEffect } from 'react'
import './App.css'

const API_URL =
  'https://script.google.com/macros/s/AKfycbwjzjgyYH5pnDndMhaCrOxQfn6Uu_o-jHe8EfqeNS9M7XfdGo6EcE6WrZmjU_avCVl0RQ/exec'

const locations = [
  { title: 'မြန်မာနိုင်ငံ', subtitle: 'Explore Myanmar', icon: '🇲🇲' },
  { title: 'မန္တလေးတိုင်းဒေသကြီး', subtitle: 'Mandalay Region', icon: '🏞️' },
  { title: 'ပြင်ဦးလွင် (မေမြို့)', subtitle: 'Pyin Oo Lwin', icon: '🌲' },
]

const categories = [
  { name: 'လည်ပတ်စရာနေရာများ', en: 'Attractions', icon: '🏞️' },
  { name: 'ဟိုတယ်များ', en: 'Hotels', icon: '🏨' },
  { name: 'စားသောက်ဆိုင်များ', en: 'Restaurants', icon: '🍽️' },
  { name: 'ကော်ဖီဆိုင်များ', en: 'Cafes', icon: '☕' },
  { name: 'သယ်ယူပို့ဆောင်ရေး', en: 'Transport', icon: '🚕' },
  { name: 'အခြားဝန်ဆောင်မှုများ', en: 'Services', icon: '🏪' },
]

function App() {
  const [level, setLevel] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(true)
  const [databaseError, setDatabaseError] = useState('')

  const current = locations[level]

  useEffect(() => {
    let cancelled = false

    async function loadPlaces() {
      try {
        setLoading(true)
        setDatabaseError('')

        const response = await fetch(API_URL, {
          method: 'POST',
          body: JSON.stringify({ action: 'getPlaces' }),
        })

        if (!response.ok) {
          throw new Error('Database ချိတ်ဆက်မှု မအောင်မြင်ပါ။')
        }

        const data = await response.json()

        if (!data.success) {
          throw new Error(data.message || 'Database မှ အချက်အလက် မရရှိပါ။')
        }

        if (!cancelled) {
          setPlaces(Array.isArray(data.places) ? data.places : [])
        }
      } catch (error) {
        console.error('Database error:', error)

        if (!cancelled) {
          setDatabaseError(error.message || 'အချက်အလက် ရယူရာတွင် ပြဿနာရှိနေပါသည်။')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadPlaces()

    return () => {
      cancelled = true
    }
  }, [])

  // Database မှရလာသော အချက်အလက်များကို UI အတွက် ပြင်ဆင်ခြင်း
  const normalizedPlaces = places.map((place) => {
    const category = categories.find(
      (item) => item.en === place.category
    )

    return {
      ...place,
      name: place.name || 'အမည်မရှိသေးပါ',
      english: place.english || '',
      description: place.description || 'အသေးစိတ်အချက်အလက် မရှိသေးပါ။',
      icon: place.icon || category?.icon || '📍',
      location: place.location || 'ပြင်ဦးလွင်မြို့',
      photo: place.photo || '',
      about: place.about || place.description || 'အကြောင်းအရာ မရှိသေးပါ။',
    }
  })

  const categoryPlaces = selectedCategory
    ? normalizedPlaces.filter(
        (place) => place.category === selectedCategory.en
      )
    : []

  function openPlace(place) {
    setSelectedPlace(place)
  }

  function goBack() {
    if (selectedPhoto) {
      setSelectedPhoto(null)
      return
    }

    if (selectedPlace) {
      setSelectedPlace(null)
      return
    }

    if (selectedCategory) {
      setSelectedCategory(null)
      return
    }

    if (level > 0) {
      setLevel(level - 1)
    }
  }

  function openNextLocation() {
    setLevel((previous) => Math.min(previous + 1, 2))
    setSelectedCategory(null)
    setSelectedPlace(null)
  }

  function selectCategory(category) {
    setSelectedCategory(category)
    setSelectedPlace(null)
  }

  function handleCardKeyDown(event, place) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openPlace(place)
    }
  }

  return (
    <main className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-icon">✦</span>
          <div>
            <h1>Myanmar Discovery</h1>
            <p>Discover places. Explore more.</p>
          </div>
        </div>

        <span className="language">မြန်မာ | EN</span>
      </header>

      <section className="welcome">
        <p className="eyebrow">YOUR JOURNEY STARTS HERE</p>

        <h2>
          နေရာသစ်တွေကို
          <br />
          အတူတူ ရှာဖွေကြမယ်။
        </h2>

        <p className="welcome-text">
          မြန်မာနိုင်ငံရဲ့ လည်ပတ်စရာနေရာများ၊ ဟိုတယ်များနဲ့
          ဒေသတွင်းဝန်ဆောင်မှုများကို တစ်နေရာတည်းမှာ ရှာဖွေလိုက်ပါ။
        </p>
      </section>

      <section className="explore">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE BY LOCATION</p>
            <h2>ဘယ်နေရာကို ရှာဖွေမလဲ?</h2>
          </div>

          {(level > 0 || selectedCategory || selectedPlace) && (
            <button className="back-button" onClick={goBack}>
              ← နောက်သို့
            </button>
          )}
        </div>

        {!selectedPlace && (
          <div className="location-card">
            <div className="location-icon">{current.icon}</div>

            <div className="location-info">
              <span>STEP {level + 1} OF 3</span>
              <h3>{current.title}</h3>
              <p>{current.subtitle}</p>
            </div>

            {level < 2 && (
              <button className="next-button" onClick={openNextLocation}>
                ရွေးချယ်မယ် →
              </button>
            )}
          </div>
        )}

        {level === 2 && !selectedPlace && (
          <div className="categories">
            <p className="eyebrow">DISCOVER PYIN OO LWIN</p>
            <h2>ဘာတွေ ရှာဖွေချင်ပါသလဲ?</h2>

            <div className="category-grid">
              {categories.map((category) => (
                <button
                  className={`category-card ${
                    selectedCategory?.en === category.en ? 'active' : ''
                  }`}
                  key={category.en}
                  onClick={() => selectCategory(category)}
                >
                  <span>{category.icon}</span>
                  <strong>{category.name}</strong>
                  <small>{category.en}</small>
                </button>
              ))}
            </div>

            {selectedCategory && (
              <div className="category-results">
                <div className="results-heading">
                  <div>
                    <p className="eyebrow">PYIN OO LWIN</p>
                    <h3>{selectedCategory.name}</h3>
                  </div>

                  <button
                    className="back-button"
                    onClick={() => setSelectedCategory(null)}
                  >
                    ← အမျိုးအစားများ
                  </button>
                </div>

                {loading ? (
                  <div className="empty-state">
                    <span>⏳</span>
                    <h3>အချက်အလက်များ ရယူနေပါသည်...</h3>
                    <p>ခဏစောင့်ပေးပါ။</p>
                  </div>
                ) : databaseError ? (
                  <div className="empty-state error-state">
                    <span>⚠️</span>
                    <h3>Database ချိတ်ဆက်မှု အမှား</h3>
                    <p>{databaseError}</p>
                    <button
                      className="place-button"
                      onClick={() => window.location.reload()}
                    >
                      ပြန်လည်ကြိုးစားမယ်
                    </button>
                  </div>
                ) : categoryPlaces.length > 0 ? (
                  <div className="place-grid">
                    {categoryPlaces.map((place, index) => (
                      <article
                        className="place-card"
                        key={place.id || index}
                        role="button"
                        tabIndex={0}
                        onClick={() => openPlace(place)}
                        onKeyDown={(event) => handleCardKeyDown(event, place)}
                        aria-label={`${place.name} အသေးစိတ်ကြည့်ရန်`}
                      >
                        <div
                          className="place-cover"
                          onClick={(event) => {
                            event.stopPropagation()
                            if (place.photo) setSelectedPhoto(place.photo)
                          }}
                          style={{
                            cursor: place.photo ? 'zoom-in' : 'pointer',
                          }}
                        >
                          {place.photo ? (
                            <img
                              src={place.photo}
                              alt={place.name}
                              onError={(event) => {
                                event.currentTarget.style.display = 'none'
                              }}
                            />
                          ) : (
                            <>
                              <span>{place.icon}</span>
                              <small>PHOTO COMING SOON</small>
                            </>
                          )}
                        </div>

                        <div className="place-content">
                          <h3>{place.name}</h3>

                          {place.english && (
                            <p className="place-english">{place.english}</p>
                          )}

                          <p>{place.description}</p>

                          <button
                            className="place-button"
                            onClick={(event) => {
                              event.stopPropagation()
                              openPlace(place)
                            }}
                          >
                            အသေးစိတ်ကြည့်ရန် →
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <span>{selectedCategory.icon}</span>
                    <h3>စာရင်းမရှိသေးပါ</h3>
                    <p>
                      ဒီအမျိုးအစားအတွက် အချက်အလက်များကို
                      မကြာမီ ထည့်သွင်းပေးပါမည်။
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {selectedPlace && (
          <div className="detail-page">
            <div
              className="detail-cover"
              onClick={() => {
                if (selectedPlace.photo) {
                  setSelectedPhoto(selectedPlace.photo)
                }
              }}
              style={{
                cursor: selectedPlace.photo ? 'zoom-in' : 'default',
              }}
            >
              {selectedPlace.photo ? (
                <img src={selectedPlace.photo} alt={selectedPlace.name} />
              ) : (
                <>
                  <span>{selectedPlace.icon}</span>
                  <p>PHOTO COMING SOON</p>
                </>
              )}
            </div>

            <div className="detail-content">
              <p className="eyebrow">PLACE DETAILS</p>
              <h2>{selectedPlace.name}</h2>

              {selectedPlace.english && (
                <p className="detail-english">{selectedPlace.english}</p>
              )}

              <div className="detail-info">
                <span>📍</span>
                <div>
                  <strong>တည်နေရာ</strong>
                  <p>{selectedPlace.location}</p>
                </div>
              </div>

              <div className="detail-about">
                <h3>အကြောင်းအရာ</h3>
                <p>{selectedPlace.about}</p>
              </div>

              <button
                className="detail-back-button"
                onClick={() => setSelectedPlace(null)}
              >
                ← စာရင်းသို့ ပြန်သွားရန်
              </button>
            </div>
          </div>
        )}
      </section>

      <footer>
        <p>© 2026 Myanmar Discovery</p>
        <p>Explore Myanmar, one place at a time.</p>
      </footer>

      {selectedPhoto && (
        <div
          className="photo-modal"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="photo-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photo"
          >
            ×
          </button>

          <img
            src={selectedPhoto}
            alt="Expanded place"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}

export default App