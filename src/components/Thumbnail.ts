import Blits from "@lightningjs/blits";

export default Blits.Component('Thumbnail', {
    template: `
    <Element w="266" h="150" color="rgb(159, 135, 182)">
      <Element
        w="266"
        h="150"
        src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_0.jpg"
        @loaded="$revealPage"
      />
    </Element>
  `,
  methods: {
    revealPage(dimensions: any){
        this.$log.info('Image dimensions', dimensions.w, dimensions.h)
    }
  }
})