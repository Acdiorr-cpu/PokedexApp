import React, { useEffect, useState } from "react";
import { ImageBackground,FlatList, TouchableOpacity, Image, View, Text, TextInput, Button, Alert } from "react-native";
import styles from "../styles/globalStyles";
import { useNavigation } from "@react-navigation/native"; 

const regiones = [
  {
    id: 1,
    nombre: "Kanto",
    imagen:
      "https://images.wikidexcdn.net/mwuploads/wikidex/thumb/9/99/latest/20201030141454/Mapa_de_Kanto_en_LGPE.png/200px-Mapa_de_Kanto_en_LGPE.png",
    ruta: "Kanto",
  },
  {
    id: 2,
    nombre: "Johto",
    imagen:
      "https://images.wikidexcdn.net/mwuploads/wikidex/thumb/4/43/latest/20090920215330/Johto_mapa_juegos.png/210px-Johto_mapa_juegos.png",
    ruta: "Johto",
  },
  {
    id: 3,
    nombre: "Hoenn",
    imagen:
      "https://images.wikidexcdn.net/mwuploads/wikidex/thumb/9/99/latest/20081229021010/Hoenn_mapa_juegos.png/210px-Hoenn_mapa_juegos.png",
    ruta: "Hoenn",
  },
  {
    id: 4,
    nombre: "Sinnoh",
    imagen:
      "https://images.wikidexcdn.net/mwuploads/wikidex/0/03/latest/20210526190738/Sinnoh_mapa_juegos.png",
    ruta: "Sinnoh",
  },
  {
    id: 4,
    nombre: "Teselia",
    imagen:
      "https://images.wikidexcdn.net/mwuploads/wikidex/d/dd/latest/20120710141029/Teselia2_mapa_juegos.png",
    ruta: "Teselia",
  }
];

export default function PantallaInicio() {
const navigation = useNavigation();

const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.cardRegion}
      onPress={() => navigation.navigate(item.ruta)}
    >
      <Image source={{ uri: item.imagen }} style={styles.iconRegion} />
      <Text style={styles.textRegion}>{item.nombre}</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground 
      source={{uri: 'https://w0.peakpx.com/wallpaper/955/863/HD-wallpaper-pokeball-ball-game-pokemon.jpg'}}
      style={styles.background}
    >
      <View style={styles.container}>
      <FlatList
        data={regiones}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        numColumns={3} 
        contentContainerStyle={styles.gridContainer}
      />
    </View>
    </ImageBackground>
  );
}
