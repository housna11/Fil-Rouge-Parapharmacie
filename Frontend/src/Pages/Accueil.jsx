import React from "react";
import HeroSection from "../Components/HeroSection";
import Nouveauxproduits from "../Components/Nouveauxproduits";
import Apropos from "../Components/Apropos";
import FAQ from "../Components/FAQ";
import Footer from "../Components/Footer";
export default function Accueil(){
    return(
    <>
      <HeroSection/>
      <Nouveauxproduits/>
      <Apropos/>
      <FAQ/>
      <Footer/>
    </>
    )
  
}

