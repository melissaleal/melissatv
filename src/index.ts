import Blits from '@lightningjs/blits'
import App from './App'

Blits.Launch(App, 'app', {
  w: 1920,
  h: 1080,
  debugLevel: 1,
  fonts: [
    {
      family: 'lato',
      type: 'msdf',
      file: 'fonts/Lato-Regular.ttf',
    },
    {
      family: 'raleway',
      type: 'web', // 'msdf' --> tive problemas com a renderização de caracteres específicos
      file: 'fonts/Raleway-ExtraBold.ttf',
    },
    {
      family: 'opensans',
      type: 'web',
      file: 'fonts/OpenSans-Medium.ttf',
    },
    {
      family: 'materialdesignoutlined',
      type: 'web',
      file: 'fonts/MaterialSymbolsOutlined.ttf'
    },
    {
      family: 'materialdesignrounded',
      type: 'web',
      file: 'fonts/MaterialSymbolsRounded.ttf'
    }
  ],
})
