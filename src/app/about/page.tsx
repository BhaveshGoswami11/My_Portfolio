"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { personalInfo } from "@/data/personal";
import { skills } from "@/data/skills";
import { GraduationCap, Award, Code2, Database, Cloud, Brain } from "lucide-react";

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

export default function About() {
  return (
    <div className="w-full min-h-screen py-12 md:py-20">
      <div className="container mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto space-y-16"
        >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center space-y-6 mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">About Me</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {personalInfo.summary}
          </p>
        </motion.div>

        {/* Journey */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">My Journey</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  I am a passionate Full-Stack Developer with over 2 years of
                  experience in building scalable, enterprise-grade web
                  applications. My journey began with a strong foundation in
                  full-stack development, focusing on React.js and modern
                  JavaScript to create robust, user-friendly solutions for thousands of users.
                </p>
                <p className="text-muted-foreground">
                  Currently pursuing my Master&apos;s in Applied Computer Science
                  at Northwest Missouri State University, I&apos;ve expanded my
                  expertise into AI/ML, data visualization, and cloud
                  technologies. As a Graduate Assistant, I work on cutting-edge
                  LLM applications and help fellow students improve their
                  technical projects.
                </p>
                <p className="text-muted-foreground">
                  My approach combines technical excellence with a focus on
                  delivering measurable business impact. I thrive in Agile
                  environments, leveraging CI/CD practices to ensure high-quality
                  deployments and maintainable codebases.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Education */}
        <motion.div variants={itemVariants}>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            Education
          </h2>
          <div className="space-y-4">
            {personalInfo.education.map((edu, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-xl">{edu.degree}</CardTitle>
                  <p className="text-muted-foreground">{edu.school}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                    <Badge variant="secondary">GPA: {edu.gpa}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Awards */}
        <motion.div variants={itemVariants}>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Award className="h-8 w-8 text-primary" />
            Awards & Recognition
          </h2>
          <div className="space-y-4">
            {personalInfo.awards.map((award, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-xl">{award.title}</CardTitle>
                  <p className="text-muted-foreground">{award.organization}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {award.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div variants={itemVariants}>
          <h2 className="text-3xl font-bold mb-6">Technical Skills</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {category.category === "Programming Languages" && (
                      <Code2 className="h-5 w-5 text-primary" />
                    )}
                    {category.category === "Databases" && (
                      <Database className="h-5 w-5 text-primary" />
                    )}
                    {category.category === "Cloud & DevOps" && (
                      <Cloud className="h-5 w-5 text-primary" />
                    )}
                    {category.category === "AI/ML" && (
                      <Brain className="h-5 w-5 text-primary" />
                    )}
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Values & Approach</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Quality First</h3>
                <p className="text-muted-foreground text-sm">
                  I believe in writing clean, maintainable code and following
                  best practices. Every project undergoes thorough testing and
                  code review to ensure reliability and scalability.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Continuous Learning</h3>
                <p className="text-muted-foreground text-sm">
                  Technology evolves rapidly, and I stay current with the latest
                  trends and tools. My graduate work in AI/ML and data
                  visualization reflects my commitment to expanding my skill set.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Impact-Driven</h3>
                <p className="text-muted-foreground text-sm">
                  I measure success not just by code quality, but by the
                  measurable impact on business metrics—whether it&apos;s
                  improving conversion rates, reducing load times, or enhancing
                  user experience.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Collaboration</h3>
                <p className="text-muted-foreground text-sm">
                  I thrive in Agile environments and value open communication.
                  Working with cross-functional teams to deliver solutions that
                  meet both technical and business requirements is where I excel.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
      </div>
    </div>
  );
}

