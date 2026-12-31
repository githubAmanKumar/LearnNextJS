import React from 'react'

export default async function page() {
  
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 2000)
    })
  return (
    <div>
      About
    </div>
  )
}
