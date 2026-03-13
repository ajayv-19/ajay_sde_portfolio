import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import profile from "../assets/profilepic.jpeg";
import useMediaQuery from "../utils/useMediaQuery";

const ServiceCard = ({ index, title, icon }) => {
  const isLargeScreen = useMediaQuery("(min-width: 1024px)");

  return (
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full xs:w-[250px] flex justify-center"
    >
      {isLargeScreen ? (
        <Tilt options={{ max: 45, scale: 1, speed: 450 }}>
          <CardContent title={title} icon={icon} />
        </Tilt>
      ) : (
        <CardContent title={title} icon={icon} />
      )}
    </motion.div>
  );
};

const CardContent = ({ title, icon }) => (
  <div className="w-full xs:w-[250px] h-[320px] green-pink-gradient p-[1px] rounded-[20px] shadow-card flex flex-col justify-center items-center">
    <div className="bg-tertiary rounded-[20px] py-5 px-12 h-full w-full flex flex-col justify-center items-center">
      <img src={icon} alt="service_icon" className="w-16 h-16 object-contain" />
      <h3 className="text-white text-[20px] font-bold text-center mt-4">
        {title}
      </h3>
    </div>
  </div>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>About Me</h2>
        <motion.div
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-4 text-secondary text-[15px] leading-[30px] flex flex-col md:flex-row items-center md:items-start justify-between"
        >
          {/* Text Section */}
          <div className="md:w-3/5">
            <p className="text-secondary text-[15px] leading-[30px]">
              <span className="block text-white text-[19px] font-bold mb-2">
                Hey there! I’m Ajay
              </span>
              Ever met someone who’s experienced both the big-tech environment and the fast-paced startup world—and still spends time exploring AI for fun? That’s a bit of my journey. I’m a Software Engineer based in Brooklyn, NY. I’ve worked at companies like Amazon and PwC, building large-scale applications used by real customers. A big part of my work has been turning product ideas into solid system designs, writing reliable production code, and using cloud infrastructure and CI/CD pipelines to ship features that can handle millions of users. At the same time, I’ve also worked in startup environments where things move fast and ownership matters. In those settings, I’ve built products from the ground up—designing, developing, and launching them end to end. Experiencing both worlds has shaped how I work: combining the engineering discipline of big tech with the ownership and speed of startups. I’m also deeply interested in AI and machine learning, especially building intelligent systems and AI-driven applications. I’m currently pursuing a Master’s in Computer Engineering at NYU (GPA 3.9), focusing on machine learning, deep learning, and large-scale data systems. I’ve also published research with IEEE on applications of AI and machine learning. If my work resonates with your team, I’d be excited to connect and explore the opportunity to work together.
            </p>
          </div>

          {/* Profile Image Section */}
          <div className="md:w-2/5 flex justify-center md:justify-end">
            <img
              src={profile}
              alt="profile"
              className="w-96 h-96 object-cover mt-5"
            />
          </div>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-10 justify-center">
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default SectionWrapper(About, "about");
