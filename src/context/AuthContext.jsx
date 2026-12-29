import React, { createContext, useContext, useEffect, useReducer, useState } from 'react'

const Auth = createContext()

const initialState = { isAuth: false, user: {} }

const reducer = (state, { type, payload }) => {
    switch (type) {
        case 'SET_LOGIN':
            return { ...state, isAuth: true, user: payload }
        case 'SET_LOGOUT':
            return initialState
        default:
            return state
    }
}

const AuthContect = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState)
    const [isAppLoading, setIsAppLoading] = useState(true)

    const handleLogout = () => {
        dispatch({ type: 'SET_LOGOUT' })
        localStorage.removeItem('jwt')
    }

    const readProfile = () => {
        setTimeout(() => {
            setIsAppLoading(false)
        }, 2000)
    }

    useEffect(() => {
        readProfile()
    }, [])

    return (
        <Auth.Provider value={{ ...state, dispatch, handleLogout, isAppLoading, }}>
            {children}
        </Auth.Provider>
    )
}

export const useAuth = () => useContext(Auth)

export default AuthContect