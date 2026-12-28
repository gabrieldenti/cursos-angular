import { animate, state, style, transition, trigger } from '@angular/animations';

export const triggerDestaque = trigger('destaque', [
    state('inicial', style({ //state define o estado e style(estilo) a estilização desse estado
      border: '2px solid #B2B6FF'
      
    })),
    state('final', style({
      border: '2px solid #B2B6FF',
      filter:'brightness(92%)',
    })),
    transition('inicial => final', [ //-> transition define a transição entre os estados
      style({ // style define a estilização do elemento durante a transição
        transform: 'scale(1.02)', // -> transform define a transformação do elemento.
      }),
      animate('200ms ease-out') //-> animate define a duração da animação
    ])
]) // propriedade de animação para o componente

export const triggerEstado = trigger('estado', [
    transition('void => *', [
        style({
            opacity: 0,
        }),
        animate(300, style({
            opacity: 1,
        }))
    ]),
    transition('* => void', [ // * -> estado coringa; //void é usado para definir o estado inicial do elemento, antes de ser renderizado na tela.
        animate(300, style({ 
            opacity: 0,
        }))
    ]),
])

export const triggerBotao = trigger('botao', [
  transition('* => checked', [
    animate('200ms ease-in', style({
      transform: 'scale(0.4)' 
    }))
  ]),
  
]);

export const filterTrigger = trigger('filterAnimation', [
  transition(':enter', [
    style({ opacity : 0,
      width: 0,
    }),
    animate('400ms ease-out', style({
      opacity: 1,
      width: '*'
    })),
    transition(':leave' , [
      animate('400ms ease-out', style({
        opacity: 0,
        width: 0
      }))
    ])
  ])
])