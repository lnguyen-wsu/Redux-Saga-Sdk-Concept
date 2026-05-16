import { createSlice } from '@reduxjs/toolkit'

export const themeReducer = createSlice({
    name: 'Theme',
    initialState : {data: ''},
    reducers:{
        updateColor : (state, action) => {
            state.data = action.payload
        }
    }
})

export const {updateColor} = themeReducer.actions
export default themeReducer.reducer
