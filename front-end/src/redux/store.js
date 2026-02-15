import {configureStore} from "@reduxjs/toolkit"

import getPosts from "../redux/features/postSlice"

export const store = configureStore({
    reducer:{
        posts:getPosts
    }
})

