import Blits from "@lightningjs/blits";

export default Blits.Component('Icon', {
    template: `
    <Element src="$label" w="$size" h="$size" :color="$iconColor" />
  `,
  props: [
    'label',
    'size',
    'iconColor'
  ],
})