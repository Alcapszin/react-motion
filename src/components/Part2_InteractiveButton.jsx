/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';

/**
 * Parte 2: Interação e Gestos do Usuário
 * 
 * Objetivo: Implementar feedbacks visuais baseados em eventos de mouse e toque.
 * 
 * Propriedades Framer Motion utilizadas:
 * - whileHover: Estado da animação quando o mouse está sobre o elemento
 * - whileTap: Estado da animação quando o elemento é pressionado
 * - transition: Define como a animação transiciona entre estados
 */

export function InteractiveButton() {
  const handleClick = () => {
    alert('Botão clicado! 🎯');
  };

  return (
    <motion.button
      onClick={handleClick}
      // Estado durante hover: aumenta o tamanho em 10%
      whileHover={{
        scale: 1.1,        // Aumenta 10% do tamanho original
      }}
      // Estado durante clique: diminui o tamanho em 5%
      whileTap={{
        scale: 0.95,       // Diminui para 95% do tamanho
      }}
      // Transição suave entre estados
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 10,
      }}
      className="interactive-button"
      style={{
        cursor: 'pointer', // Indicador visual do hover (também via CSS)
      }}
    >
      Enviar
    </motion.button>
  );
}
