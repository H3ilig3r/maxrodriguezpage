"use client"

import AvatarServices from "@/components/avatar-services";
import CircleImage from "@/components/circle-image";
import SliderServices from "@/components/slider-services";
import TransitionPage from "@/components/transition-page";

const ServicesPage = () => {
    
    // Función para abrir Instagram
    const openInstagram = () => {
        if (typeof window !== "undefined") {
            window.open("https://www.instagram.com/maxrode7", "_blank");
        }
    };

    return (
        <>

            <TransitionPage />
            <CircleImage />
            <AvatarServices />
            <div className="grid items-center justify-center h-screen max-w-5xl gap-6 mx-auto md:grid-cols-2">
                <div className="max-w-[450px] mt-20 md:mt-0">

                    <h1 className="text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-5">Mis <span className="font-bold text-secondary"> servicios.</span></h1>
                    <p className="mx-auto mb-2 text-xl md:text-xl md:mx-0 md:mb-8 text-gray-250">Ofrezco servicios de marketing digital, publicidad, diseño web y creación de contenido visual, enfocados en construir marcas con identidad y presencia digital sólida. Diseño estrategias de contenido, gestiono redes sociales, creo piezas gráficas y publicitarias, edito videos y desarrollo sitios web y tiendas online que combinan funcionalidad, estética y conversión.</p>
                    <button 
                    onClick={openInstagram}
                    className="px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/65">Contacta conmigo</button>
                </div>

                {/* SLIDER */}
                <div>
                    <SliderServices />
                </div>
            </div>
        </>
    );
}

export default ServicesPage;