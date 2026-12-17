import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { SavedNews } from '../types/news'

interface SavedState {
    items: SavedNews[]
}

const initialState: SavedState = {
    items: [],
}

const savedSlice = createSlice({
    name: 'saved',
    initialState,
    reducers: {
        toggleSave: (state, action: PayloadAction<SavedNews>) => {
            const exists = state.items.some((a) => a.id === action.payload.id)
            if (exists) {
                state.items = state.items.filter((a) => a.id !== action.payload.id)
            } else {
                state.items.push(action.payload)
            }
        },
        removeSaved: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter((a) => a.id !== action.payload)
        },
    },
})

export const { toggleSave, removeSaved } = savedSlice.actions
export default savedSlice.reducer
