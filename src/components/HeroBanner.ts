import Blits from "@lightningjs/blits";

export default Blits.Component('CharProfile', {
    template: `
    <Element x="0" y="250" w="1920" h="250">
      <Element x="20" y="0">
        <Text y="14" content="$nickname" font="raleway-medium" size="28" color="$nickname_color" />
      </Element>
      <Element x="20" y="58">
        <Text content="$name" font="raleway" size="72" color="$name_color" />
      </Element>
      <Element x="20" y="128">
        <Text maxwidth="700" content="$description" font="raleway-light" size="16" color="$description_color" />
      </Element>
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