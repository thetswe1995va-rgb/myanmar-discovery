
import { useState, useEffect, useRef } from 'react'
import './App.css'

const API_URL =
  'https://script.google.com/macros/s/AKfycbwjzjgyYH5pnDndMhaCrOxQfn6Uu_o-jHe8EfqeNS9M7XfdGo6EcE6WrZmjU_avCVl0RQ/exec'

<<<<<<< HEAD
const PUBLIC_URL =
  'https://thetswe1995va-rgb.github.io/myanmar-discovery/'

const locations = [
  {
    title: 'မြန်မာနိုင်ငံ',
    subtitle: 'Explore Myanmar',
    icon: '🇲🇲',
    image:
      'https://images.unsplash.com/photo-1513415277900-a62401e19be4?w=1200',
  },
  {
    title: 'မန္တလေးတိုင်းဒေသကြီး',
    subtitle: 'Mandalay Region',
    icon: '🏞️',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',
  },
]

const cities = [
  {
    name: 'ပြင်ဦးလွင် (မေမြို့)',
    english: 'Pyin Oo Lwin',
    icon: '🌲',
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900',
    aliases: ['ပြင်ဦးလွင်', 'မေမြို့', 'pyin oo lwin', 'maymyo'],
  },
  {
    name: 'မန္တလေးမြို့',
    english: 'Mandalay',
    icon: '🏯',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=900',
    aliases: ['မန္တလေးမြို့', 'မန္တလေး', 'mandalay'],
  },
  {
    name: 'မိုးကုတ်မြို့',
    english: 'Mogok',
    icon: '💎',
    image:
      'https://images.unsplash.com/photo-1511497584788-876760111969?w=900',
    aliases: ['မိုးကုတ်မြို့', 'မိုးကုတ်', 'mogok'],
  },
=======
const locations = [
  { title: 'မြန်မာနိုင်ငံ', subtitle: 'Explore Myanmar', icon: '🇲🇲' },
  { title: 'မန္တလေးတိုင်းဒေသကြီး', subtitle: 'Mandalay Region', icon: '🏞️' },
  { title: 'ပြင်ဦးလွင် (မေမြို့)', subtitle: 'Pyin Oo Lwin', icon: '🌲' },
>>>>>>> origin/main
]

const categories = [
  { name: 'လည်ပတ်စရာနေရာများ', en: 'Attractions', icon: '🏞️' },
  { name: 'ဟိုတယ်များ', en: 'Hotels', icon: '🏨' },
  { name: 'စားသောက်ဆိုင်များ', en: 'Restaurants', icon: '🍽️' },
  { name: 'ကော်ဖီဆိုင်များ', en: 'Cafes', icon: '☕' },
  { name: 'သယ်ယူပို့ဆောင်ရေး', en: 'Transport', icon: '🚕' },
  { name: 'အခြားဝန်ဆောင်မှုများ', en: 'Services', icon: '🏪' },
]

<<<<<<< HEAD
function normalizeText(value) {
  return String(value || '').trim().toLowerCase()
}

function isSamePlace(first, second) {
  if (first?.id != null && second?.id != null) {
    return String(first.id) === String(second.id)
  }

  return (
    normalizeText(first?.name) === normalizeText(second?.name) &&
    normalizeText(first?.location) === normalizeText(second?.location)
  )
}

function App() {
  const [level, setLevel] = useState(0)
  const [showCities, setShowCities] = useState(false)
  const [selectedCity, setSelectedCity] = useState(null)
=======
function App() {
  const [level, setLevel] = useState(0)
>>>>>>> origin/main
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(true)
  const [databaseError, setDatabaseError] = useState('')

<<<<<<< HEAD
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('myanmar-discovery-favorites')
      )

      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  const [activeTab, setActiveTab] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')

  // Share Link ကို တစ်ကြိမ်သာ ဖွင့်ရန်
  const openedSharedPlaceId = useRef('')

  const current = locations[level] || locations[0]
  const isSearching = searchQuery.trim().length > 0

  // Favorites ကို Browser ထဲမှာ သိမ်းထားခြင်း
  useEffect(() => {
    try {
      localStorage.setItem(
        'myanmar-discovery-favorites',
        JSON.stringify(favorites)
      )
    } catch (error) {
      console.error('Favorites save error:', error)
    }
  }, [favorites])

  // Database မှ နေရာများ ရယူခြင်း
=======
  const current = locations[level]

>>>>>>> origin/main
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
<<<<<<< HEAD
          throw new Error(
            data.message || 'Database မှ အချက်အလက် မရရှိပါ။'
          )
        }

        if (!cancelled) {
          setPlaces(
            Array.isArray(data.places) ? data.places : []
          )
=======
          throw new Error(data.message || 'Database မှ အချက်အလက် မရရှိပါ။')
        }

        if (!cancelled) {
          setPlaces(Array.isArray(data.places) ? data.places : [])
>>>>>>> origin/main
        }
      } catch (error) {
        console.error('Database error:', error)

        if (!cancelled) {
<<<<<<< HEAD
          setDatabaseError(
            error.message ||
              'အချက်အလက် ရယူရာတွင် ပြဿနာရှိနေပါသည်။'
          )
=======
          setDatabaseError(error.message || 'အချက်အလက် ရယူရာတွင် ပြဿနာရှိနေပါသည်။')
>>>>>>> origin/main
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

<<<<<<< HEAD
  // Database အချက်အလက်များကို သန့်စင်ခြင်း
  const normalizedPlaces = places
    .filter(
      (place) => normalizeText(place.status) !== 'draft'
    )
    .map((place) => {
      const category = categories.find(
        (item) =>
          normalizeText(item.en) === normalizeText(place.category)
      )

      return {
        ...place,
        name: place.name || 'အမည်မရှိသေးပါ',
        english: place.english || '',
        description:
          place.description ||
          'အသေးစိတ်အချက်အလက် မရှိသေးပါ။',
        icon: place.icon || category?.icon || '📍',
        location: place.location || 'ပြင်ဦးလွင်မြို့',
        photo: place.photo || '',
        phone: place.phone || '',
        about:
          place.about ||
          place.description ||
          'အကြောင်းအရာ မရှိသေးပါ။',
      }
    })

  // Share Link မှ ဝင်လာလျှင် သက်ဆိုင်ရာနေရာကို တိုက်ရိုက်ဖွင့်ခြင်း
  useEffect(() => {
    const sharedPlaceId = new URLSearchParams(
      window.location.search
    ).get('place')

    if (
      !sharedPlaceId ||
      loading ||
      openedSharedPlaceId.current === sharedPlaceId
    ) {
      return
    }

    openedSharedPlaceId.current = sharedPlaceId

    const matchedPlace = normalizedPlaces.find(
      (place) => String(place.id) === sharedPlaceId
    )

    if (matchedPlace) {
      setSelectedPlace(matchedPlace)
      setActiveTab('home')
      setLevel(1)
      setShowCities(false)
      setSelectedCity(null)
      setSelectedCategory(null)
      setSelectedPhoto(null)
      setSearchQuery('')
    }
  }, [loading, normalizedPlaces])

  // နေရာအလိုက် မြို့အမည် ရယူခြင်း
  function getPlaceCity(place) {
    const location = normalizeText(place.location)

    const matchedCity = cities.find((city) =>
      city.aliases.some((alias) =>
        location.includes(normalizeText(alias))
      )
    )

    return (
      matchedCity?.name ||
      place.location ||
      'တည်နေရာ မသိရသေးပါ'
    )
  }

  // Category အမည် ရယူခြင်း
  function getPlaceCategory(place) {
    const matchedCategory = categories.find(
      (item) =>
        normalizeText(item.en) === normalizeText(place.category)
    )

    return (
      matchedCategory?.name ||
      place.category ||
      'အမျိုးအစား မသိရသေးပါ'
    )
  }

  // တစ်နိုင်ငံလုံးရှိ Published နေရာများကို Search လုပ်ခြင်း
  const searchResults = normalizedPlaces.filter((place) => {
    const query = normalizeText(searchQuery)

    if (!query) return false

    const category = categories.find(
      (item) =>
        normalizeText(item.en) === normalizeText(place.category)
    )

    const locationText = normalizeText(place.location)

    const matchedCity = cities.find((city) =>
      city.aliases.some((alias) =>
        locationText.includes(normalizeText(alias))
      )
    )

    const searchableText = [
      place.name,
      place.english,
      place.location,
      place.description,
      place.about,
      place.category,
      place.phone,
      category?.name,
      category?.en,
      matchedCity?.name,
      matchedCity?.english,
      ...(matchedCity?.aliases || []),
    ]
      .map(normalizeText)
      .join(' ')

    const searchWords = query.split(/\s+/).filter(Boolean)

    return searchWords.every((word) =>
      searchableText.includes(word)
    )
  })

  // မြို့နှင့် Category အလိုက် နေရာများ စစ်ထုတ်ခြင်း
  const categoryPlaces =
    selectedCategory && selectedCity
      ? normalizedPlaces.filter((place) => {
          const location = normalizeText(place.location)

          const cityAliases = selectedCity.aliases.map(
            normalizeText
          )

          const matchesCity = cityAliases.some((alias) =>
            location.includes(alias)
          )

          return (
            normalizeText(place.category) ===
              normalizeText(selectedCategory.en) &&
            matchesCity
          )
        })
      : []

  // Home သို့ ပြန်သွားခြင်း
  function goHome() {
    setLevel(0)
    setShowCities(false)
    setSelectedCity(null)
    setSelectedCategory(null)
    setSelectedPlace(null)
    setSelectedPhoto(null)
    setSearchQuery('')
    setActiveTab('home')
  }

  // နောက်သို့ ပြန်သွားခြင်း
=======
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

>>>>>>> origin/main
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

<<<<<<< HEAD
    if (selectedCity) {
      setSelectedCity(null)
      return
    }

    if (showCities) {
      setShowCities(false)
      return
    }

=======
>>>>>>> origin/main
    if (level > 0) {
      setLevel(level - 1)
    }
  }

  function openNextLocation() {
<<<<<<< HEAD
    if (level === 0) {
      setLevel(1)
      setShowCities(false)
      return
    }

    if (level === 1) {
      setShowCities(true)
    }
  }

  function selectCity(city) {
    setSelectedCity(city)
    setSelectedCategory(null)
    setSelectedPlace(null)
    setSearchQuery('')
    setActiveTab('categories')
=======
    setLevel((previous) => Math.min(previous + 1, 2))
    setSelectedCategory(null)
    setSelectedPlace(null)
>>>>>>> origin/main
  }

  function selectCategory(category) {
    setSelectedCategory(category)
    setSelectedPlace(null)
<<<<<<< HEAD
    setSearchQuery('')
    setActiveTab('categories')
  }

  // Favorite ထည့်ခြင်း / ဖယ်ရှားခြင်း
  function toggleFavorite(place) {
    setFavorites((previous) => {
      const exists = previous.some((item) =>
        isSamePlace(item, place)
      )

      if (exists) {
        return previous.filter(
          (item) => !isSamePlace(item, place)
        )
      }

      return [...previous, place]
    })
  }

  function isFavorite(place) {
    return favorites.some((item) =>
      isSamePlace(item, place)
    )
  }

  function showFavorites() {
    setSelectedCity(null)
    setSelectedCategory(null)
    setSelectedPlace(null)
    setSelectedPhoto(null)
    setSearchQuery('')
    setActiveTab('favorites')
  }

  // နေရာအချက်အလက် မျှဝေခြင်း
  async function sharePlace(place) {
    const shareText = [
      `📍 ${place.name}`,
      `တည်နေရာ - ${place.location || 'မသိရသေးပါ'}`,
      place.phone ? `ဖုန်း - ${place.phone}` : '',
      place.about || place.description || '',
    ]
      .filter(Boolean)
      .join('\n')

    // သက်ဆိုင်ရာ Place ID ပါဝင်သော Share Link
    const shareUrl = new URL(PUBLIC_URL)

    if (place.id != null) {
      shareUrl.searchParams.set('place', String(place.id))
    }

    const shareLink = shareUrl.toString()

    const shareData = {
      title: `${place.name} - Myanmar Discovery`,
      text: shareText,
      url: shareLink,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        // Share မရပါက Copy လုပ်ခြင်း
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(
              `${shareText}\n\nMyanmar Discovery\n${shareLink}`
            )
          } else {
            throw new Error('Clipboard unavailable')
          }
        } catch {
          const textarea = document.createElement('textarea')

          textarea.value =
            `${shareText}\n\nMyanmar Discovery\n${shareLink}`

          textarea.style.position = 'fixed'
          textarea.style.opacity = '0'

          document.body.appendChild(textarea)
          textarea.select()

          const copied = document.execCommand('copy')

          document.body.removeChild(textarea)

          if (!copied) {
            throw new Error('Copy failed')
          }
        }

        alert('နေရာအချက်အလက်နှင့် Share Link ကို Copy လုပ်ပြီးပါပြီ။')
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Share error:', error)
        alert('Share လုပ်ရာတွင် အမှားရှိနေပါသည်။')
      }
    }
=======
>>>>>>> origin/main
  }

  function handleCardKeyDown(event, place) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
<<<<<<< HEAD
      setSelectedPlace(place)
    }
  }

  // Place Card စာရင်း
  function renderPlaceList(list) {
    if (loading) {
      return (
        <div className="empty-state">
          <span>⏳</span>
          <h3>အချက်အလက်များ ရယူနေပါသည်...</h3>
          <p>ခဏစောင့်ပေးပါ။</p>
        </div>
      )
    }

    if (databaseError) {
      return (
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
      )
    }

    if (list.length === 0) {
      return (
        <div className="empty-state">
          <span>{isSearching ? '🔎' : '📍'}</span>

          <h3>
            {isSearching
              ? 'ရှာဖွေမှုနှင့် ကိုက်ညီသောနေရာ မတွေ့ပါ'
              : activeTab === 'favorites'
                ? 'သိမ်းထားသောနေရာ မရှိသေးပါ'
                : 'စာရင်းမရှိသေးပါ'}
          </h3>

          <p>
            {isSearching
              ? 'အမည်၊ မြို့အမည် သို့မဟုတ် အမျိုးအစားကို ပြောင်းပြီး ထပ်ရှာကြည့်ပါ။'
              : activeTab === 'favorites'
                ? 'ကြိုက်နှစ်သက်သောနေရာများကို ♡ နှိပ်ပြီး သိမ်းထားနိုင်ပါတယ်။'
                : 'အချက်အလက်များကို မကြာမီ ထည့်သွင်းပေးပါမည်။'}
          </p>
        </div>
      )
    }

    return (
      <div className="place-grid">
        {list.map((place, index) => (
          <article
            className="place-card"
            key={place.id || `${place.name}-${index}`}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedPlace(place)}
            onKeyDown={(event) =>
              handleCardKeyDown(event, place)
            }
            aria-label={`${place.name} အသေးစိတ်ကြည့်ရန်`}
          >
            <div
              className="place-cover"
              onClick={(event) => {
                event.stopPropagation()

                if (place.photo) {
                  setSelectedPhoto(place.photo)
                }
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
              <div className="place-title-row">
                <div>
                  <h3>{place.name}</h3>

                  {place.english && (
                    <p className="place-english">
                      {place.english}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="favorite-button"
                  onClick={(event) => {
                    event.stopPropagation()
                    toggleFavorite(place)
                  }}
                  aria-label={
                    isFavorite(place)
                      ? 'Favorites မှ ဖယ်ရှားရန်'
                      : 'Favorite ထဲသို့ သိမ်းရန်'
                  }
                  title={
                    isFavorite(place)
                      ? 'Favorites မှ ဖယ်ရှားရန်'
                      : 'Favorite ထဲသို့ သိမ်းရန်'
                  }
                >
                  {isFavorite(place) ? '♥' : '♡'}
                </button>
              </div>

              <div className="place-meta">
                <span>📍 {getPlaceCity(place)}</span>
                <span>🏷️ {getPlaceCategory(place)}</span>
              </div>

              <p>{place.description}</p>

              <button
                type="button"
                className="place-button"
                onClick={(event) => {
                  event.stopPropagation()
                  setSelectedPlace(place)
                }}
              >
                အသေးစိတ်ကြည့်ရန် <span>➜</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    )
  }

  return (
    <main className="app">
      {/* Header */}
      <header className="header">
        <div
          className="brand"
          onClick={goHome}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter') goHome()
          }}
        >
          <span className="brand-icon">✦</span>

=======
      openPlace(place)
    }
  }

  return (
    <main className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-icon">✦</span>
>>>>>>> origin/main
          <div>
            <h1>Myanmar Discovery</h1>
            <p>Discover places. Explore more.</p>
          </div>
        </div>

<<<<<<< HEAD
        <div className="header-actions">
          <button
            type="button"
            className="header-favorites"
            onClick={showFavorites}
            aria-label="သိမ်းထားသောနေရာများ"
          >
            <span>♡</span>
            <small>Favorites</small>

            {favorites.length > 0 && (
              <i>{favorites.length}</i>
            )}
          </button>

          <span className="language">မြန်မာ | EN</span>
        </div>
      </header>

      {/* Welcome */}
=======
        <span className="language">မြန်မာ | EN</span>
      </header>

>>>>>>> origin/main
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

<<<<<<< HEAD
      {/* Explore */}
      <section className="explore">
        {/* Search */}
        <div className="search-box">
          <span>⌕</span>

          <input
            type="text"
            placeholder="နေရာ၊ မြို့အမည် ရှာဖွေပါ..."
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setSearchQuery('')
              }
            }}
            aria-label="နေရာများ ရှာဖွေရန်"
          />

          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearchQuery('')}
              aria-label="Search စာသားဖျက်ရန်"
              title="စာသားဖျက်ရန်"
            >
              ✕
            </button>
          )}
        </div>

        {/* Section Heading */}
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE BY LOCATION</p>

            <h2>
              {selectedPlace
                ? 'နေရာအသေးစိတ်'
                : isSearching
                  ? 'ရှာဖွေမှုရလဒ်များ'
                  : selectedCategory
                    ? selectedCategory.name
                    : activeTab === 'favorites'
                      ? 'သိမ်းထားသောနေရာများ'
                      : selectedCity
                        ? selectedCity.name
                        : showCities
                          ? 'မန္တလေးတိုင်းဒေသကြီးရှိ မြို့များ'
                          : current.title}
            </h2>
          </div>

          {(level > 0 ||
            showCities ||
            selectedCity ||
            selectedCategory ||
            selectedPlace) && (
            <button
              type="button"
              className="back-button"
              onClick={goBack}
            >
=======
      <section className="explore">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE BY LOCATION</p>
            <h2>ဘယ်နေရာကို ရှာဖွေမလဲ?</h2>
          </div>

          {(level > 0 || selectedCategory || selectedPlace) && (
            <button className="back-button" onClick={goBack}>
>>>>>>> origin/main
              ← နောက်သို့
            </button>
          )}
        </div>

<<<<<<< HEAD
        {/* Search Results */}
        {isSearching && !selectedPlace && (
          <div className="category-results">
            <p className="eyebrow">
              SEARCH RESULTS · {searchResults.length} PLACES
            </p>

            {renderPlaceList(searchResults)}
          </div>
        )}

        {/* Country / Region */}
        {!isSearching &&
          !selectedPlace &&
          !selectedCategory &&
          !selectedCity &&
          activeTab !== 'favorites' && (
            <div
              className="location-card"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(42, 25, 69, .78), rgba(42, 25, 69, .18)), url("${current.image}")`,
              }}
            >
              <div className="location-info">
                <span>STEP {level + 1} OF 2</span>
                <h3>{current.title}</h3>
                <p>{current.subtitle}</p>
              </div>

              {!showCities && (
                <button
                  type="button"
                  className="next-button"
                  onClick={openNextLocation}
                >
                  {level === 0
                    ? 'တိုင်းဒေသကြီး ရွေးမယ်'
                    : 'မြို့များ ကြည့်မယ်'}

                  <span>➜</span>
                </button>
              )}
            </div>
          )}

        {/* City List */}
        {!isSearching &&
          level === 1 &&
          showCities &&
          !selectedCity &&
          !selectedCategory &&
          !selectedPlace &&
          activeTab !== 'favorites' && (
            <div className="cities">
              <p className="eyebrow">
                EXPLORE MANDALAY REGION
              </p>

              <h2>ဘယ်မြို့ကို သွားကြမလဲ?</h2>

              <div className="city-grid">
                {cities.map((city) => (
                  <button
                    type="button"
                    className="city-card"
                    key={city.english}
                    onClick={() => selectCity(city)}
                    style={{
                      backgroundImage: `linear-gradient(0deg, rgba(35, 22, 57, .82), rgba(47, 29, 75, .12)), url("${city.image}")`,
                    }}
                  >
                    <span className="city-icon">
                      {city.icon}
                    </span>

                    <strong>{city.name}</strong>
                    <small>{city.english}</small>
                    <span className="city-arrow">➜</span>
                  </button>
                ))}
              </div>
            </div>
          )}

        {/* Selected City */}
        {!isSearching &&
          selectedCity &&
          !selectedCategory &&
          !selectedPlace &&
          activeTab !== 'favorites' && (
            <div className="selected-city">
              <div
                className="location-card"
                style={{
                  backgroundImage: `linear-gradient(90deg, rgba(42, 25, 69, .78), rgba(42, 25, 69, .18)), url("${selectedCity.image}")`,
                }}
              >
                <div className="location-info">
                  <span>YOUR SELECTED CITY</span>
                  <h3>{selectedCity.name}</h3>
                  <p>{selectedCity.english}</p>
                </div>
              </div>

              <div className="categories">
                <p className="eyebrow">
                  DISCOVER {selectedCity.english.toUpperCase()}
                </p>

                <h2>ဘာတွေ ရှာဖွေချင်ပါသလဲ?</h2>

                <div className="category-grid">
                  {categories.map((category) => (
                    <button
                      type="button"
                      className="category-card"
                      key={category.en}
                      onClick={() => selectCategory(category)}
                    >
                      <span>{category.icon}</span>
                      <strong>{category.name}</strong>
                      <small>{category.en}</small>
                      <span className="category-arrow">➜</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        {/* Category Results */}
        {!isSearching &&
          selectedCategory &&
          !selectedPlace && (
            <div className="category-results">
              <div className="results-heading">
                <div>
                  <p className="eyebrow">
                    {selectedCity?.english.toUpperCase()}
                  </p>

                  <h3>{selectedCategory.name}</h3>
                </div>
              </div>

              {renderPlaceList(categoryPlaces)}
            </div>
          )}

        {/* Favorites */}
        {!isSearching &&
          activeTab === 'favorites' &&
          !selectedPlace &&
          !selectedCategory && (
            <div className="category-results">
              <p className="eyebrow">YOUR SAVED PLACES</p>
              {renderPlaceList(favorites)}
            </div>
          )}

        {/* Place Details */}
=======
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

>>>>>>> origin/main
        {selectedPlace && (
          <div className="detail-page">
            <div
              className="detail-cover"
              onClick={() => {
                if (selectedPlace.photo) {
                  setSelectedPhoto(selectedPlace.photo)
                }
              }}
<<<<<<< HEAD
            >
              {selectedPlace.photo ? (
                <img
                  src={selectedPlace.photo}
                  alt={selectedPlace.name}
                />
=======
              style={{
                cursor: selectedPlace.photo ? 'zoom-in' : 'default',
              }}
            >
              {selectedPlace.photo ? (
                <img src={selectedPlace.photo} alt={selectedPlace.name} />
>>>>>>> origin/main
              ) : (
                <>
                  <span>{selectedPlace.icon}</span>
                  <p>PHOTO COMING SOON</p>
                </>
              )}
            </div>

            <div className="detail-content">
              <p className="eyebrow">PLACE DETAILS</p>
<<<<<<< HEAD

              <div className="place-title-row">
                <div>
                  <h2>{selectedPlace.name}</h2>

                  {selectedPlace.english && (
                    <p className="detail-english">
                      {selectedPlace.english}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="favorite-button"
                  onClick={() =>
                    toggleFavorite(selectedPlace)
                  }
                  aria-label={
                    isFavorite(selectedPlace)
                      ? 'Favorites မှ ဖယ်ရှားရန်'
                      : 'Favorite ထဲသို့ သိမ်းရန်'
                  }
                >
                  {isFavorite(selectedPlace) ? '♥' : '♡'}
                </button>
              </div>

              <div className="place-meta">
                <span>📍 {getPlaceCity(selectedPlace)}</span>
                <span>🏷️ {getPlaceCategory(selectedPlace)}</span>
              </div>

              <div className="detail-info">
                <span>📍</span>

                <div>
                  <strong>တည်နေရာ</strong>
                  <p>
                    {selectedPlace.location || 'အချက်အလက် မရှိသေးပါ'}
                  </p>
                </div>
              </div>

              {selectedPlace.phone && (
                <div className="detail-info">
                  <span>📞</span>

                  <div>
                    <strong>ဆက်သွယ်ရန်</strong>
                    <p>
                      <a
                        href={`tel:${String(selectedPlace.phone).replace(/[^\d+]/g, '')}`}
                      >
                        {selectedPlace.phone}
                      </a>
                    </p>
                  </div>
                </div>
              )}

=======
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

>>>>>>> origin/main
              <div className="detail-about">
                <h3>အကြောင်းအရာ</h3>
                <p>{selectedPlace.about}</p>
              </div>

              <button
<<<<<<< HEAD
                type="button"
                className="share-button"
                onClick={() => sharePlace(selectedPlace)}
              >
                ↗ နေရာအချက်အလက် မျှဝေရန်
              </button>

              <button
                type="button"
=======
>>>>>>> origin/main
                className="detail-back-button"
                onClick={() => setSelectedPlace(null)}
              >
                ← စာရင်းသို့ ပြန်သွားရန်
              </button>
            </div>
          </div>
        )}
      </section>

<<<<<<< HEAD
      {/* Footer */}
=======
>>>>>>> origin/main
      <footer>
        <p>© 2026 Myanmar Discovery</p>
        <p>Explore Myanmar, one place at a time.</p>
      </footer>

<<<<<<< HEAD
      {/* Photo Preview */}
=======
>>>>>>> origin/main
      {selectedPhoto && (
        <div
          className="photo-modal"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
<<<<<<< HEAD
            type="button"
=======
>>>>>>> origin/main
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

<<<<<<< HEAD
export default App
=======
export default App
>>>>>>> origin/main
