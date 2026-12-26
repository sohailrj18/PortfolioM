import css from "../app/assets/svg/skills/css.svg";
import git from "../app/assets/svg/skills/git.svg";
import html from "../app/assets/svg/skills/html.svg";
import java from "../app/assets/svg/skills/java.svg";
import javascript from "../app/assets/svg/skills/javascript.svg";
import mongoDB from "../app/assets/svg/skills/mongoDB.svg";
import react from "../app/assets/svg/skills/react.svg";
import typescript from "../app/assets/svg/skills/typescript.svg";

const skillImages = {
  java,
  javascript,
  html5: html,
  html,
  css3: css,
  css,
  react,
  typescript,
  mongodb: mongoDB,
  git,
};

export const skillsImage = (skill) =>
  skillImages[skill.toLowerCase().replace(/\.js$/, "")];
