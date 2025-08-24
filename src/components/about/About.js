import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Palette, Zap, Users } from 'lucide-react';

const AboutSection = styled.section`
  padding: 100px 0;
  position: relative;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const SectionTitle = styled(motion.h2)`
  text-align: center;
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #4facfe, #00f2fe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled(motion.p)`
  text-align: center;
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const AboutText = styled(motion.div)`
  h3 {
    font-size: 2rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
    color: white;
  }
  
  p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 1.5rem;
  }
  
  .highlight {
    color: #4facfe;
    font-weight: 600;
  }
`;

const StatsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-top: 2rem;
`;

const StatCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #4facfe;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
`;

const SkillsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 4rem;
`;

const SkillCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }
`;

const SkillIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 15px;
  background: linear-gradient(45deg, #4facfe, #00f2fe);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: white;
`;

const SkillTitle = styled.h4`
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: white;
`;

const SkillDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
`;

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const skills = [
    {
      icon: <Code size={30} />,
      title: "Frontend Development",
      description: "Создаю современные веб-приложения с использованием React, TypeScript и современных инструментов разработки."
    },
    {
      icon: <Palette size={30} />,
      title: "UI/UX Design",
      description: "Разрабатываю интуитивные и красивые интерфейсы с фокусом на пользовательский опыт."
    },
    {
      icon: <Zap size={30} />,
      title: "Performance",
      description: "Оптимизирую производительность приложений для максимальной скорости загрузки и отзывчивости."
    },
    {
      icon: <Users size={30} />,
      title: "Team Collaboration",
      description: "Эффективно работаю в команде, участвую в code review и делюсь знаниями с коллегами."
    }
  ];

  return (
    <AboutSection id="about" ref={ref}>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          Обо мне
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Познакомьтесь с моим опытом и навыками в разработке
        </SectionSubtitle>

        <AboutContent>
          <AboutText
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.h3 variants={itemVariants}>
              Привет! Я Даниил 👨‍💻
            </motion.h3>
            
            <motion.p variants={itemVariants}>
              Мне <span className="highlight">26 лет</span>, и я passionate Frontend Developer с опытом работы в крупных компаниях. 
              Специализируюсь на создании современных веб-приложений с использованием React, TypeScript и других передовых технологий.
            </motion.p>
            
            <motion.p variants={itemVariants}>
              Работал в таких компаниях как <span className="highlight">Hacktacker</span>, <span className="highlight">Совкомбанк</span> и <span className="highlight">Wildberries</span>, 
              где получил ценный опыт в разработке масштабируемых приложений и работе в команде.
            </motion.p>
            
            <motion.p variants={itemVariants}>
              Люблю создавать интерактивные и красивые интерфейсы, экспериментировать с новыми технологиями 
              и постоянно развиваться в области веб-разработки.
            </motion.p>
          </AboutText>

          <StatsGrid
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <StatCard variants={itemVariants}>
              <StatNumber>3+</StatNumber>
              <StatLabel>Года опыта</StatLabel>
            </StatCard>
            
            <StatCard variants={itemVariants}>
              <StatNumber>50+</StatNumber>
              <StatLabel>Проектов</StatLabel>
            </StatCard>
            
            <StatCard variants={itemVariants}>
              <StatNumber>3</StatNumber>
              <StatLabel>Компании</StatLabel>
            </StatCard>
            
            <StatCard variants={itemVariants}>
              <StatNumber>100%</StatNumber>
              <StatLabel>Довольных клиентов</StatLabel>
            </StatCard>
          </StatsGrid>
        </AboutContent>

        <SkillsGrid
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <SkillIcon>
                {skill.icon}
              </SkillIcon>
              <SkillTitle>{skill.title}</SkillTitle>
              <SkillDescription>{skill.description}</SkillDescription>
            </SkillCard>
          ))}
        </SkillsGrid>
      </Container>
    </AboutSection>
  );
};

export default About;
