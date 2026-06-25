import Blits from "@lightningjs/blits";
import Icon from "./Icon";

export default Blits.Component('Header', {
  components: {
    Icon
  },
  template: `
    <Element id="header" x="0" y="0" w="1920" h="200" :color="$header_gradient">
      <!-- <Text content="home" font="materialdesignoutlined" placement="middle" x="800" size="24" :color="$txtcolor" /> -->
    
      <Element id="navigationBar" x="20" h="100" :w="$labels.length * 140">
        <Element
          id="navigationTab"
          :for="(label, index) in $labels"
          :x="$index * 140"
          w="140"
          h="38"
          rounded="50"
          placement="middle"
          :color="$focusedIndex === $index ? $focusedtab_bgcolor : 'transparent'"
        >
          <Text
            id="navigationLabel"
            content="$label"
            size="18"
            placement="center"
            y="12"
            font="raleway-medium"
            :color="$tab_color"
          />
        </Element>
      </Element>
    
      <Element id="actionBar" h="100" :w="$icons.length * 58" :x="1900-$icons.length * 58">
        <Element
          id="actionBtn"
          :for="(icon, index) in $icons"
          :x="$index * 58"
          :w="48"
          :h="48"
          rounded="50"
          placement="middle"
          :color="$focusedIndex === $labels.length + $index ? $focusedicon_bgcolor : 'transparent'"
        >
          <Icon
            id="actionIcon"
            label="$icon"
            size="$iconSize"
            placement="{x:'center', y:'middle'}"
            :iconColor="$icon_color"
        /></Element>
      </Element>
    </Element>
  `,
  state() {
    return {
      labels: [
        'Campeões',
        'Itens',
      ],
      icons: [
        'assets/icons/search_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg',
        'assets/icons/menu_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg',
      ],

      iconSize: 28 as number,

      header_gradient: '{top: \'#0d111a\', bottom: \'transparent\'}' as string,
      tab_color: '#e0a750' as string,
      icon_color: '#e0a750' as string,
      focusedtab_bgcolor: '#caaa7925' as string,
      focusedicon_bgcolor: '#caaa7925' as string,

      header_bgcolor: '#1821309a' as string,
      random_blue: '#6f7f9b' as string,

      focusedIndex: 0 as number,
      get totalItems() {
        return this.labels.length + this.icons.length
      }
    }
  },
  hooks: {
    focus() {
      if (this.section = 'navigation') {
        return this.select('navigationTab', this.navIndex)
      }
      return this.select('actionBtn', this.actionIndex)
    },
  },
  input: {
    up(event) {
      
    },
    down(event) {

    },
    right() {
      this.focusedIndex = Math.min(this.totalItems - 1, this.focusedIndex + 1)
    },
    left() {
      this.focusedIndex = Math.max(0, this.focusedIndex - 1)
    },
    enter(event) {

    },
  }
})