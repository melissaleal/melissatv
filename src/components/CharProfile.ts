import Blits from "@lightningjs/blits";

export default Blits.Component('CharProfile', {
    template: `
    <Element x="0" y="300" w="1920" h="300" overflow="false">
      <Text x="20" y="20" content="$nickname" font="raleway" size="24" color="$nickname_color" />
      <Text x="20" y="50" content="$name" font="raleway" size="72" color="$name_color" />
      <Text
        x="20"
        y="130"
        maxwidth="700"
        content="$description"
        font="raleway"
        size="16"
        color="$description_color"
        overflow="false"
      />
    </Element>
  `,
    props: [
        'name',
        'description',
        'nickname'
    ],
    state() {
        return {
            name_color: '#eeeeee' as string,
            description_color: '#c0c0c0' as string,
            nickname_color: '#e0a750' as string,
        }
    }
})