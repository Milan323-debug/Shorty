"use client"
import { auth } from '@/configs/firebaseConfig';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import React from 'react'

export const Authentication = ({children}) => {
    const provider = new GoogleAuthProvider();

    const onSignInClick = () => {
        signInWithPopup(auth, provider)
            .then((result) => {
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                const user = result.user;
                console.log(user);
            }).catch((error) => {
                console.error('Authentication error:', error.message);
            });
    }

    return (
        <div onClick={onSignInClick}>{children}</div>
    )
}
