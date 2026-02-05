/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Parte 4: Animação de Saída (Unmounting)
 * 
 * Objetivo: Resolver o problema de elementos que desaparecem instantaneamente do DOM.
 * 
 * Propriedades Framer Motion utilizadas:
 * - AnimatePresence: Wrapper que permite animar elementos que saem do DOM
 * - exit: Define a animação quando o componente está sendo removido
 * - key: Obrigatório para que AnimatePresence rastreie as mudanças
 * - transition: Garante que a animação de saída ocorra antes da remoção
 */

// Variantes para a animação do Toast
const toastVariants = {
  initial: {
    opacity: 0,
    x: 400,    // Começa 400px à direita (fora da tela)
    scale: 0.8,
  },
  animate: {
    opacity: 1,
    x: 0,      // Move para a posição original
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
  exit: {
    opacity: 0,
    x: 400,    // Sai para a direita
    scale: 0.8,
    transition: {
      duration: 0.4,
      ease: 'easeIn',
    },
  },
};

function Toast({ id, message, onClose }) {
  // Auto-close após 3 segundos
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 3000);

    return () => clearTimeout(timer);
  }, [id, onClose]);

  return (
    <motion.div
      variants={toastVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="toast"
    >
      <p>{message}</p>
      <button onClick={() => onClose(id)} className="toast-close">
        ✕
      </button>
    </motion.div>
  );
}

export function ToastAlert() {
  const [toasts, setToasts] = useState([]);
  const [nextId, setNextId] = useState(0);

  const addToast = (message) => {
    const id = nextId;
    setNextId(id + 1);
    setToasts([...toasts, { id, message }]);
  };

  const removeToast = (id) => {
    setToasts(toasts.filter((toast) => toast.id !== id));
  };

  const handleShowAlert = () => {
    const messages = [
      '✅ Animação de entrada bem-sucedida!',
      '⚠️ Alerta: Animação de saída em ação!',
      '🎉 Parabéns! Você completou a Parte 4!',
      '📝 Salve seu código e envie no Classroom!',
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    addToast(randomMessage);
  };

  return (
    <div className="toast-container">
      <h2>Toast/Alert com Animação de Saída</h2>
      <p>Clique no botão para mostrar alertas que saem da tela com animação.</p>
      <button onClick={handleShowAlert} className="show-alert-button">
        Mostrar Alerta
      </button>

      {/* AnimatePresence permite animar elementos que são removidos do DOM */}
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            message={toast.message}
            onClose={removeToast}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
