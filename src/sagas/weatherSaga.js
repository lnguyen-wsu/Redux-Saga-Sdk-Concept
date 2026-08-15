import { getWeather } from "../sdk/api"
import {put, takeEvery} from 'redux-saga/effects'
import { fetchWeather, fetchWeatherSuccess, fetchWeatherFailed } from '../features/weather'

function* fetchWeatherSaga(){
    try {
        const data = yield getWeather()
        yield put({type:fetchWeatherSuccess.type, payload: data })
    } catch (error) {
        yield put({type:fetchWeatherFailed.type, payload: error.message })
    }
}

function* watchFetchWeather(){
    yield takeEvery(fetchWeather.type, fetchWeatherSaga)
}

export default function* rootSaga(){
    yield watchFetchWeather()
}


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
