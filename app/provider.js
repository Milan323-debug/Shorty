"use client";
import React, { useContext, useEffect, useState } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/configs/firebaseConfig";
import { AuthContext } from "./_context/AuthContext";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const Provider = ({ children }) => {
  const [user, setUser] = useState(null);
  const createUser = useMutation(api.users.CreateNewUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const convexUser = await createUser({
            name: firebaseUser.displayName,
            email: firebaseUser.email,
            pictureURL: firebaseUser.photoURL,
          });
          // Combine Firebase user with Convex data and ensure credits are updated
          setUser({
            ...firebaseUser,
            credits: convexUser?.credits || 0,
            convexId: convexUser?._id,
          });
          console.log("User created/updated in Convex:", convexUser);
        } catch (error) {
          console.error("Error creating user in Convex:", error);
          // Still set the Firebase user even if Convex fails
          setUser(firebaseUser);
        }
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, [createUser]);

  // Add credit update listener
  const userCredits = useQuery(api.users.getUserCredits, 
    user?.convexId ? { userId: user.convexId } : "skip"
  );

  useEffect(() => {
    if (userCredits && user) {
      setUser(prev => ({
        ...prev,
        credits: userCredits
      }));
    }
  }, [userCredits]);

  return (
    <AuthContext.Provider value={{ user }}>
      <NextThemesProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
      >
        {children}
      </NextThemesProvider>
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within a Provider");
  }
  return context;
}

export default Provider;
