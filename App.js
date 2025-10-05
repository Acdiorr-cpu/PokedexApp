import PantallaInicio from "./src/components/pantallaInicio";
import PokedexKanto from "./src/components/pokedexKanto";
import PokedexJohto from "./src/components/pokedexJohto";
import PokedexHoenn from "./src/components/pokedexHoenn";
import PokedexTeselia from "./src/components/pokedexTeselia";
import * as React from 'react';
import {createStaticNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import PokedexSinnoh from "./src/components/pokedexSinnoh";

const RootStack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: PantallaInicio,
      options: {title: 'Escoge una region'},
    },
    Kanto: {
      screen: PokedexKanto,
      options: {title: 'Pokedex de Kanto'},
    },
    Johto: {
      screen: PokedexJohto,
      options: { title: "Pokédex Johto" },
    },
    Hoenn: {
      screen: PokedexHoenn,
      options: { title: "Pokédex Hoenn" },
    },
    Sinnoh: {
      screen: PokedexSinnoh,
      options: {title: "Pokedex Sinnoh"}
    },
    Teselia: {
      screen: PokedexTeselia,
      options: {title: "Pokedex Teselia"}
    }
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}