import './style.css'
import Eren from '../eren/main'


class Component extends Eren {
  ªattr1 = '1'
  ªattr2 = '2'
  ºobj1 = 1
  ºobj2 = 2

  constructor() {
    super()

    // react events
    Eren.react([
      {
        to: [this.ºobj1, this.ªattr1],
        do: () => console.log('React to ºobj1 & ªattr1')
      },
      {
        to: [this.ºobj2, this.ªattr2],
        do: () => console.log('React to ºobj2 & ªattr2')
      }
    ])

    // render component html
    Eren.render` 
      <div></div>
    `;
  }

  handleHelper1() { }

  handleHelper2() { }
}

Eren.add(Component)


document.querySelector('#app').innerHTML = /*html*/`
  <div>
    <x-component
      a=1
      b=2
      c=3
    >
      Hello asdsadas
    </x-component>
  </div>
`
