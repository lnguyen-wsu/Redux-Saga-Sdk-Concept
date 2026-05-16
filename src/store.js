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
