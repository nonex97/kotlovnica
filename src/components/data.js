import React, { useState }  from 'react';
import firebase from 'firebase/app'
import "firebase/database";
import {
  FirebaseDatabaseProvider,
  FirebaseDatabaseNode,
  FirebaseDatabaseMutation
} from "@react-firebase/database";
import { config } from "../config/config";
import './data.css'



function Data() {
    //SETUP ALL STATES
    const [tempPec,setTempPec] = useState([])
    const [tempSolar,setTempSolar] = useState([])
    const [tempBojlerGore,setTempBojlerGore] = useState([])
    const [tempBojlerSredina,setTempBojlerSredina] = useState([])
    const [tempBojlerDolje,setTempBojlerDolje] = useState([])

    const [tempPecNow, setTempPecNow] = useState('—')
    const [tempSolarNow, setTempSolarNow] = useState('—')
    const [tempBojlerGoreNow, setTempBojlerGoreNow] = useState('—')
    const [tempBojlerSredinaNow, setTempBojlerSredinaNow] = useState('—')
    const [tempBojlerDoljeNow, setTempBojlerDoljeNow] = useState('—')

    const [pumpPecReal, setPumpPecReal] = useState(0)
    const [pumpSolarReal, setPumpSolarReal] = useState(0)

    const [pumpSolarManual, setPumpSolarManual] = useState(0)
    const [pumpPecManual, setPumpPecManual] = useState(0)

    const [manualState, setManualState] = useState(0)
    const [manualPecState, setManualPecState] = useState(0)
    const [manualSolarState, setManualSolarState] = useState(0)
    const [realManualState, setRealManualState] = useState(0)
    const [realManualPecState, setRealManualPecState] = useState(0)
    const [realManualSolarState, setRealManualSolarState] = useState(0)

    const [lastTimeReported, setLastTimeReported] = useState(0)
    const [lastDateReported, setLastDateReported] = useState(0)

    const [startupNum, setStartupNum] = useState(0)


    function generateDataPoints() {
      let dps = []
      let temps ={tempPec}.tempPec
      if(temps){
        Object.keys(temps).map((temp) => {
          let xnum = temps[temp].time
          let ynum = temps[temp].value
          dps.push({x:xnum,y:ynum})
        })
      } else {
        return null
      }
        
      return dps;
    }

    const options = {
			theme: "dark2", // "light1", "dark1", "dark2"
			animationEnabled: true,
			zoomEnabled: true,
			title: {
				text: "Temperatura peći"
			},
			axisY: {
				includeZero: false
			},
			data: [{
        type: "spline",
				dataPoints: generateDataPoints()
			}]
		}
    

    
 
    
    function solarnoOn() {  
        document.getElementById("Line_1").style.strokeDasharray = "50";
        document.getElementById("Line_2").style.strokeDasharray = "50";
        // MJENJANJE BOJE KRUGA
        document.getElementById("solkrug").setAttribute("stroke", "#B8AD1D");
        // UKLJUČIVANJE BLURA
        document.getElementById("blurFilterSol").setAttribute("width","200");
        // PROMJENA BOJE LINIJA
        document.getElementById("Line_1").setAttribute("stroke","#b8ad1d");
        document.getElementById("Line_2").setAttribute("stroke","#b8ad1d");
    }

    function solarnoOff() {
        document.getElementById("Line_1").style.strokeDasharray = "0";
        document.getElementById("Line_2").style.strokeDasharray = "0";
        // MJENJANJE BOJE KRUGA
        document.getElementById("solkrug").setAttribute("stroke", "#737373");
        // ISKLJUČIVANJE BLURA
        document.getElementById("blurFilterSol").setAttribute("width","0");
        // PROMJENA BOJE LINIJA
        document.getElementById("Line_1").setAttribute("stroke","#737373");
        document.getElementById("Line_2").setAttribute("stroke","#737373");
    }

    function pecOn() {  
      document.getElementById("Line_3").style.strokeDasharray = "50";
      document.getElementById("Line_4").style.strokeDasharray = "50";
      // MJENJANJE BOJE KRUGA
      document.getElementById("peckrug").setAttribute("stroke", "#B81D1D");
      // UKLJUČIVANJE BLURA
      document.getElementById("blurFilterPec").setAttribute("width","200");
      // PROMJENA BOJE LINIJA
      document.getElementById("Line_3").setAttribute("stroke","#B81D1D");
      document.getElementById("Line_4").setAttribute("stroke","#B81D1D");
    }

    function pecOff() {
      // ISKLJUČIVANJE ANIMACIJE
      document.getElementById("Line_3").style.strokeDasharray = "0";
      document.getElementById("Line_4").style.strokeDasharray = "0";
      // MJENJANJE BOJE KRUGA
      document.getElementById("peckrug").setAttribute("stroke", "#737373");
      // ISKLJUČIVANJE BLURA
      document.getElementById("blurFilterPec").setAttribute("width","0");
      // PROMJENA BOJE LINIJA
      document.getElementById("Line_3").setAttribute("stroke","#737373");
      document.getElementById("Line_4").setAttribute("stroke","#737373");
    }

    function changeUpperColor(data) {
      if(data < 38) {
        document.getElementById("stop1").setAttribute("stop-color", "blue");
      } else {
        document.getElementById("stop1").setAttribute("stop-color", "red");
      }
     }

     function changeLowerColor(data) {
      if(data < 38) {
        document.getElementById("stop2").setAttribute("stop-color", "blue");
      } else {
        document.getElementById("stop2").setAttribute("stop-color", "red");
      }
     }    

      function manualControlOn() {
        document.getElementById("manualButton").setAttribute('transform','translate(176,10)')
        document.getElementById("manualButton").setAttribute('fill', '#B81C1C')
        document.getElementById("solarButton").setAttribute('visibility','visible')
        document.getElementById("solarRect").setAttribute('visibility','visible')
        document.getElementById("pecButton").setAttribute('visibility','visible')
        document.getElementById("pecRect").setAttribute('visibility','visible')      
      }

      function manualControlOff() {
        document.getElementById("manualButton").setAttribute('transform','translate(132,10)')
        document.getElementById("manualButton").setAttribute('fill', '#FFFFFF')
        document.getElementById("solarButton").setAttribute('visibility','hidden')
        document.getElementById("solarRect").setAttribute('visibility','hidden')
        document.getElementById("pecButton").setAttribute('visibility','hidden')
        document.getElementById("pecRect").setAttribute('visibility','hidden')
      }

      function manualPecOn() {
        document.getElementById("pecButton").setAttribute('transform','translate(268,232)')
        document.getElementById("pecButton").setAttribute('fill', '#B81C1C')
      }

      function manualPecOff() {
        document.getElementById("pecButton").setAttribute('transform','translate(224,232)')
        document.getElementById("pecButton").setAttribute('fill', '#FFFFFF')
      }

      function manualSolarOn() {
        document.getElementById("solarButton").setAttribute('transform','translate(85,232)')
        document.getElementById("solarButton").setAttribute('fill', '#B6AB1D') 
      }

      function manualSolarOff() {
        document.getElementById("solarButton").setAttribute('transform','translate(41,232)')
        document.getElementById("solarButton").setAttribute('fill', '#FFFFFF')
      }

      function manualControlCheck() {
        let state = {manualState}.manualState
        let realstate = {realManualState}.realManualState
        let dbref = firebase.database().ref('manual/')

        

        if(state === 0 && realstate === 0) {
          setManualState(1)
          dbref.set(1)
        } else if (state === 1 && realstate === 1){
          setManualState(0)
          dbref.set(0)
        }
      }

      function manualPecControlCheck() {
        let state = {manualState}.manualState
        let realstate = {realManualState}.realManualState
        let realPecState = {manualPecState}.manualPecState
        let dbref = firebase.database().ref('pumpPecManual/')        
        
        if(state === 1 && realstate === 1 && realPecState === 0) {
          setManualPecState(1)
          dbref.set(1)
        } else if (state === 1 && realstate === 1 && realPecState === 1){
          setManualPecState(0)
          dbref.set(0)
        }
      }

      function manualSolarControlCheck() {
        let state = {manualState}.manualState
        let realstate = {realManualState}.realManualState
        let realSolarState = {manualSolarState}.manualSolarState
        let dbref = firebase.database().ref('pumpSolarManual/')        
        
        if(state === 1 && realstate === 1 && realSolarState === 0) {
          setManualSolarState(1)
          dbref.set(1)
        } else if (state === 1 && realstate === 1 && realSolarState === 1){
          setManualSolarState(0)
          dbref.set(0)
        }
      }



    return (       
        <div>

        <FirebaseDatabaseProvider firebase={firebase} {...config}>

          <FirebaseDatabaseNode
            path="tempPec/"
            orderByValue={"created_on"}
          >
            {d => {
              let array = d.value
              setTempPec(array)
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
            path="tempSolar/"
            orderByValue={"created_on"}
          >
            {d => {
              let array = d.value
              setTempSolar(array)
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
            path="tempBojlerGore/"
            orderByValue={"created_on"}
          >
            {d => {
              let array = d.value
              setTempBojlerGore(array)
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
            path="tempBojlerSredina/"
            orderByValue={"created_on"}
          >
            {d => {
              let array = d.value
              setTempBojlerSredina(array)
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
            path="tempBojlerDolje/"
            orderByValue={"created_on"}
          >
            {d => {
              let array = d.value
              setTempBojlerDolje(array)
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="tempPecNow/"
          >
            {d => {
              let data = d.value
              if(data) {
                setTempPecNow(data)
              } else {
                setTempPecNow("—")
              }              
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="tempSolarNow/"
          >
            {d => {
              let data = d.value
              if(data) {
                setTempSolarNow(data)
              } else {
                setTempSolarNow('—') 
              }              
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="tempBojlerGoreNow/"
          >
            {d => {
              let data = d.value
              if(data) {
                setTempBojlerGoreNow(data)
              } else {
                setTempBojlerGoreNow('—')
              } 
              if(data > 0) {
                changeUpperColor(data) 
              }            
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="tempBojlerSredinaNow/"
          >
            {d => {
              let data = d.value
              if(data) {
                setTempBojlerSredinaNow(data)
              } else {
                setTempBojlerSredinaNow('—')
              }              
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="tempBojlerDoljeNow/"
          >
            {d => {
              let data = d.value
              if(data) {
                setTempBojlerDoljeNow(data)
              } else {
                setTempBojlerDoljeNow('—')
              }
              if(data > 0) {
                changeLowerColor(data) 
              }               
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="pumpPecReal/"
          >
            {d => {
              let data = d.value
              setPumpPecReal(data)
              if(data === 1) {
                pecOn()
              } else if(data === 0) {
                pecOff()
              }
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="pumpSolarReal/"
          >
            {d => {
              let data = d.value
              setPumpSolarReal(data)
              if(data === 1) {
                solarnoOff()
              } else if(data === 0) {
                solarnoOff()
              }
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="manualReal/"
          >
            {d => {
              let data = d.value
              if(data === 1) {
                manualControlOn()
                setRealManualState(1)
              } else if(data === 0) {
                manualControlOff()
                setRealManualState(0)
              }         
              return null
            }}
          </FirebaseDatabaseNode>
          
          <FirebaseDatabaseNode
           path="pumpPecReal/"
          >
            {d => {
              let data = d.value
              if(data === 1) {
                manualPecOn()
                setRealManualPecState(1)
              } else if(data === 0) {
                manualPecOff()
                setRealManualPecState(0)
              }         
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="pumpSolarReal/"
          >
            {d => {
              let data = d.value
              if(data === 1) {
                manualSolarOff()
                setRealManualSolarState(0)
              } else if(data === 0) {
                manualSolarOff()
                setRealManualSolarState(0)
              }         
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="lastTime/"
          >
            {d => {
              let data = d.value
              if(data) {
                console.log(data)
                var date = new Date(data);
          var day = date.getDate();
          var month = date.getMonth() + 1;
          var hour = date.getHours();
          var minute = date.getMinutes();
          var second = date.getSeconds();
          if(day.toString().length == 1) {
            day = '0' + day;
          }
          if(month.toString().length == 1) {
           month = '0' + month;
          }
          if(hour.toString().length == 1) {
            hour = '0' + hour;
          }
          if(minute.toString().length == 1) {
            minute = '0' + minute;
          }
          if(second.toString().length == 1) {
            second = '0' + second;
          }
          var lasttime = day + '.' + month + ' | ' + hour + ':' + minute + ':' + second;
          setLastTimeReported(lasttime);
              } else {
                setLastTimeReported('—')
              }              
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="lastDate/"
          >
            {d => {
              let data = d.value
              if(data) {
                setLastDateReported(data)
              } else {
                setLastDateReported('—')
              }              
              return null
            }}
          </FirebaseDatabaseNode>

          <FirebaseDatabaseNode
           path="startupNum/"
          >
            {d => {
              let data = d.value
              if(data) {
                setStartupNum(data)
              } else {
                setStartupNum('—')
              }              
              return null
            }}
          </FirebaseDatabaseNode>

        </FirebaseDatabaseProvider>

      

      <p style={{ color: 'white' }}>LAST TIME ONLINE: {lastTimeReported}</p>
        <svg className="svg" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 360 640">
            <defs>
              <linearGradient id="linear-gradient" x1="0.5" x2="0.5" y2="1" gradientUnits="objectBoundingBox">
                <stop id="stop1" offset="0" stopColor="red"/>
                <stop id="stop2" offset="1" stopColor="blue"/>
              </linearGradient>
              <clipPath id="clip-Mobile-2_-_both_on_1">
                <rect width="360" height="640"/>
              </clipPath>
              <filter id="blurFilterSol" x="-20" y="-20" width="0" height="200">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
              </filter>
              <filter id="blurFilterPec" x="-20" y="-20" width="0" height="200">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
              </filter>
            </defs>
            <g id="Mobile-2_-_both_on_1" data-name="Mobile-2 - both on – 1" clipPath="url(#clip-Mobile-2_-_both_on_1)">
              <rect width="360" height="640" fill="#202124"/>
                            
              <line id="Line_1" data-name="Line 3" x2="100" transform="translate(72 143.5)" fill="none" stroke="#737373" strokeWidth="5"/>
              <line id="Line_2" data-name="Line 4" y2="200" transform="translate(169.5 145.8)" fill="rgba(0,0,0,0)" stroke="#737373" strokeWidth="5"/>
              <line id="Line_3" data-name="Line 15" x1="100" y1="1" transform="translate(190 143.5)" fill="none" stroke="#737373" strokeWidth="5"/>
              <line id="Line_4" data-name="Line 14" y2="200" transform="translate(192.5 145.8)" fill="rgba(0,0,0,0)" stroke="#737373" strokeWidth="5"/>
              <rect id="Rectangle_6" data-name="Rectangle 6" width="38" height="62" transform="translate(-1 81)" fill="#202124"/>
              <text id="Solar" transform="translate(89 80)" fill="#fff" fontSize="15" fontFamily="SegoeUI-Light, Segoe UI" fontWeight="300"><tspan x="-15.656" y="0">Solar</tspan></text>
              <text id="Peć" transform="translate(273 80)" fill="#fff" fontSize="15" fontFamily="SegoeUI-Light, Segoe UI" fontWeight="300"><tspan x="-10.774" y="0">Peć</tspan></text>
              <path id="Rectangle_1" data-name="Rectangle 1" d="M10,0H174a10,10,0,0,1,10,10V330a0,0,0,0,1,0,0H0a0,0,0,0,1,0,0V10A10,10,0,0,1,10,0Z" transform="translate(88 310)" fill="url(#linear-gradient)"/>
              <g  id="solblur" data-name="Ellipse 3" transform="translate(39 94)" fill="#202124" stroke="#b8ad1d" strokeWidth="10" filter="url(#blurFilterSol)" >
                <circle cx="50" cy="50" r="50" stroke="none"/>
                <circle cx="50" cy="50" r="55" fill="none"/>
              </g>
              <g id="solkrug" data-name="Ellipse 1" transform="translate(39 94)" fill="#202124" stroke="#737373" strokeWidth="2">
                <circle cx="50" cy="50" r="50" stroke="none"/>
                <circle cx="50" cy="50" r="51" fill="none"/>
              </g>
              <g id="pecblur" data-name="Ellipse 4" transform="translate(223 94)" fill="#202124" stroke="#b81d1d" strokeWidth="10" filter="url(#blurFilterPec)">
                <circle cx="50" cy="50" r="50" stroke="none"/>
                <circle cx="50" cy="50" r="55" fill="none"/>
              </g>
              <g id="peckrug" data-name="Ellipse 2" transform="translate(223 94)" fill="#202124" stroke="#737373" strokeWidth="2">
                <circle cx="50" cy="50" r="50" stroke="none"/>
                <circle cx="50" cy="50" r="51" fill="none"/>
              </g>
              <path id="Rectangle_3" data-name="Rectangle 3" d="M10,0H164a10,10,0,0,1,10,10V320a0,0,0,0,1,0,0H0a0,0,0,0,1,0,0V10A10,10,0,0,1,10,0Z" transform="translate(93 315)" fill="#202124"/>
              
              <text id="_20" data-name="20" transform="translate(71.5 156)" fill="#fff" fontSize="30" fontFamily="SegoeUI-Bold, Segoe UI" fontWeight="700"><tspan x="0" y="0">—</tspan></text>
              <text id="_20-2" data-name="20" transform="translate(255.5 156)" fill="#fff" fontSize="30" fontFamily="SegoeUI-Bold, Segoe UI" fontWeight="700"><tspan x="0" y="0">{tempPecNow}</tspan></text>
              
              <rect id="solarRect" data-name="Rectangle 8" width="100" height="20" rx="10" transform="translate(39 244)" fill="#737373" visibility="hidden"/>
              <path onClick={() => {manualSolarControlCheck()}} id="solarButton" data-name="Polygon 1" d="M26,0,52,44H0Z" transform="translate(41 232)" fill="#fff" visibility="hidden"/>
              <rect id="pecRect" data-name="Rectangle 9" width="100" height="20" rx="10" transform="translate(222 244)" fill="#737373" visibility="hidden"/>
              <path onClick={() => {manualPecControlCheck()}} id="pecButton" data-name="Polygon 2" d="M26,0,52,44H0Z" transform="translate(224 232)" fill="#fff" visibility="hidden"/>
              
              <rect id="Rectangle_10" data-name="Rectangle 10" width="100" height="20" rx="10" transform="translate(130 22)" fill="#737373" visibility="visible"/>
              <path onClick={() => {manualControlCheck()}} id="manualButton" data-name="Polygon 3" d="M26,0,52,44H0Z" transform="translate(132 10)" fill="#fff" visibility="visible"/>
              <text id="M" transform="translate(240 38)" fill="#fff" fontSize="15" fontFamily="SegoeUI-Light, Segoe UI" fontWeight="300"><tspan x="-6.248" y="0">M</tspan></text>
              <text id="A" transform="translate(120 38)" fill="#fff" fontSize="15" fontFamily="SegoeUI-Light, Segoe UI" fontWeight="300"><tspan x="-4.717" y="0">A</tspan></text>
              


              <text id="_60" data-name="60" transform="translate(163 372)" fill="#fff" fontSize="30" fontFamily="SegoeUI-Bold, Segoe UI" fontWeight="700"><tspan id="bg" x="0" y="0">{tempBojlerGoreNow}</tspan></text>
              <text id="_56" data-name="56" transform="translate(163 487)" fill="#fff" fontSize="30" fontFamily="SegoeUI-Bold, Segoe UI" fontWeight="700"><tspan id="bs" x="0" y="0">{tempBojlerSredinaNow}</tspan></text>
              <text id="_52" data-name="52" transform="translate(163 602)" fill="#fff" fontSize="30" fontFamily="SegoeUI-Bold, Segoe UI" fontWeight="700"><tspan id="bd" x="0" y="0">{tempBojlerDoljeNow}</tspan></text>
            </g>
        </svg>

        
        
      </div>
    ); 

    
       
  

}




export default Data;