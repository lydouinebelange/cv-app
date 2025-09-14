import { create } from "zustand";
import { persist } from "zustand/middleware";


export const useUserStore = create(
    persist(
        (set) => ({
            email: null,
            name: null,
            picture: null,
            iat: null,
            exp: null,
            token: null,
            isAuthenticated: false,
            setUsers: (data) => set ({
                email: data?.email,
                name: data?.name,
                picture: data?.picture,
                iat: data?.iat,
                exp: data?.exp,
                token: data?.token,
                isAuthenticated: !!data?.token
             }),
            logOut: () => {
                set ({
                email: null,
                name: null,
                picture: null,
                iat: null,
                exp: null,
                token: null,
                isAuthenticated: false,
            }) 

                window.location.replace('/login')
            }

        }),
        { 
            name: "users"
        }

    )
)
