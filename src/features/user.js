import { createSlice } from '@reduxjs/toolkit'

const initialName = {
    name : '',
    email: '',
    age: 0
}
export const userReducer = createSlice({
    name: 'User',
    initialState: {data: initialName},
    reducers:{
        login: (state, action) =>{
            state.data = action.payload
        },
        logout :(state) => {
            state.data = initialName
        }
    }
})

export const {login, logout} = userReducer.actions
export default userReducer.reducer
