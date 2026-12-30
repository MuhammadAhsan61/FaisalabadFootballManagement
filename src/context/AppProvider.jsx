import React from 'react'
import AuthContect from './AuthContext'

const AppProvider = ({children}) => {
  return (
    <div>
      <AuthContect>
        {children}
      </AuthContect>
    </div>
  )
}

export default AppProvider