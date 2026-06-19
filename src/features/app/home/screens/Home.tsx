import { View, Text, ScrollView } from 'react-native'
import React, { useRef } from 'react'
import { useScroll } from '../../../../context/ScrollContext'


const Box = () => {

  return (
    <View style={{ width: 100, height: 100, backgroundColor: 'red', margin: 10 }} >

    </View>
  )

}

const Home = () => {
  const prevY = useRef<number>(0)
  const { setDirection } = useScroll()


  return (
    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }} >
      <ScrollView onScroll={(e) => {
        const currentY = e.nativeEvent.contentOffset.y

        if (currentY > prevY.current) {
          setDirection('up')
        } else {
          setDirection('down')
        }

        prevY.current = currentY;
      }} >
        {Array.from({ length: 50 }).map((_, i) => (
          <Box key={i} />
        ))}
      </ScrollView>
    </View>
  )
}

export default Home