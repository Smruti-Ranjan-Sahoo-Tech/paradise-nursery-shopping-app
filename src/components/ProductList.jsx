import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addItem } from '../redux/CartSlice'

export default function ProductList(){
  const dispatch = useDispatch()
  const cartItems = useSelector(s => s.cart.items)
  const [plants, setPlants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchPlants()
  }, [])

  const fetchPlants = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('https://api.inaturalist.org/v1/taxa?q=plant&per_page=30&order=desc&order_by=observations_count')
      const data = await response.json()
      
      if (data.results && Array.isArray(data.results)) {
        const processedPlants = data.results.map((plant, index) => ({
          id: `plant_${plant.id}`,
          name: plant.name || `Plant ${index+1}`,
          description: plant.rank || 'Plant',
          price: Math.floor(Math.random() * 40) + 8,
          image: plant.default_photo?.medium_url || 'https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?auto=format&fit=crop&w=800&q=60'
        }))

        // Group into categories and ensure at least 6 unique plants per category
        const categories = ['Tropical', 'Succulents', 'Ferns']
        const buckets = { Tropical: [], Succulents: [], Ferns: [] }

        // Distribute fetched plants round-robin into the category buckets
        processedPlants.forEach((p, i) => {
          const cat = categories[i % categories.length]
          buckets[cat].push(p)
        })

        // If any category has fewer than 6 items, fill with placeholders
        categories.forEach(cat => {
          while (buckets[cat].length < 6) {
            const idx = buckets[cat].length + 1
            buckets[cat].push({
              id: `placeholder_${cat}_${idx}`,
              name: `${cat} Plant ${idx}`,
              description: cat,
              price: Math.floor(Math.random() * 40) + 8,
              image: 'https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?auto=format&fit=crop&w=800&q=60'
            })
          }
        })

        // Flatten into a single array where each item has a category property
        const withCategory = []
        categories.forEach(cat => {
          buckets[cat].forEach(p => withCategory.push({...p, category: cat}))
        })

        setPlants(withCategory)
      }
    } catch (err) {
      setError('Failed to load plants. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  function handleAdd(p){
    dispatch(addItem(p))
  }

  if (loading) {
    return (
      <div className="container">
        <h2>Explore Our Plants</h2>
        <div className="loading-grid">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="loading-card">
              <div className="loading-card-image"></div>
              <div className="loading-card-title"></div>
              <div className="loading-card-price"></div>
              <div className="loading-card-button"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <h2>Explore Our Plants</h2>
        <div style={{textAlign: 'center', padding: '40px 20px', color: '#6c757d'}}>
          <p>{error}</p>
          <button onClick={fetchPlants} style={{marginTop: '16px', padding: '10px 20px', background: '#2d6a4f', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600'}}>Try Again</button>
        </div>
      </div>
    )
  }

  const categories = Array.from(new Set(plants.map(p => p.category)))

  return (
    <div className="container">
      <h2>Explore Our Plants</h2>
      {categories.map(cat => (
        <section key={cat} style={{marginBottom: '32px'}}>
          <h3 style={{marginBottom: '12px'}}>{cat}</h3>
          <div className="grid">
            {plants.filter(p => p.category === cat).map(p => {
              const { id, name, price, image, description } = p
              return (
                <div className="card" key={id}>
                  <img src={image} alt={name} />
                  <h4>{name}</h4>
                  <div className="card-description">{description}</div>
                  <div className="card-price">${price.toFixed(2)}</div>
                  <button
                    onClick={() => handleAdd(p)}
                    disabled={!!cartItems[id]}
                  >
                    {cartItems[id] ? 'Added ✓' : 'Add to Cart'}
                  </button>
                </div>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
