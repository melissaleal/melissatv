import Blits from "@lightningjs/blits";

export default Blits.Component('Thumbnail', {
  template: `
    <Element y="550" w="266" h="150">
      <Element w="266" h="150" src="$url" @loaded="$revealPage" />
    </Element>
  `,
  props: [
    'url'
  ],
  methods: {
    revealPage(dimensions: any) {
      this.$log.info('Image dimensions', dimensions.w, dimensions.h)
    }
  }
})