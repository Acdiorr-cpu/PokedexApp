import {useState, useEffect} from 'react';
import { ImageBackground, Text, View, FlatList, Image } from 'react-native';
import PokedexT from '../data/PokedexT.json';
import styles from '../styles/globalStyles'

export default function PokedexTeselia() {
const [characters, setCharacters] =useState(PokedexT);
  
    const imprimirItem = ({item}) =>(
      <View style={styles.card}>
        <Image source={{uri: item.image}} style={styles.avatar} />
        <Text style={styles.id}>#{String(item.id).padStart(4, '0')}</Text>
        <Text style={{fontWeight: 'bold'}}>{item.name}</Text>
        <View style={styles.typesContainer}>
          {item.type.map((tipo, index)=>(
            <Text key={index} style={[styles.type, {backgroundColor: styles.typeColors[tipo] || '#ccc'}]}>
              {tipo}
            </Text>
          ))}
        </View>
      </View>
    );
  return (
    <ImageBackground
      source={{uri: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/watch-pokemon-tv/seasons/season16/season16_ep06_ss01.jpg'}}
      style={styles.background}
    >
      <View style={styles.container}>
      <FlatList
        data ={characters}
        keyExtractor={(item)=> String(item.id)}
        renderItem={imprimirItem}
        numColumns={3}
        columnWrapperStyle={{justifyContent: 'space-around'}}
      />
    </View>
    </ImageBackground>
  );
}
