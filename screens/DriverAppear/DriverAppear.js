// Created By - sharad yadav //

import { View, Text } from "react-native";
import React from "react";
import { FontAwesome5 } from "@expo/vector-icons";
import DriverAppearCart from "./DriverAppearCart";
import { useTranslation } from "react-i18next";


const DriverApper = () => {
     
    const {t} = useTranslation();

    const dataList = [
        {
            id: 1,
            title: "Alex Brown",
            Vehicle: "Vehicle : SUV Sedan",
            Model: "Maruti Swift Dzire",
            image: require("../../assets/driver.png"),
            Rating: "",
            price: "500",
            time: "24",
        },
        {
            id: 2,
            title: "Alex Brown",
            Vehicle: "Vehicle : SUV Sedan",
            Model: "Maruti Swift Dzire",
            image: require("../../assets/driver.png"),
            Rating: "",
            price: "500",
            time: "24",
        },
        {
            id: 3,
            title: "Alex Brown",
            Vehicle: "Vehicle : SUV Sedan",
            Model: "Maruti Swift Dzire",
            image: require("../../assets/driver.png"),
            Rating: "",
            price: "500",
            time: "24",
        },
        {
            id: 4,
            title: "Alex Brown",
            Vehicle: "Vehicle : SUV Sedan",
            Model: "Maruti Swift Dzire",
            image: require("../../assets/driver.png"),
            Rating: "",
            price: "500",
            time: "24",
        },
        {
            id: 5,
            title: "Alex Brown",
            Vehicle: "Vehicle : SUV Sedan",
            Model: "Maruti Swift Dzire",
            image: require("../../assets/driver.png"),
            Rating: "",
            price: "500",
            time: "24",
        },
    ];

    return (
        <View>
            <DriverAppearCart data={dataList} />
        </View>
    );
};

export default DriverApper;
