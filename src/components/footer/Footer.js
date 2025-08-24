import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';

const FooterContainer = styled.footer`
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 3rem 0 1rem;
  position: relative;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled(motion.div)`
  h3 {
    font-size: 1.3rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: white;
  }
  
  p {
    font-size: 1rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 1rem;
  }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FooterLink = styled.a`
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:hover {
    color: #4facfe;
    transform: translateX(5px);
  }
`;

const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
`;

const ScrollToTop = styled(motion.button)`
  background: linear-gradient(45deg, #4facfe, #00f2fe);
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
  }
`;

const MadeWith = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
`;

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <FooterContainer>
      <Container>
        <FooterContent
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, threshold: 0.3 }}
        >
          <FooterSection variants={itemVariants}>
            <h3>Даниил Цыплаков</h3>
            <p>
              Frontend Developer с опытом создания современных веб-приложений. 
              Специализируюсь на React, TypeScript и 3D графике.
            </p>
          </FooterSection>

          <FooterSection variants={itemVariants}>
            <h3>Быстрые ссылки</h3>
            <FooterLinks>
              <FooterLink href="#about">Обо мне</FooterLink>
              <FooterLink href="#experience">Опыт работы</FooterLink>
              <FooterLink href="#skills">Навыки</FooterLink>
              <FooterLink href="#contact">Контакты</FooterLink>
            </FooterLinks>
          </FooterSection>

          <FooterSection variants={itemVariants}>
            <h3>Технологии</h3>
            <FooterLinks>
              <FooterLink href="#">React</FooterLink>
              <FooterLink href="#">TypeScript</FooterLink>
              <FooterLink href="#">JavaScript</FooterLink>
              <FooterLink href="#">Three.js</FooterLink>
            </FooterLinks>
          </FooterSection>

          <FooterSection variants={itemVariants}>
            <h3>Контакты</h3>
            <FooterLinks>
              <FooterLink href="mailto:daniil@example.com">daniil@example.com</FooterLink>
              <FooterLink href="tel:+79991234567">+7 (999) 123-45-67</FooterLink>
              <FooterLink href="https://github.com">GitHub</FooterLink>
              <FooterLink href="https://linkedin.com">LinkedIn</FooterLink>
            </FooterLinks>
          </FooterSection>
        </FooterContent>

        <FooterBottom>
          <Copyright>
            © 2024 Даниил Цыплаков. Все права защищены.
          </Copyright>
          
          <MadeWith>
            Сделано с <Heart size={16} color="#ff6b6b" /> в Москве
          </MadeWith>
          
          <ScrollToTop
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={24} />
          </ScrollToTop>
        </FooterBottom>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
