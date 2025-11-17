"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code, Database, Cloud, Sparkles } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { skills } from "@/data/skills";
import { AnimatedCounter } from "@/components/animated-counter";
import { AnimatedBackground } from "@/components/animated-background";
import { useState } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Home() {
  const topSkills = skills
    .flatMap((category) => category.skills)
    .slice(0, 12);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="flex flex-col min-h-screen relative">
      <AnimatedBackground />
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 relative overflow-hidden">
        <div className="container mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center space-y-8"
          >
          <motion.div variants={itemVariants}>
            <motion.h1
              className="text-4xl md:text-6xl font-bold tracking-tight mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Software Engineer & Full-Stack Developer
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Building scalable, enterprise-grade applications with Java, Spring Boot, React, and JavaScript
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild size="lg" className="text-base group">
                <Link href="/projects">
                  View My Work{" "}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
        </div>
      </section>

      {/* Impact Summary */}
      <section className="w-full py-16 bg-muted/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto"
          >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Impact & Achievements
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <AnimatedCounter value={20} suffix="%" />
                  <p className="text-muted-foreground mt-2">
                    Improved conversion rate on e-commerce platform
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <AnimatedCounter value={35} suffix="%" />
                  <p className="text-muted-foreground mt-2">
                    Reduced load time for better user experience
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <AnimatedCounter value={99.9} suffix="%" />
                  <p className="text-muted-foreground mt-2">
                    Uptime achieved with CI/CD and Docker deployment
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="w-full py-16">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto"
          >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Technical Expertise
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Proficient in modern technologies and frameworks
          </p>
          <div className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto">
            {topSkills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge
                  variant="secondary"
                  className="text-sm py-1.5 px-3 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {skill}
                </Badge>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/about">View All Skills</Link>
            </Button>
          </div>
        </motion.div>
        </div>
      </section>

      {/* Core Competencies */}
      <section className="w-full py-16 bg-muted/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto"
          >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Core Competencies
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Code,
                title: "Frontend Development",
                description:
                  "Enterprise web applications using React.js, modern JavaScript, and REST APIs serving 5K+ users.",
                index: 0,
              },
              {
                icon: Database,
                title: "Data & Analytics",
                description:
                  "SQL optimization, data visualization with Power BI/Tableau, and automated reporting solutions.",
                index: 1,
              },
              {
                icon: Cloud,
                title: "Cloud & DevOps",
                description:
                  "AWS deployment, Docker, Kubernetes, CI/CD pipelines for scalable and reliable applications.",
                index: 2,
              },
              {
                icon: Sparkles,
                title: "AI & Machine Learning",
                description:
                  "LLM applications, RAG, fine-tuning, and sentiment analysis using TensorFlow, PyTorch, and Hugging Face.",
                index: 3,
              },
            ].map(({ icon: Icon, title, description, index }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
              >
                <Card className="h-full cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                  <CardContent className="pt-6">
                    <motion.div
                      className="flex items-center space-x-3 mb-4"
                      animate={{
                        scale: hoveredCard === index ? 1.1 : 1,
                      }}
                    >
                      <Icon className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold">{title}</h3>
                    </motion.div>
                    <p className="text-muted-foreground">{description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
          <h2 className="text-3xl md:text-4xl font-bold">
            Let&apos;s Build Something Great Together
          </h2>
          <p className="text-lg text-muted-foreground">
            I&apos;m always open to discussing new opportunities and interesting
            projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild size="lg" className="group">
                <Link href="/contact">
                  Contact Me
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild variant="outline" size="lg">
                <Link href="/experience">View Experience</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
        </div>
      </section>
    </div>
  );
}

