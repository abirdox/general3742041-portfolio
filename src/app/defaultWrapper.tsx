'use client'
import { ToastContainer } from 'react-toastify';
import { PrimeReactProvider, PrimeReactContext } from 'primereact/api';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changeTheme } from '@/features/app/redux/slice';
import { RootState } from '@/utils/store';

export function DefaultWrapper({ children }: { children: React.ReactNode }) {

    const dispatch = useDispatch();
    const theme = useSelector((state: RootState) => state.app.theme)
    const darkThemeMq = window.matchMedia("(prefers-color-scheme: dark)");
    darkThemeMq.addListener(e => {
        if (e.matches) {
            dispatch(changeTheme('dark-theme'))
        } else {
            dispatch(changeTheme('light-theme'))
        }
    });


    return (
        <>
            <div className={theme}>
                <PrimeReactProvider>
                    {children}
                    <ToastContainer
                        position="top-center"
                        autoClose={5000}
                        hideProgressBar={false}
                        newestOnTop={false}
                        closeOnClick
                        rtl={false}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme="dark" />
                </PrimeReactProvider>
            </div>
        </>
    )
}