import React from 'react'

const api = async (url) => {
    try {
        if(url === undefined || typeof url !== 'string') throw new Error("Wrong type of URL")
        try {
            new URL(url)
        } catch (error) {
            throw new Error(error.message)
        }

        const res = await fetch(url)
        if(!res.ok) throw new Error('something wrong when trying to get the response')
        const json = await res.json()
        const data = json && json.current_weather && json.current_weather.temperature
        if (data === undefined || data === null) throw new Error('No data')
        return data
    } catch (error) {
        
    }
}
const weatherUrl =
    process.env.REACT_APP_WEATHER_URL ||
    'https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current_weather=true'
export const getWeather = async() => {
    try {
        const data = await api(weatherUrl)
        return data
    } catch (error) {
        throw new Error(error.message)
    }
}
