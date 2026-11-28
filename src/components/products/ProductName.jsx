import React from 'react'
import './Products.css'

function ProductName({ Name }) {
  return (
    <div>
      <p className="prod-title">{Name}</p>
    </div>
  )
}

export default ProductName
