'use client'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'


export interface AuthState {
    authorized: boolean,
}

const initialState: AuthState = {
    authorized: false
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        changeAuthorized: (state, action: PayloadAction<boolean>) => {
            state.authorized = action.payload
        }
    },
})

export const {
    changeAuthorized
} = authSlice.actions

export default authSlice.reducer