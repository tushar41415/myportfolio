import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiJquery,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiSocketdotio,
  SiRedis,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiSequelize,
  SiWhatsapp,
  SiRazorpay,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiNetlify,
  SiGithubpages,
  SiPm2,
} from "react-icons/si";
import {
  Monitor,
  Network,
  Layers,
  Clock,
  Webhook,
  Database,
  Plug,
  Shield,
  Globe,
  Repeat,
} from "lucide-react";
import { skillCategories } from "@/content";
import { Section } from "./Shared";
const icons = [
  [
    SiReact,
    SiTypescript,
    SiJavascript,
    SiHtml5,
    SiCss,
    SiTailwindcss,
    SiBootstrap,
    SiJquery,
    Monitor,
  ],
  [
    SiNodedotjs,
    SiExpress,
    Network,
    SiJsonwebtokens,
    Layers,
    SiSocketdotio,
    SiRedis,
    Clock,
    Webhook,
  ],
  [SiMongodb, SiMongoose, SiMysql, SiSequelize],
  [SiWhatsapp, SiRazorpay],
  [SiGit, SiGithub, SiPostman, SiVercel, SiNetlify, SiGithubpages, SiPm2],
  [Database, Plug, Shield, Globe, Repeat],
];
export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      {skillCategories.map(({ title, skills }, i) => (
        <div key={title} className="skill">
          <h3>{title}</h3>
          <ul className="tags">
            {skills.map((name, j) => {
              const Icon = icons[i]?.[j] || Layers;
              return (
                <li key={name}>
                  <Icon aria-hidden />
                  {name}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </Section>
  );
}
