import {arrayFotos} from './src/functions/arrayFotos.js';
const datosComunes = {
  frase:'',
  imagenes:arrayFotos(10),
  fechaDia:'',
  fechaMes:'',
  fechaYear:'',
  religiosa:{
    hora:'',
    minutos:'',
    lugar:'     ',
    direccion:'',
    direccionCol:'',
    direccionCd:'',
    ubicacion:'',

  },
  recepcion:{
    hora:'',
    minutos:'',
    lugar:'',
    direccion:'',
    direccionCol:'',
    direccionCd:'',
    ubicacion:'',
  },
  detalles: [
    {
      titulo: 'Lluvia de Sobres',
      contenido: [
        { tipo: 'texto', texto: 'Tu presencia es el mejor regalo, pero si deseas tener un detalle conmigo, agradeceré sea en efectivo, gracias.' }
        
      ]
    },
    {
      titulo: 'Mesa de Regalos',
      contenido: [
        { tipo: 'link', url:'', texto: '' }
        
      ]
    },
    {
      titulo: 'Código de Vestimenta',
      contenido: [
        { tipo: 'texto', texto: 'FORMAL ' },
        {tipo:'texto', texto:'El color rojo se reserva para la quinceañera.'},
        
        
      ]
    },
    
  ],
  timeLine:{
    settings:{
      bgColor:'#fff',
      color:'#000',
      lineColor:'#000',
    },
    protocol:[
      {
        id:1,
        time:'', 
        name:'',
        icon:'',
      },

      {
        id:2,
        time:'',
        name:'',
        icon:'',
      },
      {
        id:3,
        time:'',
        name:'',
        icon:''
      },
      {
        id:4,
        time:'',
        name:'',
        icon:''
      },
      
      {
        id:5,
        time:'',
        name:"",
        icon:'',
      },
    ]
  },
  hoteles:[ //PENDIENTE
    {
      nombre:'',
      direccion:'',
      direccion_colonia:'',
      telefono:'',
      tiempo:'',
      precio:'',
      rating:'',
      ubicacion:''
    },
  ]

}

const tipoevento={
  
  boda:{
    type:'boda',
    nombreNovia:'',
    nombreNovio:'',
    padresNovia:{
      papa:'',
      mama:''
    },
    padresNovio:{
      papa:'',
      mama:'',
    },
    padrinos:{
      padrino:'',
      madrina:'',
    },
    confirmacion: [
      {
        id: 'novio',
        label: 'Confirmar con el Novio',
        telefono: '',
        icono:'novio'
      },
      {
        id: 'novia',
        label: 'Confirmar con la Novia',
        telefono: '',
        icono:'novia'
      }
    ]
  },
  
  bautizo:{
    type:'bautizo',
    nombre:'',
    padres:{
      papa:'',
      mama:''
    },
    padrinos:{
      padrino:'',
      madrina:''
    },
    confirmacion: [
      {
        id: 'general',
        label: 'Confirmar asistencia',
        telefono: '',
        icono:''
      }
    ]
  },
  
  xv:{
    type:'xv',
    nombre:'',
    padres:{
      papa:'',
      mama:''
    },
    padrinos:{
      padrino:'',
      madrina:''
    },
    confirmacion: [
      {
        id: 'general1',
        label: '',
        telefono: '',
        icono:''
      },
      {
        id: 'general2',
        label: '',
        telefono: '',
        icono:''
      },
    ]
  }
}

const getData = (type)=>{
  return {...datosComunes, ...tipoevento[type]}
}

export default getData

