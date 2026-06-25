import { create } from "zustand";

export const profileStore = create((set) => ({
    profileg : null,
    access_token :null,

    setProfile: (param) =>
        set(() => ({
            profileg: param
        })),
    logout: () => {
                localStorage.clear(); // សម្អាត storage ពេល logout
                set(() => ({
                    profileg: null,
                    access_token: null,
                }));
            },
    setAccesstoken : (param) =>
        set(() => ({
            access_token: param
        }))
}));