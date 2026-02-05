/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';

/**
 * Parte 1: Fundamentos e Ciclo de Vida
 * 
 * Objetivo: Compreender como declarar um elemento animável e controlar seu 
 * estado inicial e final.
 * 
 * Propriedades Framer Motion utilizadas:
 * - motion.div: Componente que permite animar propriedades CSS
 * - initial: Define o estado inicial do elemento (invisível e deslocado)
 * - animate: Define o estado final após a animação
 * - transition: Controla a duração e tipo de transição (1.2s)
 */

export function WelcomeCard() {
  return (
    <motion.div
      // Estado inicial: elemento invisível e deslocado para baixo
      initial={{
        opacity: 0,      // Totalmente transparente
        y: 100,          // 100px abaixo da posição original
      }}
      // Estado final: elemento visível na posição correta
      animate={{
        opacity: 1,      // Totalmente opaco
        y: 0,            // Posição original
      }}
      // Configuração da transição: 1.2 segundos
      transition={{
        duration: 1.2,
        ease: 'easeOut', // Suavização da animação
      }}
      className="welcome-card"
    >
      <h1>Bem-vindo ao Framer Motion! 🎉</h1>
      <p>
        Este componente demonstra a animação de entrada básica usando as 
        propriedades initial, animate e transition.
      </p>
    </motion.div>
  );
}
