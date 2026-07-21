"use client";

import Image from "next/image";
import { Award, PlayCircle, Wrench, Users } from "lucide-react";
import { motion } from "framer-motion";


const stats = [

  {
    icon: PlayCircle,
    number: "+100",
    text: "Reparaciones publicadas",
  },


  {
    icon: Users,
    number: "+",
    text: "Comunidad de seguidores",
  },


  {
    icon: Wrench,
    number: "10+",
    text: "Años trabajando con máquinas",
  },


  {
    icon: Award,
    number: "100%",
    text: "Reparaciones reales",
  },

];



export default function About() {


  return (

    <section className="section">


      <div className="container">


        <div

          className="
          grid
          lg:grid-cols-2
          gap-14
          items-center
          "

        >



          {/* Imagen */}


          <motion.div

            initial={{
              opacity:0,
              x:-40
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            viewport={{
              once:true
            }}

            className="
            relative
            "

          >


            <div

              className="
              rounded-3xl
              overflow-hidden
              border
              border-white/10
              "

            >


              <Image

                src="/images/martin.webp"

                alt="Martín de Martín Repara trabajando"

                width={700}

                height={800}

                className="
                object-cover
                "

              />


            </div>



            <div

              className="
              absolute
              -bottom-6
              -right-6
              bg-primary
              rounded-2xl
              p-6
              shadow-xl
              "

            >

              <Wrench

                size={40}

                className="
                text-secondary
                "

              />


            </div>


          </motion.div>





          {/* Texto */}



          <motion.div

            initial={{
              opacity:0,
              x:40
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            viewport={{
              once:true
            }}

          >



            <span

              className="
              text-secondary
              font-bold
              "

            >

              SOBRE MARTÍN


            </span>




            <h2

              className="
              section-title
              text-white
              mt-4
              "

            >

              Reparaciones sin secretos


            </h2>




            <p className="mb-6">


              Soy Martín y en este canal comparto
              reparaciones reales, diagnósticos y
              soluciones prácticas para que puedas
              entender qué falla y cómo solucionarlo.


            </p>




            <p className="mb-8">


              La idea de Martín Repara es enseñar
              paso a paso, mostrando herramientas,
              mediciones y procedimientos reales,
              para que cada reparación tenga sentido.


            </p>





            <div

              className="
              grid
              grid-cols-2
              gap-5
              "

            >


              {

              stats.map((stat)=>{


                const Icon =
                  stat.icon;


                return (

                  <div

                    key={stat.text}

                    className="
                    card
                    "

                  >

                    <Icon

                      size={28}

                      className="
                      text-secondary
                      mb-3
                      "

                    />


                    <div

                      className="
                      text-2xl
                      font-black
                      text-white
                      "

                    >

                      {stat.number}


                    </div>


                    <p className="text-sm">

                      {stat.text}

                    </p>


                  </div>


                )


              })

              }


            </div>




          </motion.div>




        </div>



      </div>


    </section>

  );

}
