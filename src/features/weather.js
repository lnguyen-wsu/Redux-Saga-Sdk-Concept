import { createSlice } from '@reduxjs/toolkit'

export const weatherReducer = createSlice({
    name: 'Weather',
    initialState:{
        data: null, 
        error: null, 
        loading: false
    },
    reducers:{
        fetchWeather:(state) =>{
            state.loading = true
            state.error = null
            state.data = null
        },
        fetchWeatherSuccess:(state,action) => {
            state.loading = false
            state.data = action.payload
            state.error = null
        },
        fetchWeatherFailed:(state, action) => {
            state.loading = false
            state.data = null
            state.error = action.payload
        }
    }
})

export const {
    fetchWeather, fetchWeatherSuccess, fetchWeatherFailed
} = weatherReducer.actions
export default weatherReducer.reducer
