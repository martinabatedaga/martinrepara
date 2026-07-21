"use client";

import Link from "next/link";
import { ArrowRight, PlayCircle, Wrench } from "lucide-react";
import { motion } from "framer-motion";


export default function Hero() {


  return (

    <section

      className="
      relative
      min-h-screen
      flex
      items-center
      overflow-hidden
      "

    >


      {/* Fondo */}


      <div

        className="
        absolute
        inset-0
        bg-gradient-to-r
        from-background
        via-background/90
        to-transparent
        z-10
        "

      />



      <div

        className="
        absolute
        inset-0
        bg-[url('/images/hero.webp')]
        bg-cover
        bg-center
        "

      />




      {/* Contenido */}


      <div

        className="
        container
        relative
        z-20
        pt-20
        "

      >


        <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:.8
          }}

          className="
          max-w-4xl
          "

        >




          <div

            className="
            inline-flex
            items-center
            gap-2
            bg-white/10
            backdrop-blur-md
            border
            border-white/10
            px-5
            py-2
            rounded-full
            mb-8
            "

          >

            <Wrench

              size={18}

              className="
              text-secondary
              "

            />


            <span

              className="
              text-sm
              text-gray-200
              "

            >

              Reparaciones reales paso a paso

            </span>


          </div>





          <h1

            className="
            text-5xl
            md:text-7xl
            font-black
            leading-tight
            text-white
            "

          >

            REPARACIONES

            <br/>

            <span

              className="
              text-secondary
              "

            >

              SIN SECRETOS

            </span>


          </h1>




          <p

            className="
            mt-8
            text-lg
            md:text-xl
            text-gray-300
            max-w-2xl
            "

          >

            Aprendé a reparar motosierras,
            desmalezadoras, herramientas eléctricas,
            electricidad, refrigeración y mucho más.

            Todo explicado paso a paso por Martín.


          </p>





          <div

            className="
            flex
            flex-wrap
            gap-5
            mt-10
            "

          >



            <Link

              href="/videos"

              className="
              flex
              items-center
              gap-3
              bg-primary
              hover:bg-blue-700
              px-8
              py-4
              rounded-full
              font-bold
              text-white
              transition
              "

            >

              <PlayCircle size={22}/>

              Ver videos


              <ArrowRight size={18}/>


            </Link>





            <a

              href="https://youtube.com"

              target="_blank"

              className="
              flex
              items-center
              gap-3
              bg-secondary
              hover:bg-yellow-400
              px-8
              py-4
              rounded-full
              font-bold
              text-black
              transition
              "

            >

              Suscribirme


            </a>



          </div>




        </motion.div>


      </div>





      {/* Indicador inferior */}


      <motion.div

        animate={{
          y:[0,10,0]
        }}

        transition={{
          repeat:Infinity,
          duration:2
        }}

        className="
        absolute
        bottom-10
        left-1/2
        -translate-x-1/2
        z-20
        text-gray-400
        "

      >

        ↓


      </motion.div>



    </section>

  );

}
