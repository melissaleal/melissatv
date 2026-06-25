import Blits from '@lightningjs/blits'

import Thumbnail from '../components/Thumbnail'
import Header from '../components/Header'
import HeroBanner from '../components/HeroBanner'
import Icon from '../components/Icon'

const colors = ['#f5f3ff', '#ede9fe', '#ddd6fe', '#c4b5fd', '#a78bfa']

export default Blits.Component('Home', {
  components: {
    Header,
    HeroBanner,
    Thumbnail,
    Icon
  },
  template: `
    <Element w="1920" h="1080" color="#1e293b" overflow="false">
      <Element
        y="0"
        w="1920"
        h="1080"
        alpha="0.3"
        src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_0.jpg"
      />
      <Header ref="header" />
      <HeroBanner
        name="Diana"
        description="Empunhando sua espada lunar crescente, Diana luta como uma guerreira dos
      Lunari, um credo quase extinto nas terras ao redor do Monte Targon. Vestida com uma armadura brilhante da cor da neve
      de inverno noturna, ela e a personificacao do poder da lua prateada. Dotada com a essencia de um Aspecto de alem do
      cume de Targon, Diana ja nao e mais totalmente humana e tem dificuldades para dominar seu poder e proposito neste
      mundo."
        nickname="o Escarnio da Lua"
      />
    
      <Thumbnail y="600" :for="(thumb, index) in $thumbs" :x="$index * 286" :url="$thumb" />
    
      <!-- <Text content="star" font="materialdesignrounded" x="800" :color="rgb(0, 117, 0)" placement="middle" /> -->
    </Element>`,
  state() {
    return {
      thumbs: [
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_0.jpg',
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_1.jpg',
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_2.jpg',
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_3.jpg',
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_11.jpg',
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_12.jpg',
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_18.jpg',
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_14.jpg',
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_15.jpg',
      ]
    }
  },
  hooks: {
    ready() {
      this.$select('header').$focus();
    },
  },
})
