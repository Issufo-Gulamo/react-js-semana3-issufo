import React from 'react'

const Card = ({ title, children }) => {
  return (
    <div className="bg-white dark:bg-gray-800 border rounded-lg shadow-sm p-4">
      {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
      <div>{children}</div>
    </div>
  )
}

export default Card
