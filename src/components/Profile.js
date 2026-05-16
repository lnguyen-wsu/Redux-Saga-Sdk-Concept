import { useSelector } from 'react-redux'

function Profile() {
    const user = useSelector((state) => state.user.data)
    const colorTheme = useSelector((state) => state.theme.data)
    const weather = useSelector((state) => state.weather)
    return (
        <div style={{color: colorTheme }}>

            {user && user.name !== '' &&
                <div>              
                    <h3>Profile</h3>
                    <p>Name is {user.name}</p>
                    <p>Age is {user.age}</p>
                    <p>Email is {user.email}</p>
                </div>
            }
            {
                weather && (weather.data || weather.error) && 
                <div> 
                    <h3>Weather</h3>
                    {weather.loading && <p>Loading Weather ... </p>}
                    {weather.data && <p>{weather.data}°C</p>}
                    {weather.error && <p>{weather.error} </p>}
                </div>
            }
        </div>
    )
}

export default Profile
