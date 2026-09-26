import React, { useEffect, useRef, useState } from 'react';
import { Text, Animated, View, Dimensions } from 'react-native';

const windowHeight = Dimensions.get("window").height;
const windowwidth = Dimensions.get("window").width;

const CardProgressBar = (props) => {
    const width = useRef(new Animated.Value(windowwidth)).current;
    useEffect(() => {
        const animation = Animated.timing(width, {
            toValue: 0,
            duration: 50000, // Animation duration in milliseconds (you can adjust this value as needed)
            useNativeDriver: false,
        });

        const startAnimation = () => {
            animation.start(() => {
            });
        };
        const interval = setInterval(() => {
            props.onCardPop(false)
        }, 50000); // Adjust the interval duration as per your requirement


        startAnimation();

        return () => {
            animation.stop();
            clearInterval(interval)
        };
    }, [width]);


    return (
        <View>
            <Animated.View
                style={{
                    width: width.interpolate({ inputRange: [0, windowwidth], outputRange: ['0%', '100%'] }),
                    backgroundColor: '#F6FA00',
                    padding: 10,
                    // borderRadius: 10,
                    borderTopLeftRadius:10,
                    borderBottomLeftRadius:10,
                    transform: [{ scaleX: -1 }],
                    zIndex: 99,
                }}
            >
            </Animated.View>
        </View>
    );
};

export default CardProgressBar