import './style.css'
import Eren from '../eren/main'


class Component extends Eren {
  constructor() {
    super()
  }
  
  static states = {
    attr1: '1',
    attr2: '2',
    obj1: 1,
    obj2: 2
  }

  static paths = [
    {
      to: ["obj1", "attr1"],
      do: () => {this.attr1 = 10; console.log(this.attr1)}
    },
    {
      to: ["obj2", "attr2"],
      do: () => console.log('React to ºobj2 & ªattr2')
    }
  ]

  // render component html
  // Eren.render` 
  //   <div></div>
  // `;

  // handleHelper1() { }

  // handleHelper2() { }
}

Eren.forge(Component)



document.querySelector('#app').innerHTML = /*html*/`
  <div>
    <x-component
      obj1=1
      attr1=2
      obj2=3
      attr2=4
    >
      Hello asdsadas
    </x-component>
  </div>
`
