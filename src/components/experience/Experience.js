import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const ExperienceSection = styled.section`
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

const Timeline = styled(motion.div)`
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  
  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(45deg, #4facfe, #00f2fe);
    transform: translateX(-50%);
    
    @media (max-width: 768px) {
      left: 20px;
    }
  }
`;

const TimelineItem = styled(motion.div)`
  position: relative;
  margin-bottom: 3rem;
  display: flex;
  
  &:nth-child(odd) {
    justify-content: flex-start;
    
    @media (max-width: 768px) {
      justify-content: flex-start;
      margin-left: 50px;
    }
  }
  
  &:nth-child(even) {
    justify-content: flex-end;
    
    @media (max-width: 768px) {
      justify-content: flex-start;
      margin-left: 50px;
    }
  }
`;

const TimelineContent = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  width: 45%;
  position: relative;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }
  
  @media (max-width: 768px) {
    width: 100%;
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    width: 20px;
    height: 20px;
    background: linear-gradient(45deg, #4facfe, #00f2fe);
    border-radius: 50%;
    transform: translateY(-50%);
    
    @media (max-width: 768px) {
      left: -35px;
    }
  }
  
  &:nth-child(odd)::before {
    right: -60px;
    
    @media (max-width: 768px) {
      right: auto;
      left: -35px;
    }
  }
  
  &:nth-child(even)::before {
    left: -60px;
    
    @media (max-width: 768px) {
      left: -35px;
    }
  }
`;

const CompanyName = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: white;
`;

const Position = styled.h4`
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 1rem;
  color: #4facfe;
`;

const Duration = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1rem;
`;

const Location = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 1rem;
`;

const Technologies = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const TechTag = styled.span`
  background: rgba(79, 172, 254, 0.2);
  color: #4facfe;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid rgba(79, 172, 254, 0.3);
`;

const CompanyLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #4facfe;
  text-decoration: none;
  font-size: 0.9rem;
  margin-top: 1rem;
  transition: all 0.3s ease;
  
  &:hover {
    color: #00f2fe;
    transform: translateX(5px);
  }
`;

const Experience = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const experiences = [
    {
      company: "Wildberries",
      position: "Frontend Developer",
      duration: "2023 - 2024",
      location: "Москва, Россия",
      description: "Разрабатывал пользовательские интерфейсы для крупнейшего маркетплейса России. Работал над оптимизацией производительности и улучшением пользовательского опыта.",
      technologies: ["React", "TypeScript", "Redux", "SCSS", "Webpack"],
      link: "https://wildberries.ru"
    },
    {
      company: "Совкомбанк",
      position: "Frontend Developer",
      duration: "2022 - 2023",
      location: "Москва, Россия",
      description: "Создавал интерфейсы для банковских продуктов и сервисов. Участвовал в разработке мобильных приложений и веб-платформ.",
      technologies: ["React", "JavaScript", "HTML5", "CSS3", "REST API"],
      link: "https://sovcombank.ru"
    },
    {
      company: "Hacktacker",
      position: "Frontend Developer",
      duration: "2021 - 2022",
      location: "Москва, Россия",
      description: "Работал над созданием инновационных веб-приложений и интерфейсов. Участвовал в хакатонах и разработке MVP проектов.",
      technologies: ["React", "JavaScript", "CSS3", "Git", "Figma"],
      link: "https://hacktacker.com"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <ExperienceSection id="experience" ref={ref}>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          Опыт работы
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Мой профессиональный путь в веб-разработке
        </SectionSubtitle>

        <Timeline
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {experiences.map((exp, index) => (
            <TimelineItem key={index} variants={itemVariants}>
              <TimelineContent>
                <CompanyName>{exp.company}</CompanyName>
                <Position>{exp.position}</Position>
                
                <Duration>
                  <Calendar size={16} />
                  {exp.duration}
                </Duration>
                
                <Location>
                  <MapPin size={16} />
                  {exp.location}
                </Location>
                
                <Description>{exp.description}</Description>
                
                <Technologies>
                  {exp.technologies.map((tech, techIndex) => (
                    <TechTag key={techIndex}>{tech}</TechTag>
                  ))}
                </Technologies>
                
                <CompanyLink href={exp.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} />
                  Посетить сайт
                </CompanyLink>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </ExperienceSection>
  );
};

export default Experience;
