import {useState, useEffect} from 'react';
import { ImageBackground, Text, View, FlatList, Image } from 'react-native';
import PokedexK from '../data/PokedexK.json';
import styles from '../styles/globalStyles'

export default function PokedexKanto() {

  const [characters, setCharacters] =useState(PokedexK);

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
      source={{uri: 'https://i.pinimg.com/736x/39/3c/e6/393ce636c6ceac0b15ad4c454f247d60.jpg'}}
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
