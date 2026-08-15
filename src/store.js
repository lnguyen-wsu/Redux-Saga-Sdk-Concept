import { configureStore } from '@reduxjs/toolkit'
import userReducer from './features/user'
import themeReducer  from './features/theme'
import weatherReducer  from './features/weather'
import createSagaMiddleware from 'redux-saga'
import rootSaga from './sagas/weatherSaga'

const sagaMiddleware = createSagaMiddleware()
const store = configureStore({
    reducer:{
        user: userReducer,
        theme : themeReducer,
        weather : weatherReducer
    },
    middleware: (get) => get().concat(sagaMiddleware)
})

sagaMiddleware.run(rootSaga)
export default store


/*
import {takeEvery, put} from 'redux-saga/effects' 
import { fetchWeather, fetchWeatherError, fetchWeatherSuccess } from '../reducers/weatherReducer'
import { getWeather } from '../sdk/getWeather'

function* fetchWeatherSaga(){
    try {
        const data = yield getWeather()
        yield put(fetchWeatherSuccess(data))
    } catch (error) {
        yield put(fetchWeatherError(error.message))
    }
}

function* fetchWeatherSagaWatcher(){
    yield takeEvery (fetchWeather.type, fetchWeatherSaga)
}

export default function* fetchWeatherRootSaga(){
    yield fetchWeatherSagaWatcher()
}
*/
