document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('dark-mode-toggle');
  const icon = document.getElementById('icon');
  
  // Começa no dark mode por padrão
  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateIcon(currentTheme);
  
  function updateIcon(theme) {
    if (theme === 'light') {
      icon.innerHTML = '<path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>'; // Lua para light mode
    } else {
      icon.innerHTML = '<path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>'; // Sol para dark mode
    }
  }
  
  toggleButton.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcon(newTheme);
  });
});

/*escrita do ola*/
const textElement = document.getElementById("typing");
const texts = ["Front-Ent | Web", "Back-End", "Apaixonado por tecnologia"];
let index = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100; // Velocidade de digitação (ms)

function type() {
  const currentText = texts[index];
  
  if (isDeleting) {
    textElement.textContent = currentText.substring(0, charIndex--);
  } else {
    textElement.textContent = currentText.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentText.length) {
    // Pausa antes de começar a apagar
    isDeleting = true;
    typingSpeed = 70;
    setTimeout(type, 1000); // Espera 1s antes de apagar
  } else if (isDeleting && charIndex === 0) {
    // Passa pra próxima frase
    isDeleting = false;
    index = (index + 1) % texts.length;
    typingSpeed = 100;
    setTimeout(type, 500);
  } else {
    setTimeout(type, typingSpeed);
  }
}

// animação scroll
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.scroll-anim');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visivel');
        } else {
          entry.target.classList.remove('visivel');
        }
      });
    }, { threshold: 0.2 });

    cards.forEach(card => observer.observe(card));
  });
  
  
  // botao de subir pro inicio
  
   const btnTopo = document.getElementById("btnTopo");

  window.addEventListener("scroll", () => {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    const scrollAtual = window.scrollY || document.documentElement.scrollTop;

    // Exibe o botão apenas quando o usuário chega perto do final
    if (scrollAtual > scrollTotal * 0.7) {
      btnTopo.style.display = "flex";
    } else {
      btnTopo.style.display = "none";
    }
  });

  // Rola suavemente para o topo
  btnTopo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

type();
