import Blits from "@lightningjs/blits";
import Icon from "./Icon";

export default Blits.Component('Topbar', {
  components: {
    Icon
  },
  template: `
    <Element x="0" y="0" w="1920" h="100" :color="$bgcolor">
      <!-- <Text content="home" font="materialdesignoutlined" placement="middle" x="800" size="24" :color="$txtcolor" /> -->
    
      <Element y="0" placement="center">
        <Element x="0" y="0" h="100" w="150" :for="(label, index) in $labels" x="$index * 155">
          <Text
            ref="label_$index"
            content="$label"
            font="raleway"
            size="24"
            :color="$$hasFocus ? $focusedLabel : $unfocusedLabel"
            placement="{x:'center', y:'middle'}"
          />
        </Element>
      </Element>
    
      <Element h="100" w="150" x="1770">
        <Element :for="(icon, index) in $icons" x="$index * 48" placement="middle">
          <Icon label="$icon" size="$iconSize" placement="middle" :iconColor="$$hasFocus ? $focusedIcon : $unfocusedIcon"
        /></Element>
      </Element>
    </Element>
  `,
  state() {
    return {
      labels: [
        'Campeoes',
        'Itens',
        'Teste'
      ],
      icons: [
        'assets/icons/search_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg',
        'assets/icons/menu_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg',
      ],

      iconSize: 28 as number,

      bgcolor: '#1821309a' as string,
      focusedLabel: '#e0a750' as string,
      unfocusedLabel: '#9e7537' as string,
      focusedIcon: '#e0a750' as string,
      unfocusedIcon: '#9e7537' as string,

      selectedIndex: 0 as number,

    }
  },
  hooks: {
  },
  input: {
  }
})