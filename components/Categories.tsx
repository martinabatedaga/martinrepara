"use client";

import Link from "next/link";
import {
  Wrench,
  Zap,
  Snowflake,
  Home,
  Scissors,
  Settings
} from "lucide-react";

import { motion } from "framer-motion";


const categories = [

  {
    title: "Motosierras",
    description:
      "Diagnóstico, reparación de motores 2 tiempos, carburadores, cadenas y sistemas de arranque.",
    icon: Settings,
    href: "/categorias/motosierras",
  },


  {
    title: "Desmalezadoras",
    description:
      "Soluciones para fallas de encendido, carburación, embragues y mantenimiento.",
    icon: Scissors,
    href: "/categorias/desmalezadoras",
  },


  {
    title: "Herramientas",
    description:
      "Reparación de taladros, amoladoras, herramientas eléctricas y equipos domésticos.",
    icon: Wrench,
    href: "/categorias/herramientas",
  },


  {
    title: "Electricidad",
    description:
      "Instalaciones, mediciones, seguridad eléctrica y reparación de fallas comunes.",
    icon: Zap,
    href: "/categorias/electricidad",
  },


  {
    title: "Refrigeración",
    description:
      "Diagnóstico de heladeras, aire acondicionado y sistemas de frío.",
    icon: Snowflake,
    href: "/categorias/refrigeracion",
  },


  {
    title: "Hogar",
    description:
      "Reparaciones prácticas para resolver problemas cotidianos.",
    icon: Home,
    href: "/categorias/hogar",
  },


];



export default function Categories() {


  return (

    <section

      className="
      section
      "

    >

      <div className="container">



        <motion.div

          initial={{
            opacity:0,
            y:30
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:.6
          }}

          className="
          mb-14
          "

        >


          <h2

            className="
            section-title
            text-white
            "

          >

            ¿Qué querés reparar?


          </h2>



          <p

            className="
            section-subtitle
            "

          >

            Encontrá soluciones paso a paso para tus máquinas,
            herramientas y equipos del hogar.


          </p>


        </motion.div>





        <div

          className="
          grid
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
          "

        >



          {

          categories.map((category,index)=>{


            const Icon =
              category.icon;


            return (

              <motion.div

                key={category.title}

                initial={{
                  opacity:0,
                  y:30
                }}

                whileInView={{
                  opacity:1,
                  y:0
                }}

                viewport={{
                  once:true
                }}

                transition={{
                  delay:index*.1
                }}

              >



                <Link

                  href={category.href}

                  className="
                  card
                  block
                  h-full
                  group
                  "

                >



                  <div

                    className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-primary/20
                    flex
                    items-center
                    justify-center
                    mb-6
                    group-hover:bg-primary
                    transition
                    "

                  >

                    <Icon

                      size={30}

                      className="
                      text-secondary
                      group-hover:text-white
                      transition
                      "

                    />

                  </div>




                  <h3

                    className="
                    text-2xl
                    text-white
                    mb-3
                    "

                  >

                    {category.title}


                  </h3>




                  <p>

                    {category.description}


                  </p>




                  <div

                    className="
                    mt-6
                    text-secondary
                    font-bold
                    text-sm
                    "

                  >

                    Ver reparaciones →

                  </div>




                </Link>


              </motion.div>


            )


          })


          }


        </div>



      </div>


    </section>

  );

}
