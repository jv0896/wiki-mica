import Layout from "@/components/Layout";
import EditorBlock from "@/components/ui/EditorBlock";
import React from "react";

const HomePage = () => {
  return (
    <Layout title="Documentacion Interna MiCasino">
      <section className="flex flex-col w-full h-screen px-2.5">
 
        <p className="mt-4 text-lg text-gray-600">
          Bienvenido a la documentacion interna de MiCasino. Aqui podras
          encontrar toda la informacion necesaria para el correcto
          funcionamiento de la plataforma.
        </p>
        <EditorBlock />

      </section>
      
    </Layout>
  );
};

export default HomePage;
