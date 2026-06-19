import { View, Text } from 'react-native'
import React, { createContext, ReactNode, useContext, useState } from 'react'

type Direction = 'up' | 'down' | null

type ScrollContextType = {
    direction: Direction
    setDirection: React.Dispatch<React.SetStateAction<Direction>>
}


const ScrollContext = createContext<ScrollContextType | null>(null);

const ScrollProvider = ({ children }: { children: ReactNode }) => {
    const [direction, setDirection] = useState<Direction>(null)

    return (
        <ScrollContext.Provider value={{ direction, setDirection }} >
            {children}
        </ScrollContext.Provider>
    )
}

export const useScroll = () => {
    const context = useContext(ScrollContext);
    if (!context) {
        throw new Error("'useScroll must be used inside ScrollProvider")
    }
    return context
}

export default ScrollProvider