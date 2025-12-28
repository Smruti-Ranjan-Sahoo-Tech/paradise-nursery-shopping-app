import React from 'react'

export default function AboutUs(){
  return (
    <div className="container">
      <div className="about-content">
        <h2>About Paradise Nursery</h2>
        <p>Welcome to Paradise Nursery, your destination for premium houseplants and botanical beauty. We're passionate about bringing nature into your home with carefully selected plants that thrive in indoor environments.</p>
        
        <h3 style={{fontSize: '20px', fontWeight: '600', marginTop: '28px', marginBottom: '12px', color: '#2d6a4f'}}>Our Mission</h3>
        <p>We believe every home deserves a touch of greenery. Our mission is to provide healthy, vibrant plants paired with expert care guidance, making it easy for anyone to create their own green sanctuary.</p>
        
        <h3 style={{fontSize: '20px', fontWeight: '600', marginTop: '28px', marginBottom: '12px', color: '#2d6a4f'}}>Why Choose Us</h3>
        <ul style={{fontSize: '16px', color: '#6c757d', lineHeight: '1.8', paddingLeft: '20px'}}>
          <li>Hand-picked plants from trusted suppliers</li>
          <li>Quality guaranteed with health-checked specimens</li>
          <li>Expert care guides included with every plant</li>
          <li>Sustainable and eco-friendly practices</li>
          <li>Dedicated customer support for your plant journey</li>
        </ul>
        
        <h3 style={{fontSize: '20px', fontWeight: '600', marginTop: '28px', marginBottom: '12px', color: '#2d6a4f'}}>Plant Data</h3>
        <p>Our plant collection features real botanical data sourced from iNaturalist, providing accurate information about plant species, characteristics, and care requirements. Each plant in our catalog is verified for authenticity and quality.</p>
      </div>
    </div>
  )
}
