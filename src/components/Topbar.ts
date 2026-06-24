import Blits from "@lightningjs/blits";

export default Blits.Component('Topbar', {
    template: `
    <Element x="0" y="0" w="1920" h="50" :color="$bgcolor"
      ><Text content="$title" font="raleway" placement="center" size="32" :color="$txtcolor" />
    </Element>
  `,
  state() {
    return {
        bgcolor: '#1821309a' as string,
        txtcolor: 'rgb(173, 19, 96)' as string
    }
  },
  props: [
    'title'
  ],
  computed: {
    bgColor(){
        return this.focused === true ? 'aqua' : '#ccc'
    }
  }
})