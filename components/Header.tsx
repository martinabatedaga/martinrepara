"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Youtube } from "lucide-react";


const menuItems = [

  {
    name: "Inicio",
    href: "/",
  },

  {
    name: "Videos",
    href: "/videos",
  },

  {
    name: "Categorías",
    href: "/categorias",
  },

  {
    name: "Guías",
    href: "/guias",
  },

  {
    name: "Sobre Martín",
    href: "/sobre",
  },

  {
    name: "Contacto",
    href: "/contacto",
  },

];


export default function Header() {


  const [scrolled, setScrolled] = useState(false);

  const [open, setOpen] = useState(false);



  useEffect(() => {


    const handleScroll = () => {


      if (window.scrollY > 40) {

        setScrolled(true);

      } else {

        setScrolled(false);

      }


    };


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  }, []);



  return (

    <header

      className={`
      
      fixed

      top-0

      left-0

      w-full

      z-50

      transition-all

      duration-300


      ${
        scrolled

        ?

        "bg-background/95 backdrop-blur-lg shadow-xl"

        :

        "bg-transparent"

      }

      `}

    >


      <div

        className="
        container
        flex
        items-center
        justify-between
        h-20
        "

      >



        {/* LOGO */}


        <Link

          href="/"

          className="
          flex
          items-center
          gap-3
          "

        >


          <div

            className="
            w-12
            h-12
            rounded-xl
            bg-primary
            flex
            items-center
            justify-center
            font-black
            text-xl
            text-white
            "

          >

            MR


          </div>



          <div>


            <h1

              className="
              text-xl
              font-black
              text-white
              leading-none
              "

            >

              MARTÍN

              <span className="text-secondary">

                REPARA

              </span>


            </h1>


            <span

              className="
              text-xs
              text-gray-400
              "

            >

              Reparaciones sin secretos

            </span>


          </div>


        </Link>




        {/* MENU DESKTOP */}



        <nav

          className="
          hidden
          lg:flex
          items-center
          gap-8
          "

        >


          {

          menuItems.map((item)=>(


            <Link

              key={item.name}

              href={item.href}

              className="
              text-sm
              font-semibold
              text-gray-200
              hover:text-secondary
              transition
              "

            >

              {item.name}


            </Link>


          ))

          }



        </nav>




        {/* BOTON YOUTUBE */}



        <a

          href="https://youtube.com"

          target="_blank"

          className="
          hidden
          lg:flex
          items-center
          gap-2
          bg-danger
          hover:bg-red-700
          px-5
          py-3
          rounded-full
          font-bold
          text-white
          transition
          "

        >

          <Youtube size={20}/>

          Suscribirme


        </a>




        {/* MENU MOBILE */}



        <button

          onClick={()=>setOpen(!open)}

          className="
          lg:hidden
          text-white
          "

        >


          {

            open

            ?

            <X size={30}/>

            :

            <Menu size={30}/>

          }


        </button>


      </div>





      {/* MOBILE MENU */}



      {

      open &&

      (

        <div

          className="
          lg:hidden
          bg-background
          border-t
          border-white/10
          "

        >

          <nav

            className="
            flex
            flex-col
            gap-5
            p-6
            "

          >


          {

          menuItems.map((item)=>(


            <Link

              key={item.name}

              href={item.href}

              onClick={()=>setOpen(false)}

              className="
              text-white
              font-semibold
              hover:text-secondary
              "

            >

              {item.name}

            </Link>


          ))

          }


          </nav>


        </div>

      )

      }



    </header>

  );

}
