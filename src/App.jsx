import React, { useState } from 'react'


const App = () => {
  
   const [bar, setbar] = useState(false) 
    const [About, ] = useState(false)
    let screens = [
        "https://m.media-amazon.com/images/I/81+Csy-WQwL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/718uV2Y9xhL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/813nQ1zI9DL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71eEO0CitrL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81-8QlwZ21L._AC_SY200_.jpg"
     ]


    let cells = [
        <div className='h-full w-[500px] bg-transparent flex items-center justify-center '>
            <img className='h-[82%] w-[70%] flex items-center justify-center' src="https://m.media-amazon.com/images/I/31KxpX7Xk7L._SR480,440_.jpg" alt="" />
        </div>,
        <div className='h-full w-[500px] bg-transparent flex items-center justify-center'><img  className='h-[82%] w-[70%] ' src="https://m.media-amazon.com/images/I/41GPUccfZ+L._SR480,440_.jpg" alt="" /></div>,
        <div className='h-full w-[500px] bg-transparent flex items-center justify-center'><img className='h-[82%] w-[70%] '  src="https://m.media-amazon.com/images/I/41X9qNxoJKL._SR480,440_.jpg" alt="" /></div>,
        <div className='h-full w-[500px] bg-transparent flex items-center justify-center'><img  className='h-[82%] w-[70%] ' src="https://m.media-amazon.com/images/I/41BghjRj+oL._SR480,440_.jpg" alt="" /></div>
    ]
    let bars = ["Max-Player","sell","Beast-seller","Today's Deal","Mobiles" , "New Releses","Electronics","Prime", "Custerm-Service","Fashion","Home & Kitchen" ];
    let links = [  "https://images-eu.ssl-images-amazon.com/images/G/31/AmazonBusiness/img25/jupiter/phase1/gw/Electronics_5_186_116_2008._SY116_CB800960868_.jpg",

           "https://images-eu.ssl-images-amazon.com/images/G/31/AmazonBusiness/img25/jupiter/phase1/gw/HomeKitchen_6_186_116_2008._SY116_CB800960868_.jpg",

            "https://images-eu.ssl-images-amazon.com/images/G/31/AmazonBusiness/img25/jupiter/phase1/gw/HomeKitchen_16_186_116_2008._SY116_CB800960868_.jpg",

            "https://images-eu.ssl-images-amazon.com/images/G/31/AmazonBusiness/img25/jupiter/phase1/gw/Ablogo_186_116_1609._SY116_CB800952201_.jpg"]

    let link1 =[
                 "https://images-eu.ssl-images-amazon.com/images/G/31/img21/OHL/Jup25/Central/Kitchen_186_X_116._SY116_CB800449311_.jpg",

            "https://images-eu.ssl-images-amazon.com/images/G/31/img21/OHL/Jup25/Central/Home_186_X_116._SY116_CB800449311_.jpg",

            "https://images-eu.ssl-images-amazon.com/images/G/31/img21/OHL/Jup25/Central/Furniture_186_X_116._SY116_CB800449311_.jpg",

            "https://images-eu.ssl-images-amazon.com/images/G/31/img21/OHL/Jup25/Central/HI_186_X_116._SY116_CB800449311_.jpg" ]

    let cards = [
      
       
        {
            id:"Get wholesale pricing + 10% Welcome cashbacks",
            bt:"see all Offers"
        }
        , 
        
           

        {
            imgss:"https://images-eu.ssl-images-amazon.com/images/G/31/img22/CEPC/Jupiter/header/3._SY304_CB800961223_.jpg",
            id:"Up to 70% off | Truly wireless earbuds , headphones & more",


        },
        {
            id:"Up to 80% off | Electronics & Accessories",
            imgss:"https://images-eu.ssl-images-amazon.com/images/G/31/img21/CEPC/Jup25/MainEvent/PC_CC_Asin_379x304_CEPC._SY304_CB800846422_.jpg"
        },
        {
            id:"Up to 80% off | Home, kitchen & more"            

        }
    ]
  
  
  return (
    <div className={`${About? " hidden " : "h-full w-full relative"}`}>
    <div className={` transition duration-[2s] ${bar ? "h-[1000px] w-3/12 bg-slate-100  absolute z-20 " : "hidden"}`}>
    <span onClick={()=>{setbar(false)}} className={`${bar&&"absolute left-96 top-1 cursor-default border border-white"}`}>  &#10006;</span>
    <div className='h-16 w-full bg-slate-900 text-white flex items-center justify-center text-2xl font-bold '>Hello, Sign in</div>
    <div className='h-56  border-b border-black flex flex-col items-start gap-7 pl-[10%] pt-3  '>
        <h1 className='font-bold text-xl'>Trending</h1>
        <span className='font-semibold text-slate-800'>Bestseller</span>
        <span className='font-semibold text-slate-800'>New Releses</span>
        <span className='font-semibold text-slate-800'>Movers and Shakers</span>
        
    </div>
     <div className='h-96  border-b border-black flex flex-col items-start gap-7 pl-[10%] pt-3  '>
        <h1 className='font-bold text-xl'>Digital Content and Devices</h1>
        <span className='font-semibold text-slate-800'>Echo and Alexa</span>
        <span className='font-semibold text-slate-800'>Fire TV</span>
        <span className='font-semibold text-slate-800'>Kindle Ereaders and Ebooks</span>
        <span className='font-semibold text-slate-800'>Audiable and Ebooks</span>
        <span className='font-semibold text-slate-800'>Amazon Prime Video</span>
        <span className='font-semibold text-slate-800'>Amazon Prime Music</span>
        
    </div>
     <div className='h-56  border-b border-black flex flex-col items-start gap-7 pl-[10%] pt-3  '>
        <h1 className='font-bold text-xl'>Shop By Category</h1>
        <span className='font-semibold text-slate-800'>Tv Mobiles and Electronics</span>
        <span className='font-semibold text-slate-800'>womens Fahions</span>
        <span className='font-semibold text-slate-800'>
            <select className='bg-transparent' name="" id="">

                <option  value="sell All">See All</option>
            </select>
        </span>
        
    </div>
    </div>
     <div className='  flex justify-between gap-6 p-4 items-center h-20 w-full bg-slate-900 text-white'>
        <div className={`${bar?"hidden": "h-14  bg-slate-900 w-32 overflow-hidden"}`}><img className='h-14 w-28 object-cover absolute' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLxpqqVKlCrgb7TVB6hJB_MDIpDdqIC7I58g&s" alt="Amazon" />
        <span className='absolute  top-[21.5px] left-[100px] text-white text-[17px] font-semibold'>.in</span></div>
        <div className='h-14 w-[270px] bg-slate-900 flex text-slate-200 '>
           <span className='h-full'>&#128205;</span>
            <div className='flex  flex-col'>
                <span className='h-7 text-[14px] '>Deliverring to Bengaluru 562130 </span>
                <span className='h-7 text-[14px] font-bold'>Update Location</span>
            </div>
        </div>
        <div className={`${bar? "flex h-10" : "rounded-ms  overflow-hidden h-10 flex-1 flex  justify-center items-center"}`}>
            <select className=' h-full w-14 bg-slate-200 text-slate-900  ' name="Search">
                <option className='h-full w-14 text-sm flex justify-center items-center '>All</option>
            </select>
            <input className='h-full w-full p-5 text-slate-900 ' type="search" placeholder='Search Amazon.in' />
            <span className='h-full w-[50px]  overflow-hidden p-1 bg-white  '>&#128269;</span>
                  
        </div>
       
           <div className='h-10 flex overflow-hidden items-center gap-1'>
           
            <img className='h-4 w-6' src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png" alt="" />
             <span>En</span>
             <select name="country" className='h-6 bg-transparent' >
               
                <option className='h-6' value="India">
                   
                </option>
            </select>
           </div>
           <div className='h-[6vh] flex flex-col gap-0'>
            <span className='text-[14px]'>Hello, sign-in</span>
            <div className='h-full'>
                <span className='text-[15px] font-semibold mt-0'>
                    Accound & List 
                </span>
                <select  className='bg-transparent' name="" id="">
                    <option value=""></option>
                </select>
            </div>
          
           </div>
           <div className='h-full' >
            <span>Returns</span>
            <br />
            <span className='font-semibold'>& Orders</span>
           </div>

        

    </div>
    <div className='h-10 text-white w-full bg-slate-800 flex pl-2 pr-4 justify-center gap-2 items-center '>
        <button onClick={()=>{setbar(!bar)}} className='bg-transparent h-9  flex items-center gap-2 justify-between text-white pr-1 text-lg hover:border-2 hover:border-white '>
            <span className='pl-2'>&#9776;</span>
          All</button>
         
         <div className='hover:border-2 hover:border-white'>  <span className='text-lg  '>Fresh</span>
            <select className=' bg-transparent' name="" id="freash">
            
            <option value=""></option>
          </select></div>
          {
            bars.map((e,t)=>{

                return <div className='flex gap-2 flex-grow' key={t}>
                    <button className='hover:border-2 hover:border-white p-1'>{e}</button>
                </div>
            })
          }
          

    </div>
    <div className='relative h-screen w-full'><img  className=' absolute z-0 h-full w-full' src="https://images-eu.ssl-images-amazon.com/images/G/31/LEO/Jupiterphase1/RewardsPC_2X_-_3000x1200._CB799265737_.jpg" alt="" />
    {
        cards.map((r,h)=>{
            return <div className=' absolute bg-transparent h-full w-full' key={h}>
                
                <div className='h-1/2 w-full absolute p-4 top-1/2 bg-red-900 flex gap-6 '>

                <div className='h-full w-1/4 bg-slate-200 p-3 items-center justify-center flex flex-wrap  '>
                    <p className='font-bold'>{ cards[1].id}</p>
                    <br />
                    {
                        links.map((g,v)=>{
                            return <img className='w-[155px] m-[2.5px] ' key={v} src={g} alt="" />

                        })
                    }
                    {

                    }
                </div>
                <div className='w-1/4  h-full p-2 bg-slate-300 flex flex-col items-center justify-center gap-2 '>
                   <p className='font-bold'>{cards[0].id}</p>
                   <img className='h-[290px]'  src={cards[1].imgss}  alt="" />
                </div>
                <div className='h-full w-1/4 bg-slate-300 p-3 flex flex-col items-center justify-center'>
                    <p className='font-bold'>{cards[2].id}</p>
                    <br />
                    <img className='h-[290px]' src={cards[2].imgss} alt="" />
                </div>
                <div className='h-full w-1/4 bg-slate-200 p-3 items-center justify-center flex flex-wrap '>
                <p className='font-bold'>{cards[3].id}</p>
                {link1.map((g,k)=>{
                    return <img className='w-[155px] m-[2.5px]' key={k} src={g} alt="" />
                })}
                </div>
                </div>
                
            </div>

        })
    }

    </div>
    <div className='bg-slate-900 h-screen w-full pt-9 border border-green-300'>
        <div className='h-[60%] w-full bg-transparent p-3 flex flex-col gap-1'>
            <h1 className=' ml-5 text-2xl font-bold text-white'>Top deals with exchange | Up to ₹74,000 off</h1>
       <div className='flex bg-transparent h-[90%] '> {cells}</div>

        </div>
        <div className='h-[300px] bg-transparent flex p-1 gap-1  justify-center items-center'>
            {screens.map((a ,b )=>{
                return <div key={b} className='h-52 w-80  flex justify-center items-center'>
                    <img className='h-full w-full ' src={a} alt="" />

                </div>
            })}
        </div>
        
    </div>
    <footer className='bg-slate-900 h-screen'>
        <div className='bg-slate-600 h-7   text-white text-l  flex justify-center items-center' >Back to Top</div>
        <div className='bg-slate-700 flex justify-center items-center'>
            <div className=' h-[400px] w-56 bg-transparent  text-white flex items-start mt-11  justify-center  gap-44'>
              <div><h1 className='font-bold h-full w-28'>Get to know about <br /> Us</h1>
              <p>About amezon</p>
               <p>Careers</p>
                <p>Press Releses</p>
                 <p> Amezon science</p></div>
                 <div><h1 className='font-bold  h-full w-28'>Connect with <br /> Us</h1>
              <p>Facebook</p>
               <p>Instagram</p>
                <p>Twitter</p>
                 </div>
                 <div><h1 className='font-bold h-full w-28'>Make money with Us</h1>
              <p>Sell on Amezon</p>
               <p>Suplly to Amazon</p>
                <p> Become an affiliator</p>
                 <p>Amazon pay Merchands</p>
                 <p>Amazon app download</p>
                 </div>
                 <div><h1 className='font-bold h-full w-28'>Let us help you</h1>
              <p>Your account</p>
               <p>Return Center</p>
                <p>100% Purchage return</p>
                 <p> Advertise Your Products</p>
                 <p>Amazon Pay on Merchants</p>
                 </div>
            </div>
            
            
        </div>
        <div className='bg-slate-900 w-full h-[100px] flex items-center justify-center gap-6'>
            <div className='h-10 w-24 bg-slate-700 overflow-hidden  '>
                <img className='h-full w-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLxpqqVKlCrgb7TVB6hJB_MDIpDdqIC7I58g&s" alt="" />
            </div>
            <div className='h-8 w-28 gap-2 bg-transparent border-2 border-slate-600 flex items-center justify-center p-1'>
                <span className='h-full'>&#x1F310;</span>
                <span className='text-white'>English</span>
                <select className='bg-transparent text-white' value=""></select>
                <hr />
            </div>
            <div className='h-8 w-24 bg-transparent border-2 border-slate-700 flex justify-center items-center '>
                <span className='h-1/2 w-10 overflow-hidden'><img className='h-full object-cover' src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/500px-Flag_of_India.svg.png" alt="" /></span>
                <span className='text-white'>India</span>

                
            </div>

           
         
        </div >
        <div className='flex flex-col items-center justify-center gap-2'><span className='text-white flex justify-center text-center gap-5'> 
            <span>Conditions of Use & Sale</span>  
             <span>Privacy Notice</span>
              <span>Interest-Based Ads</span> <br />
        </span>
         <span className='text-white'> © 1996-2025, Amazon.com, Inc. or its affiliates</span>
         </div>

         
         
    </footer>
   </div>
  )
}

export default App