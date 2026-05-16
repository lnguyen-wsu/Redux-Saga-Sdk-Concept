import { useDispatch } from 'react-redux'
import {useCallback, useState} from 'react'
import { login, logout } from '../features/user'
import { updateColor } from '../features/theme'
import { fetchWeather } from '../features/weather'

function Action() {
    const dispatch = useDispatch()
    const [isUserLoggedIn, setUserState] = useState(false)
    const [color, setColor] = useState('')
    const handleLogin = useCallback(() => {
        dispatch(login({
            name: "Lawn",
            email: "abc@gmail.com",
            age: 30
        }))
        setUserState(previous => !previous)
    })

    const handleLogOut = useCallback(() =>{
        dispatch(logout())
        setUserState(previous => !previous)
    })
    const handleUpdateColor = useCallback(() => {
        dispatch(updateColor(color))
    })

    const handleWeatherGet = useCallback(() => {
        dispatch(fetchWeather())
    },[dispatch])
    return (
        <div>
            { !isUserLoggedIn && 
            <button
                onClick={handleLogin}
            >Login</button>
            }
            { isUserLoggedIn && 
            <div>
                <input type='text' onChange={(state) => setColor(state.target.value)}
                />
                <button onClick={handleUpdateColor}>Update Color </button>
                <hr/>
                <button onClick={handleWeatherGet}>Fetch Weather</button>
                <hr />
                <button
                    onClick={handleLogOut}
                >LogOut</button>
            </div>
            }
        </div>
    )
}

export default Action
