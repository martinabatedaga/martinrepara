"use client";

import Link from "next/link";
import {
  Youtube,
  Facebook,
  Instagram,
  Mail,
  Wrench
} from "lucide-react";


const links = [

  {
    title: "Explorar",

    items: [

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
      }

    ]

  },


  {

    title: "Reparaciones",

    items: [

      {
        name: "Motosierras",
        href: "/categorias/motosierras",
      },

      {
        name: "Desmalezadoras",
        href: "/categorias/desmalezadoras",
      },

      {
        name: "Electricidad",
        href: "/categorias/electricidad",
      },

      {
        name: "Refrigeración",
        href: "/categorias/refrigeracion",
      }

    ]

  }


];



export default function Footer() {


  return (

    <footer

      className="
      bg-[#08090C]
      border-t
      border-white/10
      "

    >


      <div className="container py-16">



        <div

          className="
          grid
          md:grid-cols-2
          lg:grid-cols-4
          gap-10
          "

        >



          {/* Marca */}



          <div>


            <Link

              href="/"

              className="
              flex
              items-center
              gap-3
              mb-6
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
                text-white
                "

              >

                MR


              </div>



              <div>


                <h3

                  className="
                  text-xl
                  font-black
                  text-white
                  "

                >

                  MARTÍN

                  <span className="text-secondary">

                    REPARA

                  </span>


                </h3>


              </div>


            </Link>




            <p className="mb-6">

              Reparaciones sin secretos.
              Aprende diagnóstico y reparación
              paso a paso.


            </p>




            <div

              className="
              flex
              gap-4
              "

            >


              <a

                href="#"

                aria-label="YouTube"

                className="
                w-10
                h-10
                rounded-full
                bg-white/5
                flex
                items-center
                justify-center
                hover:bg-danger
                transition
                "

              >

                <Youtube size={20}/>


              </a>



              <a

                href="#"

                aria-label="Instagram"

                className="
                w-10
                h-10
                rounded-full
                bg-white/5
                flex
                items-center
                justify-center
                hover:bg-pink-600
                transition
                "

              >

                <Instagram size={20}/>


              </a>



              <a

                href="#"

                aria-label="Facebook"

                className="
                w-10
                h-10
                rounded-full
                bg-white/5
                flex
                items-center
                justify-center
                hover:bg-blue-600
                transition
                "

              >

                <Facebook size={20}/>


              </a>


            </div>


          </div>





          {/* Links */}



          {

          links.map((column)=>(


            <div key={column.title}>


              <h4

                className="
                text-white
                font-bold
                mb-5
                "

              >

                {column.title}


              </h4>



              <ul className="space-y-3">


                {

                column.items.map((item)=>(


                  <li key={item.name}>


                    <Link

                      href={item.href}

                      className="
                      text-gray-400
                      hover:text-secondary
                      transition
                      "

                    >

                      {item.name}


                    </Link>


                  </li>


                ))

                }


              </ul>


            </div>


          ))

          }





          {/* Contacto */}



          <div>


            <h4

              className="
              text-white
              font-bold
              mb-5
              "

            >

              Contacto

            </h4>



            <div

              className="
              flex
              gap-3
              text-gray-400
              "

            >

              <Mail size={20}/>


              <span>

                contacto@martinrepara.com

              </span>


            </div>



            <div

              className="
              flex
              gap-3
              text-gray-400
              mt-5
              "

            >

              <Wrench size={20}/>


              <span>

                Reparaciones
                técnicas paso a paso

              </span>


            </div>


          </div>



        </div>



      </div>




      <div

        className="
        border-t
        border-white/10
        py-6
        "

      >


        <div className="container">


          <p

            className="
            text-center
            text-sm
            "

          >

            © {new Date().getFullYear()}
            Martín Repara.
            Todos los derechos reservados.


          </p>


        </div>


      </div>



    </footer>

  );

}
