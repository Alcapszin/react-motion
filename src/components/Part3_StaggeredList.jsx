/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { useState } from 'react';

/**
 * Parte 3: Orquestração e Reutilização (Variants)
 * 
 * Objetivo: Aprender a coordenar múltiplas animações dependentes e organizar o código.
 * 
 * Propriedades Framer Motion utilizadas:
 * - variants: Objeto externo que define estados reutilizáveis
 * - initial, animate: Usa as chaves definidas nas variants
 * - staggerChildren: Delay entre animações dos filhos (0.2s)
 * - custom: Propriedade para passar dados personalizados às variants
 */

// Definição das variantes fora do componente para melhor organização
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    // staggerChildren controla o delay entre as animações dos filhos
    transition: {
      staggerChildren: 0.2,  // Cada filho inicia 0.2s depois do anterior
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    x: -50,  // Começa 50px à esquerda
  },
  visible: {
    opacity: 1,
    x: 0,    // Move para a posição original
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export function StaggeredList() {
  const items = [
    { id: 1, text: 'Aprender Framer Motion' },
    { id: 2, text: 'Dominar Variants' },
    { id: 3, text: 'Criar animações incríveis' },
    { id: 4, text: 'Melhorar UX/UI' },
    { id: 5, text: 'Ficar ninja em React' },
  ];

  return (
    <div className="staggered-list-container">
      <h2>Lista com Efeito Cascata</h2>
      <p>Os itens aparecem um após o outro em sequência.</p>

      {/* Container que controla a animação de seus filhos */}
      <motion.ul
        // Usa as variants definidas
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="list"
      >
        {items.map((item) => (
          <motion.li
            key={item.id}
            // Reutiliza as variants do item
            variants={itemVariants}
            className="list-item"
          >
            {item.text}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
